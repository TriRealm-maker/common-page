/* =====================================================================
   menu-filter.js — filters .menu__item elements by data-category.
   Chips use aria-pressed so the state is exposed to assistive tech.
   ===================================================================== */

export function initMenuFilter() {
  const chips = document.querySelectorAll('.chip[data-filter]');
  const items = document.querySelectorAll('.menu__item[data-category]');
  const empty = document.querySelector('.menu__empty');

  if (!chips.length || !items.length) return;

  const apply = (filter) => {
    let visible = 0;

    items.forEach((item) => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.hidden = !match;
      if (match) visible += 1;
    });

    if (empty) empty.hidden = visible > 0;
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((other) => other.setAttribute('aria-pressed', 'false'));
      chip.setAttribute('aria-pressed', 'true');
      apply(chip.dataset.filter);
    });
  });
}
