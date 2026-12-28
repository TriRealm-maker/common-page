/* =====================================================================
   gallery.js — opens the selected photo in a <dialog> lightbox with
   previous/next controls and arrow-key support.
   ===================================================================== */

export function initGallery() {
  const items = Array.from(document.querySelectorAll('.gallery__item'));
  const dialog = document.querySelector('#lightbox');

  if (!items.length || !dialog) return;

  const visual = dialog.querySelector('.lightbox__visual');
  const caption = dialog.querySelector('.lightbox__caption');
  const btnPrev = dialog.querySelector('[data-lightbox="prev"]');
  const btnNext = dialog.querySelector('[data-lightbox="next"]');
  const btnClose = dialog.querySelector('[data-lightbox="close"]');

  let index = 0;

  const render = () => {
    const item = items[index];
    visual.className = `lightbox__visual gallery__thumb--${item.dataset.visual}`;
    caption.textContent = item.dataset.caption;
  };

  const open = (i) => {
    index = (i + items.length) % items.length;
    render();
    dialog.showModal();
  };

  const step = (delta) => {
    index = (index + delta + items.length) % items.length;
    render();
  };

  items.forEach((item, i) => item.addEventListener('click', () => open(i)));

  btnPrev?.addEventListener('click', () => step(-1));
  btnNext?.addEventListener('click', () => step(1));
  btnClose?.addEventListener('click', () => dialog.close());

  // Arrow keys while the lightbox is open
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  });

  // Click on the backdrop (outside the panel) closes it
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
