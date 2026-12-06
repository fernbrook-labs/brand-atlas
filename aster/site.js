const cases = [
  {
    sector: '製造', image: 'factory', alt: '精密部品を検査する技術者',
    title: ['AI外観検査で', '不良の見逃しを削減'], value: '−42', metric: '見逃し件数の変化',
    label: 'VISION　 v3.6.1\nRES　　 4096×3072\nMODEL　 defect-detector\nCONF　　0.98',
    story: '金属部品の細かな傷を画像認識で検出し、確認すべき箇所を検査画面に表示。担当者が合否を判断し、その結果を次の学習に生かします。'
  },
  {
    sector: '金融', image: 'finance', alt: '規程を照合する金融機関の担当者',
    title: ['生成AIで規程を検索し、', '確認時間を短縮'], value: '−35', metric: '確認時間の変化',
    label: 'KNOWLEDGE　 /　 FINANCE\nDOCUMENT SEARCH',
    story: '行内の規程と手続きマニュアルを横断して検索。生成AIが回答案に原文の該当箇所と改訂日を添えます。根拠が見つからない場合は専門部署へ引き継ぎます。'
  },
  {
    sector: '小売', image: 'retail', alt: '売り場で発注計画を確認する店員',
    title: ['需要予測を活用し、', '食品廃棄を削減'], value: '−18', metric: '食品廃棄量の変化',
    label: 'FORECAST　 /　 RETAIL\nDEMAND PLANNING',
    story: '販売履歴と天気から店舗ごとの発注量を提案。地域の行事や売り場の変化を知る担当者が数量を調整し、理由を記録できるようにしました。'
  }
];
const find = selector => document.querySelector(selector);
const choices = document.querySelectorAll('.choices button');
let active = 0;
function selectCase(index) {
  active = (index + cases.length) % cases.length;
  const item = cases[active];
  choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === active)));
  find('.photo').src = item.image + '.webp';
  find('.photo').alt = item.alt;
  find('.telemetry').textContent = item.label;
  find('.target').hidden = active !== 0;
  find('.outcome small').textContent = '導入事例｜' + item.sector;
  find('.outcome h3').replaceChildren(item.title[0], document.createElement('br'), item.title[1]);
  const percent = document.createElement('small');
  percent.textContent = '%';
  find('.metric strong').replaceChildren(item.value, percent);
  find('.metric span').textContent = item.metric;
  find('#detail-title').textContent = item.title.join('');
  find('.story').textContent = item.story;
  find('.result').textContent = item.metric + '　' + item.value + '%';
}
choices.forEach((button, i) => button.addEventListener('click', () => selectCase(i)));
find('.prev').addEventListener('click', () => selectCase(active - 1));
find('.next').addEventListener('click', () => selectCase(active + 1));
selectCase(0);

const menu = find('.menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  find('nav').classList.toggle('open', open);
  menu.querySelector('img').src = open ? 'x-lg.svg' : 'list.svg';
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!event.target.closest('header') || event.target.closest('nav')) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.querySelectorAll('[data-open]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.closest('nav') && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
    const dialog = document.getElementById(button.dataset.open);
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
});
const brief = find('#brief');
brief.addEventListener('input', () => {
  find('#draft').hidden = true;
  brief.querySelector('[role=status]').textContent = '';
});
brief.addEventListener('submit', event => {
  event.preventDefault();
  const subject = brief.elements.topic.value + 'のご相談';
  const body = brief.elements.body.value.trim();
  if (!body) {
    brief.querySelector('[role=status]').textContent = '相談内容を入力してください。';
    brief.elements.body.focus();
    return;
  }
  find('#draft').href = 'mailto:hello@aster-logic.example?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  find('#draft').hidden = false;
  brief.querySelector('[role=status]').textContent = '件名「' + subject + '」で下書きを準備しました。';
});
