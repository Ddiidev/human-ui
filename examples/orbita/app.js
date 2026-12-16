const $ = (id) => document.getElementById(id);
const canvas = $('planet-canvas'),
  ctx = canvas.getContext('2d');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const worlds = [
  {
    name: 'Vespera',
    type: 'Gigante gasoso · Anéis de cobre',
    distance: '0,72 UA',
    diameter: '85.940 km',
    temp: '−18 °C',
    signal: 'Pulsante',
    note: 'Ventos de oeste arrastam cristais de cobre pela atmosfera. Os anéis concentram poeira e fragmentos de duas luas antigas.',
    accent: '#ffbe86',
    stops: [
      [56, 27, 63],
      [142, 57, 59],
      [234, 112, 62],
      [255, 173, 107],
      [255, 221, 165],
      [255, 248, 227],
    ],
  },
  {
    name: 'Nácar',
    type: 'Planeta gelado · Crosta de sal',
    distance: '2,41 UA',
    diameter: '31.200 km',
    temp: '−142 °C',
    signal: 'Intermitente',
    note: 'O brilho pálido dos polos esconde um oceano salgado. No inverno, o gelo avança pelas fendas escuras da superfície.',
    accent: '#b2e9ff',
    stops: [
      [19, 51, 91],
      [38, 102, 149],
      [119, 178, 199],
      [181, 222, 226],
      [223, 249, 236],
      [255, 255, 245],
    ],
  },
  {
    name: 'Thalassa',
    type: 'Mundo oceânico · Maré azul',
    distance: '3,08 UA',
    diameter: '15.610 km',
    temp: '6 °C',
    signal: 'Contínuo',
    note: 'Ventos frios abrem espirais de nuvens acima do mar. A cada nove horas, a maré cobre a última ilha do hemisfério sul.',
    accent: '#6af2d9',
    stops: [
      [9, 13, 48],
      [9, 59, 136],
      [11, 124, 164],
      [56, 213, 197],
      [197, 244, 221],
      [255, 255, 255],
    ],
  },
];
let active = 0,
  rotating = false,
  frame,
  last = 0,
  offset = 0;
let seed = 420;
function random() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 4294967296;
}
const sky = document.createElement('canvas');
sky.id = 'sky';
sky.width = 1800;
sky.height = 1100;
sky.setAttribute('aria-hidden', 'true');
document.body.prepend(sky);
const skyCtx = sky.getContext('2d');
for (let i = 0; i < 1600; i++) {
  const x = random() * 1800,
    y = random() * 1100,
    r = 0.3 + random() ** 5 * 1.8;
  skyCtx.fillStyle = 'rgba(212,226,255,' + (0.12 + random() * 0.62) + ')';
  skyCtx.beginPath();
  skyCtx.arc(x, y, r, 0, Math.PI * 2);
  skyCtx.fill();
  if (r > 2) skyCtx.fillRect(x - 0.5, y - 6, 1, 12);
}
const field = Float32Array.from({ length: 65536 }, () => random() - 0.5);
function noise(x, y) {
  const i = Math.floor(x),
    j = Math.floor(y);
  const a = (i & 255) + 256 * (j & 255),
    b = ((i + 1) & 255) + 256 * (j & 255);
  let u = x - i,
    v = y - j;
  u *= u * (3 - 2 * u);
  v *= v * (3 - 2 * v);
  return (
    (field[a] * (1 - u) + field[b] * u) * (1 - v) +
    (field[(a + 256) & 65535] * (1 - u) + field[(b + 256) & 65535] * u) * v
  );
}
function clouds(x, y) {
  let value = 0;
  for (let k = 1; k < 64; k *= 2) value += noise(x * k, y * k) / k;
  return value;
}
// Seamless longitude texture. Cache it independently from the lighting.
function buildTexture(index) {
  const tex = new Uint8Array(1024 * 512 * 3);
  const { stops } = worlds[index];
  for (let y = 0; y < 512; y++) {
    const v = y / 512;
    for (let x = 0; x < 1024; x++) {
      const u = x / 1024;
      const warp = clouds(u * 8, v * 9);
      const fine = clouds(16 * u, v * 38 + warp * 1.9);
      const lat = v + warp * 0.035 + fine * 0.013;
      let t =
        0.5 +
        0.16 * Math.sin(lat * 51) +
        0.08 * Math.sin(lat * 236) +
        0.1 * Math.cos(lat * 84) +
        fine * 0.46 +
        clouds(u * 8, lat * 250) * 0.2;
      if (index === 1) t = 0.7 + warp * 0.65 - Math.abs(fine) * 0.95 + noise(u * 64, v * 46) * 0.12;
      if (index === 2) t = 0.28 + warp * 0.48 + Math.max(0, fine + 0.05) * 1.16;
      if (x > 976) {
        const fade = (x - 976) / 48;
        // Blend across the seam using the first texel at this latitude.
        for (let k = 0; k < 3; k++)
          tex[(y * 1024 + x) * 3 + k] =
            tex[y * 1024 * 3 + k] * fade + tex[(y * 1024 + 976) * 3 + k] * (1 - fade);
        continue;
      }
      const f = Math.max(0, Math.min(4.999, 5 * t)),
        a = Math.floor(f);
      for (let k = 0; k < 3; k++)
        tex[(y * 1024 + x) * 3 + k] = stops[a][k] + (stops[a + 1][k] - stops[a][k]) * (f - a);
    }
  }
  return tex;
}
const globe = document.createElement('canvas');
const size = 680;
globe.width = globe.height = size;
const surface = globe.getContext('2d');
const pixels = surface.createImageData(size, size);
const longitude = new Uint16Array(size * size),
  latitude = new Uint32Array(size * size),
  light = new Float32Array(size * size),
  rim = new Float32Array(size * size);
