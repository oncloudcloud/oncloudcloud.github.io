# Lessons Learned: Building *Zhouyi · Six-Four Hexagrams* (周易・六十四卦)

## 1. Visual Assets & Blending
* **Critique and discard weak artwork early:** Rejecting a heavy vertical stroke asset that felt visually awkward saved time before wiring it into the layout.
* **Match image backgrounds to the page surface:** An enso graphic had a more saturated paper background than `#f4ecdd`, causing a visible box edge even with `mix-blend-mode: multiply`. Tuning transparency/background values and compressing PNGs into WebP kept the aesthetic clean and page weight low.
* **Clean up intermediate artifacts:** Remove superseded files (such as a stale `assets/hexagrams.json`) once data scripts generate the final runtime files.

## 2. Data Pipeline & Localization
* **Verify output encoding and script conversion immediately:** Raw source data (`hex.json`) was still in Simplified Chinese despite planning for Traditional Chinese. Running an explicit conversion pass and automated checks on trigram characters and text fields caught the issue early.
* **Keep typography and UI chrome lean:** Pairing `Noto Serif TC` with `Cormorant Garamond` numerals and styling small labels as tracked serif rather than loading an extra sans-serif family preserved the editorial tone with fewer font requests.

## 3. Markup, CSS & Interactive States
* **Keep class names and JS-generated markup in sync:** Mismatches like using `.skip` instead of `.sr-only` or misaligned diagram markup (`<span class="ml">` vs. expected selectors) are easy to introduce when writing HTML, CSS, and JS in sequence—audit selectors against generated DOM elements.
* **Fix structural rendering bugs, not just surface styling:** Solid hexagram lines initially had a 10px center gap that made them look broken; fixing the line structure itself resolved both solid-line rendering and label alignment across the hero, cards, and drawer.
* **Test interactive modes and responsive breakpoints explicitly:** Switching between list and 8×8 matrix views required fixing click behavior, and mobile viewports needed dedicated adjustments for the codex header, stacked drawer figures, and card layouts.

## 4. Verification & Deployment
* **Use automated browser screenshots across desktop and mobile:** Running Playwright scripts (`qa.mjs`, `sec.mjs`, `measure.mjs`) to inspect sections, hover/active states, the slide-over drawer, and element alignment caught layout regressions before and after deployment.
* **Avoid fragile browser history assumptions in embedded contexts:** Skipping `history` manipulation in favor of keyboard navigation (`Escape` and arrow keys) and clean drawer focus handling avoided sandboxed iframe restrictions.
