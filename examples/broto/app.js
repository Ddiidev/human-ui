const $ = (id) => document.getElementById(id);
const plants = [
  {
    name: 'Manjericão',
    goal: [45, 65],
    series: [48, 51, 73, 77, 70, 62, 60, 54, 50, 51, 47, 39, 34],
    note: 'Confira o solo antes de regar.',
    paper: '#f9d998',
  },
  {
    name: 'Hortelã',
    goal: [55, 75],
    series: [45, 43, 41, 56, 68, 71, 74, 69, 65, 62, 60, 58, 56],
    note: 'Próxima leitura amanhã às 6h.',
    paper: '#bfe5c4',
  },
  {
    name: 'Alecrim',
    goal: [25, 40],
    series: [32, 31, 29, 28, 26, 26, 25, 22, 27, 51, 54, 50, 48],
    note: 'Confira se a água está escoando.',
    paper: '#fbc8a9',
  },
];
let plant = plants[0];
const buttons = document.querySelectorAll('[data-plant]');
function illustrate(index) {
  let leaves = '';
  const outline = [
    'M0 0 C-54 -22 -36 -77 0 -100 C48 -61 44 -16 0 0',
    'M0 0 Q-24 -8 -30 -27L-24 -26L-37 -47L-29 -46L-31 -67L-24 -64L-18 -83L-14 -78L0 -100L14 -78L18 -83L24 -64L31 -67L29 -46L37 -47L24 -26L30 -27Q24 -8 0 0',
    'M0 0 Q-15 -64 0 -100 Q15 -64 0 0',
  ][index];
  for (const [x, y, angle, scale] of [
    [190, 214, -34, 0.91],
    [210, 214, 38, 1],
    [196, 213, 11, 1.22],
    [204, 216, -8, 0.85],
  ]) {
    leaves +=
      '<g transform="translate(' +
      x +
      ' ' +
      y +
      ') rotate(' +
      angle +
      ') scale(' +
      scale +
      ')"><path d="M0 0V-102" stroke="#27612a" stroke-width="6" stroke-linecap="round"/>';
    const count = index === 2 ? 15 : 5;
    for (let n = 0; n < count; n++) {
      const bend = (n % 2 === 0 ? -1 : 1) * (n === count - 1 ? 0 : index === 2 ? 36 : 96 - n * 12);
      const length = (index === 2 ? 0.58 : 0.97) - (n / count) * 0.26;
      const light = (n + (angle > 0 ? 1 : 0)) % 3 === 1;
      leaves +=
        '<g transform="translate(0 ' +
        (-24 - (75 * n) / (count - 1)) +
        ') rotate(' +
        bend +
        ') scale(' +
        length +
        ')"><path fill="url(#' +
        (light ? 'leaf' : 'shade') +
        ')" d="' +
        outline +
        '"/><path fill="#19391b" opacity=".18" d="M0 0 Q-8 -47 0 -100 Q14 -42 0 0"/><path fill="none" stroke="#e2f998" opacity=".6" stroke-width="2.4" d="M0 0 Q-6 -49 0 -93' +
        (index === 2 ? '' : ' M-3 -30 l-21 -20 M-3 -51l-15 -17 M-3 -27 l22 -19 M-3 -52l20 -16') +
        '"/></g>';
    }
    leaves += '</g>';
  }
  $('foliage').innerHTML = leaves;
}
function grade(v) {
  return v < plant.goal[0] ? 'Abaixo' : v > plant.goal[1] ? 'Acima' : 'Ideal';
}
const time = (n) => n + 6 + 'h';
let plotWidth, plotHeight;
function draw() {
  const { series, goal } = plant;
  const n = Number($('hour').value),
    v = series[n];
  $('reading').textContent = v + '%';
  $('at').textContent = 'Hoje, ' + time(n);
  $('hour').setAttribute('aria-valuetext', time(n) + ', ' + v + '%, ' + grade(v));
  const svg = $('plot');
  const signal = document.documentElement.dataset.edition === 'sinal';
  const w = svg.clientWidth,
    h = svg.clientHeight;
  if (!w || !h) return;
  plotWidth = w;
  plotHeight = h;
  const small = w < 400,
    left = (small ? 36 : 48) + (signal ? 14 : 0),
    right = w - 18,
    bottom = h - 42;
  const x = (i) => left + ((right - left) * i) / 12,
    y = (value) => bottom - ((bottom - 18) * value) / 80;
  const label = (px, py, value, anchor = 'middle') =>
    '<text x="' +
    px +
    '" y="' +
    py +
    '" text-anchor="' +
    anchor +
    '" fill="#d5e3d8" font-size="' +
    (small ? 14 : 16) +
    '" font-weight="600">' +
    value +
    '</text>';
  let content =
    '<defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#dafa75" stop-opacity=".32"/><stop offset="1" stop-color="#cdff7e" stop-opacity="0"/></linearGradient></defs>';
  content +=
    '<rect x="' +
    left +
    '" y="' +
    y(goal[1]) +
    '" width="' +
    (right - left) +
    '" height="' +
    (y(goal[0]) - y(goal[1])) +
    '" fill="#65dcb2" opacity=".22" rx="6"/>';
  for (let value = 0; value <= 80; value += 20) {
    content +=
      label(left - 12 - (signal ? 14 : 0), y(value) + 5, value, 'end') +
      '<path d="M' +
      left +
      ' ' +
      y(value) +
      'H' +
      right +
      '" stroke="#ecfdd633" stroke-dasharray="4 5"/>';
  }
  let line = 'M' + x(0) + ' ' + y(series[0]);
  series.forEach((value, i) => {
    if (i % (small ? 4 : 3) === 0) content += label(x(i), h - 8, time(i));
    if (i === 0) return;
    const px = x(i - 1),
      dx = x(i) - px;
    line +=
      'C' +
      (px + dx * 0.36) +
      ' ' +
      y(series[i - 1]) +
      ' ' +
      (px + dx * 0.64) +
      ' ' +
      y(value) +
      ' ' +
      x(i) +
      ' ' +
      y(value);
  });
  const curve =
    '<path d="' +
    line +
    'V' +
    bottom +
    'H' +
    left +
    'Z" fill="url(#fill)"/><path d="' +
    line +
    '" stroke="#e2fb78" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" fill="none"/>';
  const width = Math.min(32, (right - left) / 18);
  const bars = signal
    ? series
        .map(
          (value, i) =>
            '<rect class="bar" x="' +
            (x(i) - width / 2) +
            '" y="' +
            y(value) +
            '" width="' +
            width +
            '" height="' +
            (bottom - y(value)) +
            '" rx="5" fill="' +
            (i === n ? '#fff5a1' : '#65e3ee') +
            '"/>',
        )
        .join('')
    : '';
  svg.innerHTML =
    content +
    (signal ? bars : curve) +
    '<path d="M' +
    x(n) +
    ' 8V' +
    bottom +
    '" stroke="#f7ffd7" stroke-width="2" stroke-dasharray="4 4"/><circle cx="' +
    x(n) +
    '" cy="' +
    y(v) +
    '" r="10" fill="#153d32" stroke="#fffbd4" stroke-width="5"/>';
  $('hour').style.left = left - 11 + 'px';
  $('hour').style.width = 'calc(100% - ' + (w - right + left - 22) + 'px)';
}
function review() {
  $('review').setAttribute('aria-pressed', !!plant.reviewed);
  $('review').querySelector('span').textContent = plant.reviewed ? 'Desfazer revisão' : 'Marcar revisão';
}
function choose(index) {
  plant = plants[index];
  buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === index));
  $('hour').value = 12;
  $('plant-name').textContent = plant.name;
  $('bed').textContent = 'Canteiro 0' + (index + 1);
  document.querySelector('.specimen').style.backgroundColor = plant.paper;
  $('goal').textContent = 'Ideal de ' + plant.goal.join(' a ') + '%';
  const last = plant.series.at(-1);
  $('status').textContent =
    last + '% às 18h · ' + (grade(last) === 'Ideal' ? 'Na faixa ideal' : grade(last) + ' do ideal');
  $('note').textContent = plant.note;
  document.querySelector('tbody').innerHTML = plant.series
    .map(
      (v, i) => '<tr><th scope="row">' + time(i) + '</th><td>' + v + '%</td><td>' + grade(v) + '</td></tr>',
    )
    .join('');
  illustrate(index);
  draw();
  review();
  animatePlant();
}
function animatePlant() {
  const { motion, edition } = document.documentElement.dataset;
  if (motion !== 'on') return;
  const plant = document.querySelector('.plant');
  if (edition === 'sinal') {
    document.querySelectorAll('.bar').forEach((bar, i) =>
      bar.animate([{ transform: 'scaleY(.1)' }, { transform: 'scaleY(1)' }], {
        duration: 280,
        delay: i * 21,
        fill: 'backwards',
        easing: 'ease-out',
      }),
    );
  } else if (edition === 'flora') {
    $('plot').animate([{ clipPath: 'inset(0 98% 0 0)' }, { clipPath: 'inset(0)' }], { duration: 550 });
    plant.animate(
      [
        { translate: '30px 0', opacity: 0.2 },
        { translate: '0 0', opacity: 1 },
      ],
      { duration: 440 },
    );
  } else {
    $('foliage').animate(
      [
        { scale: '.74', rotate: '-6deg' },
        { scale: '1', rotate: '0deg' },
      ],
      { duration: 480, easing: 'ease-out' },
    );
  }
}
document.addEventListener('directionchange', () => {
  draw();
  animatePlant();
});
buttons.forEach((button, i) => (button.onclick = () => choose(i)));
$('hour').oninput = draw;
$('review').onclick = () => {
  plant.reviewed = !plant.reviewed;
  review();
};
choose(0);
new ResizeObserver(() => {
  const plot = $('plot');
  if (plot.clientWidth !== plotWidth || plot.clientHeight !== plotHeight) draw();
}).observe($('plot'));
