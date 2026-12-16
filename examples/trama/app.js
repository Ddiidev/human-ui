const $ = (s) => document.querySelector(s);
const inks = {
  argila: {
    maré: ['#fbf2dc', '#763627', '#cc7046', '#386353'],
    jardim: ['#f5dfb7', '#395d49', '#b88139', '#812916'],
    sol: ['#fae5cd', '#a23f30', '#e6af58', '#263f58'],
  },
  pixel: {
    maré: ['#18132e', '#b9a2ff', '#fa80c5', '#e5ff68'],
    jardim: ['#142b34', '#9bffb7', '#9b9aff', '#fae767'],
    sol: ['#300e52', '#ffbe45', '#ff587e', '#f9edff'],
  },
  oficina: {
    maré: ['#fff4d7', '#1647ad', '#ff6b48', '#ffbd26'],
    jardim: ['#fff4e2', '#124333', '#78bfa4', '#f98b8c'],
    sol: ['#f1edff', '#3d246a', '#e65f39', '#ffbb18'],
  },
};
let colors = inks[document.documentElement.dataset.edition] || inks.oficina;
const palettes = [...document.querySelectorAll('[data-palette]')];
const shapes = [...document.querySelectorAll('[data-shape]')];
const undo = $('[data-undo]');
const stack = [];
const state = { palette: 'maré', shape: 'petala', rotations: Array(36).fill(0) };
function art(index, shape = state.shape) {
  const row = Math.floor(index / 6),
    col = index % 6;
  const [paper, blue, red, yellow] = colors[state.palette];
  const flip = (Math.floor(col / 2) + Math.floor(row / 2)) % 2;
  const [a, b, c, d] = flip ? [blue, paper, yellow, red] : [paper, blue, red, yellow];
  const pattern = {
    petala:
      '<path fill="' +
      b +
      '" d="M0 0Q95 5 100 100Q5 95 0 0"/><path fill="' +
      c +
      '" d="M15 15Q81 24 100 100Q29 82 15 15"/><path d="M100 100L29 29Q83 51 100 100" fill="' +
      a +
      '"/><circle cx="100" cy="100" r="21" fill="' +
      d +
      '"/><circle cx="100" cy="100" r="9" fill="' +
      b +
      '"/><circle cx="18" cy="82" r="10" fill="' +
      c +
      '"/><circle cx="82" cy="18" r="10" fill="' +
      b +
      '"/>',
    arco:
      '<g fill="none" stroke-width="16"><circle cx="100" cy="100" r="90" stroke="' +
      b +
      '"/><circle cx="100" cy="100" r="70" stroke="' +
      c +
      '"/><circle cx="100" cy="100" r="50" stroke="' +
      d +
      '"/></g><circle cx="100" cy="100" r="28" fill="' +
      b +
      '"/>',
    quarto:
      '<circle cx="100" cy="100" r="100" fill="' +
      b +
      '"/><path d="M100 100H0L8 62L100 100L29 29L62 8Z" fill="' +
      c +
      '"/><circle cx="100" cy="100" r="36" fill="' +
      d +
      '"/><circle cx="13" cy="13" r="9" fill="' +
      c +
      '"/>',
  };
  return (
    '<svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="' +
    a +
    '"/>' +
    pattern[shape] +
    '</svg>'
  );
}
function angle(index) {
  const base = Math.floor(index / 6) % 2 ? [270, 180] : [0, 90];
  return base[index % 2] + state.rotations[index] * 90;
}
function record() {
  stack.push(structuredClone(state));
  undo.disabled = false;
}
function paintTile(tile, index) {
  tile.style.setProperty('--rotation', angle(index) + 'deg');
  tile.setAttribute('aria-label', 'Azulejo ' + (index + 1) + ', rotação ' + (angle(index) % 360) + ' graus');
}
const tiles = state.rotations.map((_, index) => {
  const tile = document.createElement('button');
  tile.className = 'tile';
  tile.style.setProperty('--order', Math.floor(index / 6) + (index % 6));
  tile.tabIndex = index === 0 ? 0 : -1;
  tile.onfocus = () => {
    for (const t of tiles) t.tabIndex = t === tile ? 0 : -1;
  };
  tile.onclick = () => {
    record();
    state.rotations[index]++;
    paintTile(tile, index);
  };
  tile.onkeydown = (e) => {
    const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -6, ArrowDown: 6 }[e.key];
    if (offset) {
      e.preventDefault();
      if (offset === 1 && index % 6 === 5) return;
      if (offset === -1 && index % 6 === 0) return;
      tiles[index + offset]?.focus();
    }
  };
  $('#pattern').append(tile);
  return tile;
});
function paint() {
  tiles.forEach((tile, i) => {
    tile.innerHTML = art(i);
    paintTile(tile, i);
  });
  $('#pattern').style.setProperty('--paper', colors[state.palette][0]);
  palettes.forEach((b) => {
    const selected = state.palette === b.dataset.palette;
    b.setAttribute('aria-pressed', selected);
    if (selected) $('#pattern-name').textContent = b.textContent;
  });
  shapes.forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.shape === state.shape);
    b.innerHTML = art(0, b.dataset.shape) + b.textContent;
  });
}
function loadPalette() {
  colors = inks[document.documentElement.dataset.edition] || inks.oficina;
  palettes.forEach((b) => {
    b.querySelector('.swatch')?.remove();
    b.insertAdjacentHTML(
      'afterbegin',
      '<span class="swatch" aria-hidden="true">' +
        colors[b.dataset.palette].map((color) => '<i style="background:' + color + '"></i>').join('') +
        '</span>',
    );
  });
  paint();
}
document.addEventListener('directionchange', loadPalette);
for (const [buttons, key] of [
  [palettes, 'palette'],
  [shapes, 'shape'],
]) {
  buttons.forEach(
    (b) =>
      (b.onclick = () => {
        if (state[key] === b.dataset[key]) return;
        record();
        state[key] = b.dataset[key];
        paint();
      }),
  );
}
undo.onclick = () => {
  if (!stack.length) return;
  Object.assign(state, stack.pop());
  paint();
  undo.disabled = !stack.length;
};
$('[data-export]').onclick = () => {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">' +
    tiles
      .map(
        (_, i) =>
          '<g transform="translate(' +
          (i % 6) * 100 +
          ' ' +
          Math.floor(i / 6) * 100 +
          ') rotate(' +
          angle(i) +
          ' 50 50)">' +
          art(i) +
          '</g>',
      )
      .join('') +
    '</svg>';
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  link.download = 'trama-estampa.svg';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
$('[data-help]').onclick = () => $('[data-help-panel]').showModal();
loadPalette();
