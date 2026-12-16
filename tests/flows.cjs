const assert = require('node:assert/strict');
async function fit(p) {
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
    'horizontal overflow',
  );
}
async function open(p, o, r, w = 1280) {
  await p.setViewportSize({ width: w, height: 844 });
  await p.goto(o + r);
  await p.waitForLoadState('domcontentloaded');
  await fit(p);
}
async function fornalha(p, o) {
  for (const w of [1280, 320]) {
    await open(p, o, 'fornalha/index.html', w);
    const x = await p.textContent('#price');
    await p.click('#plus');
    assert.equal(await p.textContent('#qty'), '2');
    assert.equal(await p.textContent('#price'), 'R$ 116');
    assert.notEqual(await p.textContent('#price'), x);
    await p.click('label:has(input[value="72"])');
    await p.click('.cta');
    await p.locator('dialog:not(#art-guide)').waitFor({ state: 'visible' });
    assert.match(await p.textContent('#summary'), /35 cm · R\$ 144/);
    await p.click('#edit');
    assert(await p.locator('dialog:not(#art-guide)').isHidden());
    await p.click('.cta');
    await p.click('#confirm');
    await p.locator('#done').waitFor({ state: 'visible' });
    await p.click('#done');
    assert.equal(await p.textContent('#qty'), '1');
    assert.equal(await p.textContent('#price'), 'R$ 58');
  }
}
async function cume(p, o) {
  for (const w of [1280, 320]) {
    await open(p, o, 'cume/index.html', w);
    await p.click('a[href="perfil.html"]');
    await p.locator('#km').fill('20');
    assert.match(await p.textContent('#reading'), /2,0 km · 1.085 m/);
    await p.locator('#km').press('End');
    assert.match(await p.textContent('#reading'), /8,4 km · 900 m/);
    await p.click('a[href="index.html"]');
  }
}
async function batuque(p, o) {
  for (const w of [1280, 320]) {
    await open(p, o, 'batuque/index.html', w);
    const x = p.locator('.step').first();
    assert.equal(await x.getAttribute('aria-pressed'), 'true');
    await x.press('Enter');
    assert.equal(await x.getAttribute('aria-pressed'), 'false');
    assert(await x.evaluate((el) => document.activeElement === el));
    assert.equal(await p.inputValue('#preset'), 'custom');
    await p.click('#undo');
    assert.equal(await p.inputValue('#preset'), 'baiao');
    assert.equal(await x.getAttribute('aria-pressed'), 'true');
    await p.selectOption('#preset', 'vazio');
    assert.equal(await p.locator('.step[aria-pressed="true"]').count(), 0);
    await p.selectOption('#preset', 'baiao');
    assert((await p.locator('.step[aria-pressed="true"]').count()) > 0);
    await p.click('#undo');
    assert.equal(await p.locator('.step[aria-pressed="true"]').count(), 0);
    await p.selectOption('#preset', 'noite');
    await x.press('ArrowDown');
    assert.equal(await p.evaluate(() => document.activeElement.closest('.row').dataset.instrument), 'snare');
    await p.click('#play-toggle');
    assert.equal(await p.getAttribute('#play-toggle', 'aria-pressed'), 'true');
    await p.waitForFunction(() => document.querySelector('#position').textContent === 'Passo 4');
    await p.locator('#bpm').fill('135');
    assert.equal(await p.textContent('#bpm-value'), '135');
    await p.click('#play-toggle');
    assert.equal(await p.getAttribute('#play-toggle', 'aria-pressed'), 'false');
  }
}
async function trama(p, o) {
  for (const w of [1280, 320]) {
    await open(p, o, 'trama/index.html', w);
    const x = p.locator('.tile').first();
    assert.equal(await p.locator('.tile').count(), 36);
    assert.match(await x.getAttribute('aria-label'), /rotação 0/i);
    await x.press('Enter');
    assert.match(await x.getAttribute('aria-label'), /rotação 90/i);
    await x.press('ArrowRight');
    assert.match(await p.evaluate(() => document.activeElement.getAttribute('aria-label')), /Azulejo 2,/);
    await p.click('[data-palette=jardim]');
    assert.equal(await p.textContent('#pattern-name'), 'Jardim de Musgo');
    assert.match(await x.getAttribute('aria-label'), /rotação 90/i);
    await p.click('[data-undo]');
    assert.equal(await p.textContent('#pattern-name'), 'Maré de Coral');
    await p.click('[data-undo]');
    assert.match(await x.getAttribute('aria-label'), /rotação 0/i);
    await p.click('[data-shape=arco]');
    const d = p.waitForEvent('download');
    await p.click('[data-export]');
    const f = await d;
    const fs = require('node:fs');
    const s = fs.readFileSync(await f.path(), 'utf8');
    assert.deepEqual(
      await p.evaluate((s) => {
        const doc = new DOMParser().parseFromString(s, 'image/svg+xml');
        return [
          doc.querySelectorAll('parsererror').length,
          doc.querySelectorAll('g > svg[width="100"][height="100"]').length,
        ];
      }, s),
      [0, 36],
    );
  }
}
async function orbita(p, o) {
  for (const w of [1280, 320]) {
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await open(p, o, 'orbita/index.html', w);
    assert.equal(await p.getAttribute('#rotate-toggle', 'aria-pressed'), 'false');
    const x = await p.textContent('#planet-name');
    await p.click('#next-planet');
    assert.notEqual(await p.textContent('#planet-name'), x);
    await p.selectOption('#planet-select', '0');
    await p.locator('#planet-select').press('ArrowRight');
    assert.equal(await p.inputValue('#planet-select'), '1');
    assert.equal(await p.textContent('#planet-name'), 'Nácar');
    await p.locator('#next-planet').press('ArrowRight');
    assert.equal(await p.textContent('#planet-name'), 'Thalassa');
    await p.click('#next-planet');
    assert.equal(await p.textContent('#planet-name'), x);
    await p.click('#rotate-toggle');
    assert.equal(await p.getAttribute('#rotate-toggle', 'aria-pressed'), 'true');
    await p.click('#rotate-toggle');
  }
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await p.reload();
  assert.equal(await p.getAttribute('#rotate-toggle', 'aria-pressed'), 'true');
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.waitForSelector('#rotate-toggle[aria-pressed=false]');
}
async function broto(p, o) {
  for (const w of [1280, 320]) {
    await open(p, o, 'broto/index.html', w);
    assert.equal(await p.locator('details tbody tr').count(), 13);
    for (const [id, n] of [
      ['0', 'Manjericão'],
      ['1', 'Hortelã'],
      ['2', 'Alecrim'],
    ]) {
      await p.click('[data-plant="' + id + '"]');
      assert.equal(await p.textContent('#plant-name'), n);
    }
    await p.locator('#hour').fill('4');
    assert.equal(await p.textContent('#reading'), '26%');
    await p.locator('#hour').press('End');
    assert.equal(await p.textContent('#reading'), '48%');
    await p.click('#review');
    assert.equal(await p.getAttribute('#review', 'aria-pressed'), 'true');
    await p.click('#review');
    assert.equal(await p.getAttribute('#review', 'aria-pressed'), 'false');
  }
}
async function collection(p, o) {
  for (const width of [1280, 320]) {
    await open(p, o, 'index.html', width);
    for (const mode of ['mobile', 'desktop']) {
      await p.click('[data-device=' + mode + ']');
      const widths = await p.evaluate(() =>
        Promise.all(
          [...document.images].map(async (i) => {
            i.loading = 'eager';
            await i.decode();
            return i.naturalWidth;
          }),
        ),
      );
      assert.deepEqual(widths, Array(21).fill(mode === 'mobile' ? 390 : 1280));
      await fit(p);
    }
    for (const mode of ['before', 'after']) {
      await p.click('[data-version=' + mode + ']');
      assert.equal(await p.getAttribute('#sample', 'data-mode'), mode);
      assert.match(await p.textContent('.mock:visible'), mode === 'before' ? /Continuar/ : /18h/);
      await fit(p);
    }
  }
}
async function comparisons(p, o) {
  for (const width of [1280, 320]) {
    await open(p, o, 'index.html', width);
    assert.equal(await p.locator('[data-case]').count(), 6);
    for (const topic of ['cinema', 'pedal', 'embarque', 'lavanderia', 'podcast', 'frete']) {
      await p.click('[data-case=' + topic + ']');
      const active = p.locator('.study:not([hidden])');
      assert.equal(await active.getAttribute('data-topic'), topic);
      for (const mode of ['both', 'before', 'after']) {
        await p.click('[data-version=' + mode + ']');
        assert.equal(await active.locator('.stage:visible').count(), mode === 'both' ? 2 : 1);
        assert.equal(await active.locator('.original').isVisible(), mode !== 'after');
        assert.equal(await active.locator('.revision').isVisible(), mode !== 'before');
        assert.equal(await active.locator('.lesson p:visible').count(), mode === 'both' ? 2 : 1);
        await fit(p);
      }
    }
  }
}
async function dobra(p, o) {
  const choices = ['cartaz', 'revista', 'luz'];
  for (const w of [320, 390, 1280]) {
    await open(p, o, 'dobra/index.html#luz', w);
    assert.equal(await p.getAttribute('html', 'data-style'), 'luz');
    for (const id of choices) {
      await p.click('#' + id);
      assert.equal(await p.getAttribute('html', 'data-style'), id);
      assert.equal(await p.getAttribute('#' + id, 'aria-pressed'), 'true');
      await p.click('#about');
      assert(await p.locator('dialog').isVisible());
      assert.equal(await p.locator('#palette span').count(), 4);
      assert((await p.textContent('#type')).length > 30);
      assert.equal((await p.textContent('#name')).toLowerCase(), id);
      assert(await p.locator('#pause').isDisabled());
      assert(await p.locator('dialog').evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
      await p.keyboard.press('Escape');
      await p.click('.action');
      await p.waitForFunction(
        () => document.querySelector('#heading').getBoundingClientRect().top < innerHeight,
      );
      await fit(p);
    }
    await p.click('#next');
    assert.equal(await p.getAttribute('html', 'data-style'), 'cartaz');
    assert.equal(await p.evaluate(() => scrollY), 0);
  }
}
async function motion(p, o) {
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await open(p, o, 'broto/index.html#sinal', 1280);
  assert.equal(await p.locator('#plot .bar').count(), 13);
  await p.click('#art-info');
  await p.click('#art-pause');
  await p.keyboard.press('Escape');
  await open(p, o, 'orbita/index.html#atlas', 1280);
  assert.equal(await p.getAttribute('html', 'data-motion'), 'off');
  assert.equal(await p.getAttribute('#rotate-toggle', 'aria-pressed'), 'false');
  await p.click('#art-info');
  await p.click('#art-pause');
  await p.keyboard.press('Escape');
  await open(p, o, 'index.html', 1280);
  const turn = () => p.locator('.sky svg').evaluate((el) => getComputedStyle(el).transform);
  const start = await turn();
  await p.waitForFunction(
    (start) => getComputedStyle(document.querySelector('.sky svg')).transform !== start,
    start,
  );
  await p.click('#motion');
  assert.equal(await p.getAttribute('html', 'data-motion'), 'off');
  await p.reload();
  assert.equal(await p.getAttribute('html', 'data-motion'), 'off');
  const held = await turn();
  await p.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))),
  );
  assert.equal(await turn(), held);
  await p.click('#motion');
  assert.equal(await p.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'smooth');
  const card = p.locator('.card').first();
  await card.hover();
  await p.waitForFunction(() => getComputedStyle(document.querySelector('.preview')).transform !== 'none');
  await p.mouse.move(0, 0);
  await p.waitForFunction(() => getComputedStyle(document.querySelector('.preview')).transform === 'none');
  await p.evaluate(() => {
    window.entrances = [];
    document.addEventListener('animationstart', (e) => window.entrances.push(e.animationName));
  });
  await p.click('header a[href="#laboratorio"]');
  await p.waitForFunction(() => window.entrances.includes('arrive'));
  await p.waitForFunction(
    () => document.querySelector('#laboratorio').getBoundingClientRect().top < innerHeight / 2,
  );
  for (const [id, selector, animation] of [
    ['cartaz', '.print', 'sheet'],
    ['revista', '.photo img', 'turn'],
    ['luz', '#rays', 'depth'],
  ]) {
    await open(p, o, 'dobra/index.html#' + id, 1280);
    const initial = await p.locator(selector).evaluate((el) => getComputedStyle(el).transform);
    await p.evaluate(() => {
      window.started = [];
      document.addEventListener('animationstart', (e) => window.started.push(e.animationName));
    });
    await p.click('.action');
    await p.waitForFunction(
      ([selector, initial]) => getComputedStyle(document.querySelector(selector)).transform !== initial,
      [selector, initial],
    );
    await p.waitForFunction((name) => window.started.includes(name), animation);
  }
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.waitForSelector('html[data-motion=off]');
  await open(p, o, 'index.html', 320);
  assert(await p.locator('#motion').isHidden());
  assert.equal(await p.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
  assert.equal(
    await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length),
    0,
  );
}
async function editions(p, o) {
  for (const [project, first, last] of [
    ['orbita', 'cosmos', 'radar'],
    ['fornalha', 'casa', 'festa'],
    ['broto', 'horta', 'sinal'],
    ['trama', 'oficina', 'pixel'],
    ['cume', 'serra', 'campo'],
    ['batuque', 'palco', 'clube'],
  ]) {
    await open(p, o, project + '/index.html#' + last, 1280);
    assert.equal(await p.getAttribute('html', 'data-edition'), last);
    const choices = p.locator('#directions [data-edition]');
    assert.equal(await choices.count(), 3);
    if (project === 'orbita') await p.click('#next-planet');
    if (project === 'fornalha') await p.click('#plus');
    if (project === 'broto') await p.locator('#hour').fill('4');
    if (project === 'trama') await p.locator('.tile').first().press('Enter');
    if (project === 'batuque') {
      const pad = p.locator('.step').first();
      await pad.press('Enter');
      await pad.press('ArrowDown');
      assert.equal(await p.getAttribute('.step:focus', 'data-step'), '1');
      await p.keyboard.press('ArrowRight');
      assert.equal(
        await p.evaluate(() => document.activeElement.closest('.row').dataset.instrument),
        'snare',
      );
    }
    for (const control of await choices.all()) {
      const id = await control.getAttribute('data-edition');
      await control.click();
      assert.equal(await p.getAttribute('html', 'data-edition'), id);
      assert.equal(await control.getAttribute('aria-pressed'), 'true');
      assert.equal(new URL(p.url()).hash, '#' + id);
      for (const width of [1280, 854, 390, 320]) {
        await p.setViewportSize({ width, height: 844 });
        // Let responsive charts redraw before measuring the new viewport.
        await p.evaluate(
          () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
        );
        assert(
          await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
          project + ' ' + id + ' at ' + width,
        );
      }
      await p.click('#art-info');
      assert.equal(await p.textContent('#art-title'), await control.textContent());
      assert.equal(await p.locator('#art-palette span').count(), 4);
      assert(await p.locator('#art-pause').isDisabled());
      assert(await p.locator('#art-guide').evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
      await p.keyboard.press('Escape');
      if (project === 'orbita') assert.equal(await p.textContent('#planet-name'), 'Nácar');
      if (project === 'fornalha') assert.equal(await p.textContent('#qty'), '2');
      if (project === 'broto') assert.equal(await p.inputValue('#hour'), '4');
      if (project === 'trama')
        assert.match(await p.locator('.tile').first().getAttribute('aria-label'), /rotação 90/i);
      if (project === 'batuque') assert.equal(await p.inputValue('#preset'), 'custom');
      if (project === 'cume') {
        await p.click('a[href^="perfil.html"]');
        assert.equal(await p.getAttribute('html', 'data-edition'), id);
        await p.locator('#km').fill('20');
        await fit(p);
        await p.click('a[href^="index.html"]');
        assert.equal(await p.getAttribute('html', 'data-edition'), id);
      }
    }
    await p.click('#style-' + first);
    assert.equal(await p.getAttribute('html', 'data-edition'), first);
  }
}
module.exports = {
  collection,
  editions,
  comparisons,
  dobra,
  motion,
  fornalha,
  cume,
  batuque,
  trama,
  orbita,
  broto,
};
