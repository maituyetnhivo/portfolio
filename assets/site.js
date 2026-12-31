// Links and texts from config.js: anything left empty stays hidden.
document.querySelectorAll('[data-link]').forEach((a) => {
  const url = SITE[a.dataset.link];
  if (!url) return;
  a.href = url;
  a.hidden = false;
  if (/^https?:/.test(url)) { a.target = '_blank'; a.rel = 'noopener'; }
});
document.querySelectorAll('[data-profiles]').forEach((box) => { box.hidden = !box.querySelector('a:not([hidden])'); });
document.querySelectorAll('[data-text]').forEach((p) => { p.textContent = SITE[p.dataset.text] || ''; p.hidden = !p.textContent; });
document.querySelectorAll('[data-needs]').forEach((h) => { h.hidden = !SITE[h.dataset.needs]; });

// Project filter on the home page.
const buttons = document.querySelectorAll('[data-filter]');
buttons.forEach((button) => button.addEventListener('click', () => {
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  document.querySelectorAll('[data-group]').forEach((card) => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.group !== button.dataset.filter;
  });
}));
