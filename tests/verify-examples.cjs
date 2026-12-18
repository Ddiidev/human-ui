// Run with Node 20+ and Playwright. All browser requests use a local fixture.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require(
  require.resolve('playwright', { paths: [__dirname, path.dirname(process.execPath)] }),
);
const root = path.resolve(__dirname, '..');
const examples = path.join(root, 'examples');
const origin = 'http://localhost/human-ui/';
const base = new URL(origin).pathname;
const update = process.argv.includes('--previews');
const report = process.env.HUMAN_UI_EVIDENCE;
const routes = ['index.html'];
for (const entry of fs.readdirSync(examples, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name === 'node_modules') continue;
  for (const name of fs.readdirSync(path.join(examples, entry.name))) {
    if (name.endsWith('.html')) routes.push(entry.name + '/' + name);
  }
}

function checkDocs() {
  const files = [
    'SKILL.md',
    'examples/README.md',
    ...fs
      .readdirSync(path.join(root, 'references'))
      .filter((x) => x.endsWith('.md'))
      .map((x) => 'references/' + x),
  ];
  let count = 0;
  for (const file of files) {
    const source = fs.readFileSync(path.join(root, file), 'utf8');
    for (const [, href] of source.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
      if (/^https?:/.test(href)) continue;
      const [target, fragment] = href.split('#');
      const full = target ? path.resolve(root, path.dirname(file), target) : path.join(root, file);
      assert(fs.existsSync(full), file + ' missing ' + href);
      if (fragment && full.endsWith('.html')) {
        assert(
          fs.readFileSync(full, 'utf8').includes('id="' + fragment + '"'),
          file + ' missing fragment ' + href,
        );
      }
      count++;
    }
  }
  console.log(count + ' local documentation links');
}

async function inspect(page, route, width) {
  await page.setViewportSize({ width, height: width === 1280 ? 900 : 844 });
  await page.goto(origin + route);
  await page.evaluate(() => document.fonts.ready);
  const state = await page.evaluate(async () => {
    const images = [...document.images];
    for (const img of images) img.loading = 'eager';
    await Promise.all(images.map((img) => img.decode()));
    return {
      overflow: document.documentElement.scrollWidth - innerWidth,
      ids: [...document.querySelectorAll('[id]')].map((el) => el.id),
      editions: [...document.querySelectorAll('#directions [data-edition]')].map((el) => el.dataset.edition),
      links: [...document.links].map((a) => a.href),
      title: document.title,
      headings: [...document.querySelectorAll('h1')].filter((el) => el.offsetWidth > 0).length,
    };
  });
  assert(state.title && state.headings === 1, route + ' missing title or single visible h1');
  assert.equal(new Set(state.ids).size, state.ids.length, route + ' duplicate IDs');
  assert(state.overflow <= 1, route + ' at ' + width + ' overflows by ' + state.overflow + 'px');
  await page.keyboard.press('Tab');
  assert(
    await page.evaluate(() => {
      const el = document.activeElement;
      const r = el.getBoundingClientRect();
      return (
        el !== document.body &&
        r.top >= 0 &&
        r.bottom <= innerHeight &&
        getComputedStyle(el).outlineStyle !== 'none'
      );
    }),
    route + ' at ' + width + ' first keyboard focus',
  );
  return state;
}

async function capture(page) {
  const dest = path.join(examples, 'previews');
  fs.mkdirSync(dest, { recursive: true });
  const gallery = await page.context().browser().newPage({ javaScriptEnabled: false });
  await gallery.setContent(fs.readFileSync(path.join(examples, 'index.html'), 'utf8'));
  const previews = await gallery
    .locator('[data-preview]')
    .evaluateAll((images) =>
      images.map((img) => [img.closest('a').getAttribute('href'), img.dataset.preview]),
    );
  await gallery.close();
  assert.equal(new Set(previews.map(([, id]) => id)).size, 21);
  for (const [route, id] of previews) {
    assert(/^[a-z-]+$/.test(id));
    for (const mobile of [false, true]) {
      const name = id + (mobile ? '-mobile' : '') + '.jpg';
      const preview = await page
        .context()
        .browser()
        .newPage({
          viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 900 },
          deviceScaleFactor: 1,
          reducedMotion: 'reduce',
        });
      await preview.route('**/*', localFile);
      await preview.goto(origin + route);
      await preview.evaluate(async () => {
        await document.fonts.ready;
        document.activeElement.blur();
        await Promise.all([...document.images].map((img) => img.decode()));
      });
      await preview.screenshot({ path: path.join(dest, name), quality: 90 });
      await preview.close();
    }
  }
}

async function localFile(route) {
  const url = new URL(route.request().url());
  const file = path.resolve(examples, decodeURIComponent(url.pathname.slice(base.length)));
  if (
    !url.href.startsWith(origin) ||
    !file.startsWith(examples + path.sep) ||
    file.split(path.sep).includes('node_modules') ||
    !/\.(html|css|js|jpg|png|svg|webp|ttf)$/i.test(file) ||
    !fs.existsSync(file)
  ) {
    return route.fulfill({ status: 404, body: 'Outside demo fixtures' });
  }
  return route.fulfill({ path: file });
}

(async () => {
  const browser = await chromium.launch({
    channel: process.env.HUMAN_UI_BROWSER || (process.platform === 'win32' ? 'msedge' : undefined),
  });
  const errors = [];
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    page.setDefaultTimeout(4500);
    await page.route('**/*', localFile);
    page.on('pageerror', (e) => errors.push(page.url() + ' ' + e.message));
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
    });
    if (update) await capture(page);
    if (report) fs.mkdirSync(report, { recursive: true });
    const pages = new Map();
    for (const route of routes) {
      for (const width of [1280, 390, 320]) {
        try {
          const state = await inspect(page, route, width);
          pages.set(route, state);
        } catch (e) {
          errors.push(route + ' ' + width + ': ' + e.message);
        }
        if (report && width !== 320)
          await page.screenshot({
            path: path.join(report, route.replace('/', '-') + '-' + width + '.jpg'),
            quality: 84,
            fullPage: true,
          });
      }
    }
    for (const [source, pageInfo] of pages) {
      for (const link of pageInfo.links) {
        const target = new URL(link);
        if (!target.href.startsWith(origin)) {
          errors.push(source + ' outside demo ' + link);
          continue;
        }
        const dest = target.pathname.slice(base.length);
        if (!dest.endsWith('.html')) {
          if (!fs.existsSync(path.join(examples, dest))) errors.push(source + ' missing ' + link);
          continue;
        }
        if (
          !pages.has(dest) ||
          (target.hash &&
            !pages
              .get(dest)
              .ids.concat(pages.get(dest).editions)
              .includes(decodeURIComponent(target.hash.slice(1))))
        )
          errors.push(source + ' broken link ' + link);
      }
    }
    const index = pages.get('index.html');
    for (const route of routes.slice(1)) {
      if (!index?.links.includes(origin + route)) errors.push('Not in library: ' + route);
    }
    console.log(browser.version(), routes.length + ' pages × 3 widths');
    try {
      checkDocs();
    } catch (e) {
      errors.push(e.message);
    }
    const flows = require('./flows.cjs');
    for (const [name, flow] of Object.entries(flows)) {
      try {
        await flow(page, origin);
        console.log('OK ' + name);
      } catch (e) {
        errors.push(name + ': ' + e.stack);
      }
    }
  } finally {
    await browser.close();
  }
  if (errors.length) {
    console.error([...new Set(errors)].join('\n'));
    process.exitCode = 1;
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
