/* =====================================================================
   main.js — the only file that wires features together.
   Add a new feature by importing its module and calling its init().
   ===================================================================== */

import { initNav } from './nav.js';
import { initMenuFilter } from './menu-filter.js';
import { initOrderForm } from './contact-form.js';

initNav();
initMenuFilter();
initOrderForm();

/* NEW FEATURE:
   import { initGallery } from './gallery.js';
   initGallery();
*/