for (let i = 0; i < size * size; i++) {
  const x = (((i % size) + 0.5) * 2) / size - 1,
    y = ((Math.floor(i / size) + 0.5) * 2) / size - 1;
  const z = Math.sqrt(1 - x * x - y * y);
  if (!z) continue;
  const tilt = y * 0.964 - z * 0.266;
  longitude[i] = Math.floor(512 + (Math.atan2(x, z * 0.964 + y * 0.266) * 512) / Math.PI);
  latitude[i] = Math.min(511, Math.floor((Math.asin(tilt) / Math.PI + 0.5) * 512)) * 1024;
  const sun = Math.max(0, -x * 0.59 - y * 0.73 + z * 0.37);
  light[i] = 0.035 + 1.08 * Math.pow(sun, 0.68);
  rim[i] = Math.pow(1 - z, 3) * (0.19 + sun * 1.6);
  pixels.data[4 * i + 3] = Math.min(255, z * 3800);
}
const textures = [];
function draw() {
  const texture = (textures[active] ??= buildTexture(active));
  const layer = pixels.data;
  for (let i = 0; i < size * size; i++) {
    if (!light[i]) continue;
    const j = 3 * (latitude[i] + ((longitude[i] + offset) & 1023));
    const v = light[i],
      h = rim[i];
    layer[4 * i] = texture[j] * v + h * 232 + 4;
    layer[4 * i + 1] = texture[j + 1] * v + h * 218 + 5;
    layer[4 * i + 2] = texture[j + 2] * v + h * 219 + 14;
  }
  surface.putImageData(pixels, 0, 0);
  ctx.clearRect(0, 0, 1200, 970);
  ctx.save();
  ctx.translate(600, 485);
  ctx.rotate([-0.42, 0.17, -0.23][active]);
  const r = [321, 385, 361][active];
  const haze = ctx.createRadialGradient(0, 0, r * 0.98, 0, 0, r * 1.4);
  haze.addColorStop(0, worlds[active].accent + '48');
  haze.addColorStop(0.18, worlds[active].accent + '14');
  haze.addColorStop(1, worlds[active].accent + '00');
  ctx.fillStyle = haze;
  ctx.fillRect(-540, -540, 1080, 1080);
  if (!active) rings(false);
  ctx.drawImage(globe, -r, -r, r * 2, r * 2);
  if (!active) rings(true);
  ctx.restore();
}
function rings(front) {
  ctx.save();
  ctx.scale(1, 0.266);
  for (let i = 394; i < 627; i++) {
    if ((i > 536 && i < 553) || (i > 580 && i < 584)) continue;
    const optical = Math.sin(i * 0.39) * 0.11 + noise(i * 0.8, 0) * 0.29;
    const opacity = i < 441 ? 0.19 : i < 500 ? 0.56 : i < 537 ? 0.84 : i < 600 ? 0.42 : 0.21;
    ctx.strokeStyle = i < 500 ? '#fd9553' : '#ffd7aa';
    ctx.globalAlpha = Math.max(0.02, Math.min(1, opacity + optical));
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, i, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
function update() {
  const world = worlds[active];
  document.documentElement.style.setProperty('--accent', world.accent);
  for (const key of ['name', 'type', 'note', 'temp', 'signal', 'distance', 'diameter'])
    $('planet-' + key).textContent = world[key];
  $('planet-index').textContent = '0' + (active + 1) + ' / 03';
  $('planet-select').value = active;
  canvas.setAttribute('aria-label', world.name + ' · ' + world.type);
  offset = 0;
  draw();
  const { edition, motion } = document.documentElement.dataset;
  if (motion === 'on') {
    const target = edition === 'cosmos' ? $('planet-name') : canvas;
    const start =
      edition === 'radar'
        ? { scale: '.82', opacity: 0.3 }
        : edition === 'atlas'
          ? { translate: '32px 0', opacity: 0.6 }
          : { translate: '0 14px', opacity: 0.5 };
    target.animate([start, { translate: '0 0', opacity: 1, scale: '1' }], {
      duration: 390,
      easing: 'ease-out',
    });
  }
}
function animate(now) {
  if (now - last > 60) {
    offset = (offset + 1) & 1023;
    draw();
    last = now;
  }
  frame = requestAnimationFrame(animate);
}
function rotate(enabled) {
  cancelAnimationFrame(frame);
  rotating = enabled;
  $('rotate-toggle').setAttribute('aria-pressed', enabled);
  $('rotate-toggle').textContent = enabled ? 'Ⅱ   Pausar rotação' : '▶   Girar planeta';
  if (enabled) frame = requestAnimationFrame(animate);
}
function change(delta) {
  active = (active + delta + worlds.length) % worlds.length;
  update();
}
$('planet-select').onchange = (e) => {
  active = Number(e.target.value);
  update();
};
$('prev-planet').onclick = () => change(-1);
$('next-planet').onclick = () => change(1);
$('rotate-toggle').onclick = () => rotate(!rotating);
document.addEventListener('keydown', (e) => {
  if (e.target.closest('select,input,#directions,dialog') || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === 'ArrowLeft') change(-1);
  if (e.key === 'ArrowRight') change(1);
});
motion.addEventListener('change', () => {
  if (motion.matches) rotate(false);
});
update();
rotate(document.documentElement.dataset.motion === 'on');
document.addEventListener('effectschange', () => {
  if (document.documentElement.dataset.motion === 'off') rotate(false);
});
