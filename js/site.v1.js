const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#mainnav');
const compact = window.matchMedia('(max-width:720px)');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.hidden = compact.matches && !open;
}
toggle.hidden = false;
setMenu(false);
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
compact.addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !nav.hidden) {
    setMenu(false);
    toggle.focus();
  }
});

const search = document.querySelector('#search');
if (search) {
  search.closest('label').hidden = false;
  document.querySelector('.tool-row').hidden = false;
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.guide-card')];
  const normalize = value => value.toLowerCase().replace(/[-‐‑–]/g, '');
  let category = 'All';
  function update() {
    const words = normalize(search.value.trim()).split(/\s+/);
    let count = 0;
    for (const card of cards) {
      const terms = normalize(card.textContent + ' ' + card.dataset.terms);
      card.hidden = !(category === 'All' || card.dataset.group === category) || !words.every(word => terms.includes(word));
      if (!card.hidden) count++;
    }
    document.querySelector('#result-count').textContent = count + (count === 1 ? ' guide' : ' guides');
    document.querySelector('#empty').hidden = count > 0;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }
  for (const button of buttons) button.addEventListener('click', () => {
    category = button.dataset.filter;
    update();
  });
  search.addEventListener('input', update);
  document.querySelector('#reset').addEventListener('click', () => {
    search.value = '';
    category = 'All';
    update();
    search.focus();
  });
}
