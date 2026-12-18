const instruments = ['kick', 'snare', 'hat', 'clap'];
const patterns = {
  baiao: { kick: [0, 4], snare: [2, 6], hat: [0, 1, 2, 3, 4, 5, 6, 7], clap: [3, 7] },
  noite: { kick: [0, 3, 6], snare: [2, 5, 7], hat: [1, 3, 5, 7], clap: [2, 6] },
  vazio: { kick: [], snare: [], hat: [], clap: [] },
};
const rows = Object.fromEntries(
  instruments.map((name) => [name, document.querySelector(`[data-instrument="${name}"] .steps`)]),
);
const state = Object.fromEntries(instruments.map((name) => [name, new Set(patterns.baiao[name])]));
const preset = document.querySelector('#preset');

const stack = [];
let playing = false,
  step = 0,
  timer,
  audio,
  noiseBuffer;
let current = 'baiao';
const undo = document.querySelector('#undo');
const bpm = document.querySelector('#bpm');
function snapshot() {
  stack.push({
    name: current,
    pattern: Object.fromEntries(instruments.map((name) => [name, [...state[name]]])),
  });
  undo.disabled = false;
}
function load(name, pattern) {
  current = name;
  instruments.forEach((i) => (state[i] = new Set(pattern[i])));
  render();
}
function render() {
  preset.value = current;
  instruments.forEach((name) => {
    Array.from(rows[name].children).forEach((button, i) => {
      button.setAttribute('aria-pressed', state[name].has(i));
      button.classList.toggle('on', state[name].has(i));
    });
  });
  if (!playing) wave(-1);
}
function wave(at) {
  const shape = [];
  for (let i = 0; i < 8; i++) {
    const height = instruments.reduce((h, k) => h + (state[k].has(i) ? 6 : 0), 0);
    for (let t = 0; t < 45; t++) {
      const v = height * Math.exp(-t / 22) * (Math.sin(t * 1.5) + 0.33 * Math.sin(t * 3.7));
      shape.push((shape.length ? 'L' : 'M') + (i * 45 + t) + ' ' + (27 - v).toFixed(2));
    }
  }
  const graph = document.querySelector('#rhythm-display');
  graph.querySelector('path').setAttribute('d', shape.join(' '));
  graph.classList.toggle('playing', at !== -1);
  const cursor = graph.querySelector('rect');
  cursor.setAttribute('x', 45 * at);
  cursor.setAttribute('visibility', at < 0 ? 'hidden' : 'visible');
  document.querySelector('#position').textContent = at === -1 ? '8 passos' : 'Passo ' + (at + 1);
}
document
  .querySelector('#rhythm-display')
  .insertAdjacentHTML('afterbegin', '<rect width="45" height="54" fill="#ff71b84a" stroke="none" rx="6"/>');
instruments.forEach((name) => {
  const row = rows[name];
  const label = row.parentElement.querySelector('strong').textContent;
  for (let i = 0; i < 8; i++) {
    const button = document.createElement('button');
    button.className = 'step';
    button.dataset.step = i;
    button.tabIndex = i === 0 && name === instruments[0] ? 0 : -1;
    button.onfocus = () => {
      for (const pad of document.querySelectorAll('.step')) pad.tabIndex = pad === button ? 0 : -1;
    };
    button.onkeydown = (event) => {
      const offset = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[
        event.key
      ];
      if (!offset) return;
      event.preventDefault();
      if (document.documentElement.dataset.edition === 'clube') offset.reverse();
      const targetRow = rows[instruments[instruments.indexOf(name) + offset[1]]];
      targetRow?.children[i + offset[0]]?.focus();
    };
    button.setAttribute('aria-label', label + ', passo ' + (i + 1));
    button.onclick = () => {
      snapshot();
      if (state[name].has(i)) state[name].delete(i);
      else state[name].add(i);
      current = 'custom';
      render();
    };
    row.append(button);
  }
});
function tone(type) {
  if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
  const now = audio.currentTime;
  if (type === 'kick') {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.connect(gain).connect(audio.destination);
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.12);
    gain.gain.setValueAtTime(0.7, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
    osc.start(now);
    osc.stop(now + 0.22);
    return;
  }
  const source = audio.createBufferSource();
  if (!noiseBuffer) {
    noiseBuffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * 0.25), audio.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  source.buffer = noiseBuffer;
  const filter = audio.createBiquadFilter();
  filter.type = type === 'hat' ? 'highpass' : 'bandpass';
  filter.frequency.value = type === 'hat' ? 6500 : type === 'snare' ? 1800 : 1100;
  filter.Q.value = type === 'clap' ? 1.2 : 0.8;
  const gain = audio.createGain();
  gain.gain.setValueAtTime(type === 'hat' ? 0.11 : type === 'clap' ? 0.2 : 0.25, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + (type === 'clap' ? 0.18 : 0.12));
  source.connect(filter).connect(gain).connect(audio.destination);
  source.start(now);
  source.stop(now + 0.25);
}

function tick() {
  instruments.forEach((name) => {
    Array.from(rows[name].children).forEach((b, i) => b.classList.toggle('current', i === step));
    if (state[name].has(step)) tone(name);
  });
  wave(step);
  step = (step + 1) % 8;
  timer = setTimeout(tick, 30000 / Number(bpm.value));
}
const player = document.querySelector('#play-toggle');
player.onclick = () => {
  playing = !playing;
  player.setAttribute('aria-pressed', playing);
  player.querySelector('span:last-child').textContent = playing ? 'Pausar' : 'Reproduzir';
  if (playing) tick();
  else {
    clearTimeout(timer);
    document.querySelectorAll('.step.current').forEach((el) => el.classList.remove('current'));
    wave(-1);
  }
};
function updateTempo() {
  document.querySelector('#bpm-value').value = bpm.value;
  const progress = (bpm.value - bpm.min) / (bpm.max - bpm.min);
  bpm.style.setProperty('--tempo-progress', `${progress * 100}%`);
}
bpm.addEventListener('input', updateTempo);
updateTempo();

const toolbar = document.querySelector('.clube-toolbar');
const directionNav = document.querySelector('#directions');
const clubeItems = [
  [document.querySelector('.logo'), directionNav],
  [document.querySelector('#play-toggle'), toolbar],
  [document.querySelector('.tempo'), toolbar],
  [document.querySelector('.controls'), toolbar],
].map(([element, destination]) => {
  const home = document.createComment('Original position');
  element.before(home);
  return { element, destination, home };
});

function positionClubeControls() {
  const isClube = document.documentElement.dataset.edition === 'clube';
  const focused = document.activeElement;
  for (const { element, destination, home } of clubeItems) {
    if (isClube) destination.append(element);
    else home.after(element);
  }
  toolbar.hidden = !isClube;
  if (focused !== document.body && document.activeElement !== focused) {
    focused.focus({ preventScroll: true });
  }
}

document.addEventListener('directionchange', positionClubeControls);
positionClubeControls();
preset.onchange = () => {
  snapshot();
  load(preset.value, patterns[preset.value]);
};
document.querySelector('#clear').onclick = () => {
  snapshot();
  load('vazio', patterns.vazio);
};
undo.onclick = () => {
  const old = stack.pop();
  if (old) load(old.name, old.pattern);
  undo.disabled = !stack.length;
};
render();
