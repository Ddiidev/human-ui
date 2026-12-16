const form = document.querySelector('form');
const dialog = document.querySelector('dialog');
const get = (id) => document.getElementById(id);
let qty = 1;
function refresh() {
  const size = form.elements.size.value;
  if (document.documentElement.dataset.motion === 'on') {
    get('price').animate([{ scale: '1.1' }, { scale: '1' }], { duration: 240 });
  }
  get('qty').value = qty;
  get('minus').disabled = qty === 1;
  get('plus').disabled = qty === 9;
  get('price').textContent = 'R$ ' + Number(size) * qty;
  document.querySelector('figure img').style.transform =
    'scale(' + { 42: 0.82, 58: 0.93, 72: 1 }[size] + ') rotate(' + { 42: -7, 58: 0, 72: 7 }[size] + 'deg)';
}
get('minus').onclick = () => {
  qty--;
  refresh();
};
get('plus').onclick = () => {
  qty++;
  refresh();
};
form.onchange = refresh;
function reset() {
  qty = 1;
  form.reset();
  refresh();
}
form.onsubmit = (e) => {
  e.preventDefault();
  const size = form.querySelector('input:checked+span').firstChild.textContent.trim();
  get('summary').textContent = qty + ' × Mel & Pepperoni · ' + size + ' · ' + get('price').textContent;
  get('actions').hidden = false;
  get('done').hidden = true;
  get('review-title').textContent = 'Seu pedido';
  dialog.showModal();
};
get('edit').onclick = get('done').onclick = () => dialog.close();
get('confirm').onclick = () => {
  const update = () => {
    get('review-title').textContent = 'Pedido simulado!';
    get('actions').hidden = true;
    get('done').hidden = false;
    get('done').focus();
    reset();
  };
  if (document.startViewTransition && document.documentElement.dataset.motion === 'on')
    document.startViewTransition(update);
  else update();
};
refresh();
