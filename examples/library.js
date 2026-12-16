const root = document.documentElement;
const motionButton = document.querySelector('#motion');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const preferenceKey = 'human-ui-gallery-paused';
let paused = false;
try {
  paused = localStorage.getItem(preferenceKey) === 'true';
} catch {
  // A local file can run with browser storage disabled.
}

function applyMotion() {
  const enabled = !paused && !motionPreference.matches;
  root.dataset.motion = enabled ? 'on' : 'off';
  motionButton.hidden = motionPreference.matches;
  const label = enabled ? 'Pausar efeitos' : 'Ativar efeitos';
  motionButton.setAttribute('aria-label', label);
  motionButton.title = label;
  motionButton.querySelector('span').textContent = label;
  if (!enabled) {
    for (const el of document.querySelectorAll('.entering,.changing'))
      el.classList.remove('entering', 'changing');
  }
}
motionButton.addEventListener('click', () => {
  paused = !paused;
  try {
    localStorage.setItem(preferenceKey, String(paused));
  } catch {}
  applyMotion();
});
motionPreference.addEventListener('change', applyMotion);
applyMotion();

const sky = document.querySelector('.sky');
const syncVisibility = () => sky.classList.toggle('suspended', document.hidden);
document.addEventListener('visibilitychange', syncVisibility);
syncVisibility();

// Start an entrance only for work initially below the fold. Content stays visible without JS.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      observer.unobserve(el);
      if (
        root.dataset.motion === 'on' &&
        !el.matches(':target,:focus-within') &&
        entry.boundingClientRect.top > 0
      ) {
        el.classList.add('entering');
      }
    }
  });
  for (const el of document.querySelectorAll('main article:not(.study), #laboratorio .lab')) {
    if (el.getBoundingClientRect().top >= innerHeight) observer.observe(el);
  }
}

function change(el) {
  if (root.dataset.motion !== 'on') return;
  el.classList.remove('changing');
  // Restart a short transition even when selections are made rapidly.
  void el.offsetWidth;
  el.classList.add('changing');
}
document.addEventListener('animationend', (event) => {
  if (event.animationName === 'arrive') event.target.classList.remove('entering');
  if (event.animationName === 'swap') event.target.classList.remove('changing');
});
document.addEventListener('focusin', (event) =>
  event.target.closest('.entering')?.classList.remove('entering'),
);
const group = (attribute, apply) => {
  const choices = [...document.querySelectorAll('[data-' + attribute + ']')];
  choices.forEach(
    (button) =>
      (button.onclick = () => {
        if (button.getAttribute('aria-pressed') === 'true') return;
        choices.forEach((other) => other.setAttribute('aria-pressed', button === other));
        apply(button.dataset[attribute]);
      }),
  );
};
group('device', (device) => {
  const mobile = device === 'mobile';
  for (const grid of document.querySelectorAll('#projects,.variants')) {
    grid.classList.toggle('mobile', mobile);
    change(grid);
  }
  for (const img of document.querySelectorAll('[data-preview]')) {
    img.src = 'previews/' + img.dataset.preview + (mobile ? '-mobile' : '') + '.jpg';
    img.width = mobile ? 390 : 1280;
    img.height = mobile ? 844 : 900;
  }
});
const sample = document.querySelector('#sample');
function refreshStudy() {
  const study = sample.querySelector('.study:not([hidden])');
  const topic = document.querySelector('[data-case][aria-pressed=true]').textContent;
  const mode = document.querySelector('[data-version][aria-pressed=true]').textContent;
  document.querySelector('#study-status').textContent =
    topic + ' · ' + mode + '. ' + study.querySelector('.lesson h3').textContent;
  change(study);
}
group('case', (topic) => {
  for (const study of sample.querySelectorAll('.study')) study.hidden = study.dataset.topic !== topic;
  refreshStudy();
});
group('version', (mode) => {
  sample.dataset.mode = mode;
  refreshStudy();
});

window.addEventListener('pageshow', () => {
  try {
    paused = localStorage.getItem(preferenceKey) === 'true';
    applyMotion();
  } catch {}
});
