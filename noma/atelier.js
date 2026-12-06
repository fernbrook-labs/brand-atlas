const menu = document.querySelector('.menu');
const header = document.querySelector('header');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('img').src = open ? 'assets/x-lg.svg' : 'assets/list.svg';
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('#nav a')) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const scene = document.querySelector('.scene');
const counter = document.querySelector('.counter');
const marks = document.querySelectorAll('.marks i');
const works = [
  { image: 'hero', name: '中庭の家', alt: scene.alt },
  { image: 'shop', name: '器の店', alt: '窓からの光が差し込む器の店。石のカウンターを真鍮の照明が照らす' },
  { image: 'inn', name: '湖畔の宿', alt: '朝もやの湖に向かって大きく開いた宿の客室' }
];
let current = 0;
function showWork(step) {
  current = (current + step + works.length) % works.length;
  const work = works[current];
  scene.src = 'assets/' + work.image + '.webp';
  scene.alt = work.alt;
  counter.firstChild.textContent = '0' + (current + 1) + ' / 03';
  counter.querySelector('.sr').textContent = ' ' + work.name;
  marks.forEach((mark, index) => mark.classList.toggle('active', current === index));
}
document.querySelector('.prev').addEventListener('click', () => showWork(-1));
document.querySelector('.next').addEventListener('click', () => showWork(1));

const dialog = document.querySelector('dialog');
const detail = dialog.querySelector('.detail');
const templates = { studio: 'office', contact: 'consult' };
document.querySelectorAll('[data-info]').forEach(button => {
  button.addEventListener('click', () => {
    const topic = button.dataset.info;
    const template = document.getElementById(templates[topic] || topic);
    if (menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
    detail.textContent = '';
    detail.appendChild(template.content.cloneNode(true));
    detail.querySelector('h2').id = 'detail-title';
    if (!['privacy', 'terms', 'contact'].includes(topic)) {
      const link = document.createElement('a');
      link.href = '#contact';
      link.className = 'outline';
      link.textContent = '設計のご相談へ';
      link.addEventListener('click', () => dialog.close());
      detail.appendChild(link);
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
