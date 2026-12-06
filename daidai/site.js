const menu = document.querySelector('.menu');
const dialog = document.querySelector('dialog');
const article = dialog.querySelector('article');


function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('img').src = open ? 'x-lg.svg' : 'list.svg';
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.menu')) {
    if (menu.getAttribute('aria-expanded') === 'true' && event.target.closest('[data-panel]')) menu.focus();
    setMenu(false);
  }
  const link = event.target.closest('a');
  if (!link) return;
  if (!link.dataset.panel) {
    if (dialog.open) dialog.close();
    return;
  }
  event.preventDefault();
  const panel = link.dataset.panel;
  const product = dialog.open && panel === 'inquiry' ? article.querySelector('h2').textContent : '';
  article.replaceChildren(document.getElementById(panel).content.cloneNode(true));
  article.querySelector('h2').id = 'panel-title';
  if (panel === 'inquiry' && product) article.querySelector('textarea').value = product + 'について、';
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('.close button').focus();
  dialog.scrollTop = 0;
});
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
});
dialog.addEventListener('submit', event => {
  if (!event.target.matches('.inquiry')) return;
  event.preventDefault();
  const fields = event.target.elements;
  const subject = encodeURIComponent(fields.subject.value);
  const body = encodeURIComponent(fields.body.value);
  const status = event.target.querySelector('[role=status]');
  if (!fields.body.value.trim()) {
    status.textContent = 'ご相談内容を入力してください。';
    fields.body.focus();
    return;
  }
  const draft = event.target.querySelector('.draft');
  draft.href = 'mailto:hello@daidai.example?subject=' + subject + '&body=' + body;
  draft.hidden = false;
  status.textContent = '相談文を準備しました。宛先はデモ用です。';
});
dialog.addEventListener('input', event => {
  const form = event.target.closest('.inquiry');
  if (!form) return;
  form.querySelector('.draft').hidden = true;
  form.querySelector('[role=status]').textContent = '宛先は hello@daidai.example です。';
});
