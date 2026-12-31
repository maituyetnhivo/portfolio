// If name.jpg is missing, try the same name with another ending. If none exists, hide that photo.
const endings = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG', 'WEBP'];
document.addEventListener('error', (event) => {
  const img = event.target;
  if (img.tagName !== 'IMG') return;
  const next = Number(img.dataset.ending || 0) + 1;
  img.dataset.ending = next;
  if (next < endings.length) img.src = img.getAttribute('src').replace(/\.\w+$/, '.' + endings[next]);
  else (img.closest('[data-photo]') || img).hidden = true;
}, true);
