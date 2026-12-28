# Golden Crumb Bakery — static site

A simple, responsive one-page website for a local bakery. Plain HTML, CSS and
JavaScript — **no frameworks, no build step, no dependencies.**

- Clean modern design, lots of white space, one accent colour (warm amber `#C2703D`)
- Semantic HTML with alt text, form labels, focus styles and AA contrast
- Responsive from 320px up (mobile nav, fluid grids, `clamp()` type)
- One CSS file and (where needed) one JS file per section, so feature branches
  touch different files and merge cleanly

---

## Folder structure

```
.
├── index.html              # Single page: all sections, with markers showing
│                           # where new sections go
├── css/
│   ├── tokens.css          # ALL colours, fonts, spacing, radii, motion (edit here first)
│   ├── base.css            # Reset, typography, buttons, skip link, layout helpers
│   ├── header.css          # Site header + responsive nav
│   ├── hero.css            # Opening banner
│   ├── about.css           # About / story section
│   ├── menu.css            # Filterable "our bakes" grid
│   ├── contact.css         # Hours, address, order form
│   └── footer.css          # Footer
├── js/
│   ├── main.js             # ONLY imports modules and calls their init()
│   ├── nav.js              # Mobile menu toggle
│   ├── menu-filter.js      # Category filter chips
│   └── contact-form.js     # Order form validation
├── assets/                 # Put images here (create when needed)
├── .gitignore
└── README.md
```

**Rules of thumb**

- `tokens.css` is the single source of truth for design values. Never hard-code a
  colour or pixel value elsewhere — use `var(--…)`.
- `main.js` must stay tiny: import + `init()`. All logic lives in the feature's own file.
- Each section owns `css/<section>.css` and, if it needs behaviour, `js/<section>.js`.

---

## Run it locally

There is no build step. Because the JS uses ES modules, open the page through a
local web server (double-clicking `index.html` will block module imports in Chrome).

**Option 1 — VS Code:** install the *Live Server* extension → right-click
`index.html` → *Open with Live Server*.

**Option 2 — Python (preinstalled on most systems):**

```bash
cd common-page
python -m http.server 8000
# then open http://localhost:8000
```

**Option 3 — Node:**

```bash
npx serve .
```

---

## Add a feature (the workflow)

Example: adding a testimonial section.

1. **Branch**
   ```bash
   git checkout -b feature/testimonials
   ```
2. **Add the markup** in `index.html` — use the
   `<!-- NEW SECTION SLOT -->` comment near the end of `<main>`:
   ```html
   <section class="testimonials" id="testimonials" aria-labelledby="testimonials-title">
     <div class="container">
       <h2 id="testimonials-title">What customers say</h2>
       <!-- content -->
     </div>
   </section>
   ```
3. **Create `css/testimonials.css`** and link it after the other section files
   in `<head>`:
   ```html
   <link rel="stylesheet" href="css/testimonials.css">
   ```
4. **Only if it needs behaviour:** create `js/testimonials.js` exporting
   `initTestimonials()`, then wire it in `js/main.js`:
   ```js
   import { initTestimonials } from './testimonials.js';
   initTestimonials();
   ```
5. **Style with tokens only** — `var(--space-5)`, `var(--color-accent)`, etc.
6. **Commit**
   ```bash
   git add .
   git commit -m "Add testimonials section"
   ```

Because every section lives in its own files, two people can add two sections on
two branches and merge without conflicts.

---

## Git: repo, first commit, feature branch, merge

```bash
# 1. Create the repository and make the first commit
git init
git add .
git commit -m "Initial commit: bakery one-page site"

# 2. (Optional) publish it
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main

# 3. Start a feature on its own branch
git checkout -b feature/opening-hours
# ...edit css/contact.css, index.html, etc...
git add .
git commit -m "Add extended Sunday opening hours"

# 4. Merge it back into main
git checkout main
git merge feature/opening-hours
git push origin main

# 5. Tidy up
git branch -d feature/opening-hours
```

If a merge conflict occurs, resolve it in the file, then:

```bash
git add <resolved-file>
git commit -m "Resolve merge conflict"
```
