// If name.jpg is missing, try the same name with another ending.
// If none exists, hide that photo. Slots still waiting for a photo show as a dashed box
// when you open the page on your own computer, or online with ?photos after the address.
const endings = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG', 'WEBP'];
const withEnding = (src, n) => src.replace(/\.\w+$/, '.' + endings[n]);
const showSlots = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname)
  || new URLSearchParams(location.search).has('photos');

function emptyBox(img) {
  const box = document.createElement('div');
  const name = document.createElement('b');
  box.className = 'slot';
  box.style.aspectRatio = img.style.aspectRatio;
  box.style.height = img.style.height;
  name.textContent = img.dataset.src.split('/').pop();
  box.append(name, img.alt);
  img.replaceWith(box);
}

document.addEventListener('error', (event) => {
  const img = event.target;
  if (img.tagName !== 'IMG') return;
  const next = Number(img.dataset.ending || 0) + 1;
  img.dataset.ending = next;
  if (next < endings.length) img.src = withEnding(img.getAttribute('src'), next);
  else if (img.dataset.src && showSlots) emptyBox(img);
  else (img.closest('[data-photo]') || img).hidden = true;
}, true);

async function fillSlot(slot) {
  const img = slot.querySelector('img');
  if (showSlots) {
    img.loading = 'eager';
    img.src = img.dataset.src;
    slot.hidden = false;
    return;
  }
  for (let n = 0; n < endings.length; n++) {
    const src = withEnding(img.dataset.src, n);
    const found = await fetch(src, { method: 'HEAD' }).then((r) => r.ok, () => false);
    if (found) { img.src = src; slot.hidden = false; return; }
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  const slots = [...document.querySelectorAll('[data-slot]')];
  if (!slots.length) return;
  let moved = false;
  document.documentElement.style.scrollBehavior = 'auto';
  ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach((t) => addEventListener(t, () => { moved = true; }, { once: true, passive: true }));
  await Promise.all(slots.map(fillSlot));
  if (document.readyState !== 'complete') await new Promise((done) => addEventListener('load', done, { once: true }));
  await document.fonts.ready;
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target && !moved) target.scrollIntoView();
  document.documentElement.style.scrollBehavior = '';
});
