const root = document.documentElement;
const $ = (id) => document.getElementById(id);
const controls = [...document.querySelectorAll('header [aria-pressed]')];
const dialog = document.querySelector('dialog');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const guides = {
  cartaz: {
    name: 'Cartaz',
    colors: ['#FF5035', '#181510', '#FFF0CA', '#FFDB36'],
    intent:
      'O nome precisa funcionar de longe. A faixa de papel e o selo amarelo dão ao cartaz duas formas reconhecíveis mesmo em miniatura.',
    type: 'Impact comprime o título em letras altas. Arial em negrito destaca as informações da feira.',
    movement:
      'A fita gira como um bloco de papel. Os horários entram pela lateral, como folhas que deslizam sobre a mesa.',
  },
  revista: {
    name: 'Revista',
    colors: ['#FAF0DF', '#691E2A', '#B83E27', '#E5A788'],
    intent:
      'A capa em papel cru deixa a fotografia mostrar a costura, o relevo e as bordas do livro. A margem segue a lógica de uma página impressa.',
    type: 'Georgia em itálico assina a capa. A mesma família em romano dá ritmo à leitura. Segoe UI identifica local e hora.',
    movement:
      'A foto se desloca dentro da moldura. A página seguinte aparece de baixo para cima, como uma nova abertura de revista.',
  },
  luz: {
    name: 'Luz',
    colors: ['#090922', '#F6F8FF', '#8AF7E1', '#9481FF'],
    intent:
      'Uma folha se transforma em feixes de luz. A composição central reserva o espaço escuro para o nome e deixa a cor desenhar as bordas.',
    type: 'Century Gothic abre as letras do título. Segoe UI conduz a leitura e Consolas alinha os horários.',
    movement:
      'Os feixes acompanham a rolagem em profundidade. Os horários aumentam e ganham contraste ao entrar na tela.',
  },
};
const preferenceKey = 'human-ui-gallery-paused';
let paused = false;
try {
  paused = localStorage.getItem(preferenceKey) === 'true';
} catch {}
let motion = false;
let active = 'cartaz';
let painted = false;
function light() {
  if (painted) return;
  const canvas = $('rays');
  const ctx = canvas.getContext('2d');
  const tau = 2 * Math.PI;
  ctx.translate(860, 550);
  ctx.globalCompositeOperation = 'lighter';
  // Sweep a sequence of elliptical paper edges around a dark central opening.
  for (let n = 0; n < 500; n++) {
    const t = (n * tau) / 500;
    const radius = 620 + 75 * Math.cos(3 * t + 0.72);
    const x = Math.cos(t) * radius;
    const y = Math.sin(t) * (424 + 42 * Math.sin(3 * t));
    const r = 154 + 70 * Math.sin(3 * t + 0.95);
    const hue = 212 + 54 * Math.cos(t + 1.2) + 16 * Math.cos(2 * t);
    ctx.strokeStyle = 'hsla(' + hue + ',96%,67%,.29)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(x, y, r, 42 + 28 * (1 + Math.sin(2 * t)), t * 2 + 0.42, 0, tau);
    ctx.stroke();
  }
  painted = true;
}
function syncMotion() {
  motion = !paused && !reduced.matches;
  root.dataset.motion = motion ? 'on' : 'off';
  $('pause').disabled = reduced.matches;
  $('pause').textContent = reduced.matches
    ? 'Movimento reduzido no sistema'
    : paused
      ? 'Ativar efeitos'
      : 'Pausar efeitos';
  positionArt();
}
const graphic = document.querySelector('.graphic');
let scheduled = false;
function positionArt() {
  scheduled = false;
  const t = motion ? Math.min(1, Math.max(0, scrollY / Math.max(innerHeight, 1))) : 0;
  graphic.style.setProperty('--turn', t * 23 + 'deg');
  graphic.style.setProperty('--offset', t * 12 + '%');
  graphic.style.setProperty('--zoom', 1 + t * 0.45);
}
addEventListener(
  'scroll',
  () => {
    if (motion && !scheduled) {
      scheduled = true;
      requestAnimationFrame(positionArt);
    }
  },
  { passive: true },
);
function choose(id, reset = false) {
  if (!Object.hasOwn(guides, id)) id = 'cartaz';
  const spec = guides[id];
  active = id;
  root.dataset.style = id;
  if (id === 'luz') light();
  for (const button of controls) button.setAttribute('aria-pressed', id === button.id);
  document.title = 'Dobra · ' + spec.name + ' · Feira de publicações independentes';
  for (const key of ['name', 'intent', 'type', 'movement']) $(key).textContent = spec[key];
  $('palette').replaceChildren(
    ...spec.colors.map((color) => {
      const swatch = document.createElement('span');
      swatch.style.setProperty('--swatch', color);
      swatch.textContent = color;
      return swatch;
    }),
  );
  if (reset) {
    scrollTo({ top: 0, behavior: 'instant' });
    positionArt();
    const hero = document.querySelector('.hero');
    if (motion) hero.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
  }
}
function navigate(id) {
  choose(id, true);
  try {
    history.replaceState(null, '', '#' + id);
  } catch {}
}
controls.forEach((button) => (button.onclick = () => navigate(button.id)));
// Keep the selected edition in the address when jumping to the schedule.
document.querySelector('.action').addEventListener('click', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  $('programa').focus({ preventScroll: true });
  $('programa').scrollIntoView({ block: 'start' });
});
$('next').onclick = () => {
  const next = controls[(controls.findIndex((b) => b.id === active) + 1) % controls.length];
  navigate(next.id);
  next.focus({ preventScroll: true });
};
$('about').onclick = () => dialog.showModal();
$('close').onclick = () => dialog.close();
$('pause').onclick = () => {
  paused = !paused;
  try {
    localStorage.setItem(preferenceKey, String(paused));
  } catch {}
  syncMotion();
};
reduced.addEventListener('change', syncMotion);
syncMotion();
choose(location.hash.slice(1));
addEventListener('hashchange', () => {
  const id = location.hash.slice(1);
  if (id !== 'programa') choose(id, true);
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const el = entry.target;
        if (entry.isIntersecting && motion) el.classList.add('enter');
        else el.classList.remove('enter');
      }
    },
    { threshold: 0.12 },
  );
  for (const el of document.querySelectorAll('.intro,li')) observer.observe(el);
}
