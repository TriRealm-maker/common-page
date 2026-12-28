/* =====================================================================
   nav.js — mobile menu toggle (aria-expanded, Escape, link close).
   ===================================================================== */

export function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#site-nav');

  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.toggleAttribute('data-open', open);
  };

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Close after choosing a section
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  // Close on Escape, returning focus to the toggle
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Reset when resizing back to desktop
  const desktop = window.matchMedia('(min-width: 48em)');
  desktop.addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}
