Prerequisite:  Perplexity Computer
0. 易经六十四卦详解-周易64卦图文详解完整版-周易卦象图详细解析易安居吉祥网 -> Prompt: scrape zhouyi yijing64 pattern and translate to traditional chinese
1. Data *2 周易六十四卦資料表（CSV）+ 周易六十四卦 -> Prompt: Based on two materials, build me a webpage about zhaoyi
2. Interpreting "zhaoyi" as 周易 — I'll build a webpage from the two files just prepared. Loading the site-building guidance first.
-> Reply: Interpreting "zhaoyi" as 周易 — I'll build a webpage from the two files just prepared. Loading the site-building guidance first.
-> Agent loaded a skill, thought, ran commands
"""
Loading skill website-building
This is an informational site. Need to read informational.md, shared...
Explored files
Now read tokens and typography (mandatory), plus...
Read 01-design-tokens.md
Ran sed -n 1,120p shared/02-typography.md; echo ====; sed -n 1,80p shared
Now design plan.
Read 08-standards.md
Let me check available tools for image generation, and whether js_repl exists
generate_image exists. I'll consider generating one or two images. Let me...
Explored files
Read 01-design-tokens.md
Good. Now generate images. Check generate_image signature quickly.
Generating image
Reading zhouyi-hero-ink.png
Nice ink sweep. Good for hero background (blend multiply, low opacity) and..
Generating image
Reading zhouyi-intro-stroke.png
The vertical stroke is a bit heavy/blobby at top and reads like a phallus-ish...
Generating image
Reading zhouyi-enso.png
Beautiful enso. Use it in the intro section (half-opacity, behind text or beside). Plan assets: hero: horizontal ink sweep as background at top (multiply, opacity ~0.5), faded. intro: enso image right column? Since layout is asymmetric, put enso as background circle behind the pull quote. Maybe use enso as the section's visual on the right, 480px. skip vertical stroke. Clean up: convert to WebP with compression to keep weight low. Use cwebp or PIL. 2.7MB PNGs → webp ~200KB. Now build content. Sections: Header/nav (sticky, minimal): 周易 · 六十四卦 | 導言 八卦 六十四卦 體例 | lang toggle? no. Hero: vertical 周易 on left? Let me design: Full-viewport with paper bg. Left aligned block: small label "Zhouyi · The Book of Changes"; huge "周易" (vertical writing mode, two chars stacked, ~clamp 8-12rem) with a seal stamp; subtitle "六十四卦・卦辭・象辭・爻辭"; a line "據《易安居》……" ; scroll cue. Right: a live 乾卦 line diagram with six lines animating in, plus 卦符 ䷀ and "乾為天" labels. Actually showing rotating hexagrams? Keep static 乾 with subtle draw-in. 導言 (about): two columns — left text (3 paragraphs) with a pull quote; right enso image. 八卦 section: 8 items in a row (grid 4×2 on mobile). Each: trigger symbol ☰, name, binary, 象. Hover/click filters the 64 grid by that trigram? Nice interaction: clicking a trigram filters hexagrams containing it. Good functional. 六十四卦: toolbar with search input, view toggle (卦序 / 上下卦), and count. Grid list: 64 cards (compact rows) — each: number, glyph, name, 卦象, tiny six-line diagram. Click → drawer. 體例 section: explains 六爻 structure, 二進位, Unicode, with a diagram of 爻位 (初→上) and a sample. Footer: sources with URLs, note about 繁體 conversion. Drawer: right side panel 480px, full height, scrollable, with close button, 卦名 big, glyph, 6-line diagram with labels, 卦辭, 象曰, 白話, list of 判斷, 六爻 table, and prev/next navigation. Also deep-link via hash (#gua-1)? Simpler: no hash, but support keyboard arrows. Maybe support hash for shareability: on load read location.hash. That's fine (no history API needed if we just use hash set? setting location.hash adds history entries — acceptable? Guard: use history.replaceState? In sandboxed iframe, history API may be restricted. Avoid; skip hash.) Focus management: drawer focus trap basic, Escape close. Data: build data.js from hex.json with fields: n, name, gua, up, low, sym, bu, dec, guaci, xiang, plain, daxiang, yunshi, shiye, jingshang, qiuming, hunlian, juece, fu, shao, yao[]. Length ~200KB. Search: match name, gua, guaci, keyword (卦義). Add pinyin? Not available. Skip. Let me now write files. First create project dir and data. For the hexagram diagram component: six rows, each with line (solid or broken) + label (初九...). Render with divs. Matrix view: 8×8 with row/col headers ☰ 乾天 etc. Styling details: Colors: --paper #f4ecdd; --paper-deep #e9dfc9; --ink #171412; --ink-soft #4a4238; --muted #7a6f60; --seal #a5341f; --rule rgba(23,20,18,.14). Borders hairlines 1px. Type: 'Noto Serif TC' 300/400/500/700 for everything Chinese; Latin numerals 'Cormorant Garamond' italic maybe. Load via Google Fonts with display=swap. Noto Serif TC full weights are heavy but Google serves unicode-range subsets; only needed glyphs load. Good. UI labels: 'Noto Sans TC'? Extra font request. Instead use serif at 12px with letter-spacing .18em — elegant, fewer fonts. Do that. Numbers: use 'Cormorant Garamond' 300 for big numerals. Motion: subtle reveal (opacity/translateY) via IntersectionObserver; hero lines draw with clip-path animation; drawer slide. Accessibility: skip link, aria, focus states, reduced motion. Now, the "two materials" — the MD and CSV. I'll cite both in footer (as files? no links). Cite the source URL 易安居 and note the dataset. Also mention Unicode block source. Fine. Let me write the build script for data.js, then HTML/CSS/JS. Page title: 周易・六十四卦 — 卦辭・象辭・爻辭對照. I'll write CSS carefully; ~700 lines. Let's go. First data.
"""
-> Reply: Assets look right. Now I'll assemble the site — data first, then the page.
-> Agent ran commands, thought, wrote files
"""
» Ran cd && mkdir -p zhouyi-site/assets && python3-<<'EOF' ...
Hmm enso.webp 1100x733-the source was 1:1 but appears 1300x867?...
>Ran cd && python3 - <<<'EOF' ...
Writing to zhouyi-site/base.css
Now style.css. Long. Let me think through layout specifics.
Writing to zhouyi-site/style.css
Now index.html. Content in Traditional Chinese. Hero, intro, trigrams, index...
Writing to zhouyi-site/index.html
Note: I used `.skip' class for the search label - that's wrong (it's...
> Writing to zhouyi-site/app.js
* Compacted context
О
Now fix the label class`.skip` used for search label and add ".sr-only". Let...
>Ran Is -la && grep -n "sr-only\\.skip" base.css style.css | head -30 && grep -n "hex-label" style..
No `.sr-only". Let me look at style.css sections to verify class names and...
Ran grep -n "^\.\\^@media\^ \." style.css | head -200
CSS expects`.mini > .ml>i- my miniMarkup uses <span class="ml">". Good.
Reading zhouyi-site/base.css
» Ran cat >> base.css <<'EOF' ...
Now check the data file for `.dec' field, 'fu` array etc. Verify quickly. Then...
Ran node -e "...
The data is still SIMPLIFIED! name "X", kw "E", - simplified. The...
Ran Is -la && python3 -c "...
hex.json is simplified raw. gen.py presumably did the conversion to produce...
Reading yj/gen.py
Good- I can regenerate hexagrams.js with the same 'tr() function. Write a...
Writing to yj/mkjs.py
Ran python3 mkjs.py >
Now verify trigram chars and no leftover simplified. Check a few common...
Ran python3-<<'EOF'...
Remaining issues:
Ran node -e "...
Data good. Now QA with Playwright. Check availability.
Ran python3 -c "import playwright; print('pw ok")" 2>&1; Is /home/user/.cache/ms-playwright 2...
Ran cd && (node -e "console.log(require.resolve('playwright'))" 2>&1 | tail -1); npm Is -g --depth...
Playwright available via node. Write a QA script: serve with python...
Ran (nohup python3-m http.server 4317 >/tmp/srv.log 2>&1 &); sleep 1; curl -s -o /dev/null -w...
Server killed after command. Need to run server in foreground of a persistent...
Ran mkdir -p qa && cat > qa/qa.mjs <<'EOF' ...
Ran mkdir -p qa && cd qa && node qa.mjs
The heredoc wrote to the file... but mkdir failed earlier? The first command...
Writing to qa/qa.mjs
Ran node qa.mjs
No console errors, no overflow. Now inspect screenshots visually.
Reading qa/d-top.png
Issues in hero:
Ran fc-list :charset=4dc0 family | head; echo ---; fc-match -s "Noto Serif TC" | head -3; echo --...
Some fonts here cover U+4DCO (FreeSerif, DejaVu?) but the rendered glyph was a...
Reading qa/d-index.png
Cards look good. Glyphs render as actual hexagram symbols ( etc.) - they read...
Reading qa/d-drawer.png
Drawer looks good. Issues:
Read style.css
`.hero-title` is display:flex with align-items:flex-end, containing eyebrow,...
Ran sed -n 540,700p style.css; echo ======; sed -n 780,830p style.css
Blur 2px is fine actually - the screenshot's blurriness is from...
Reading qa/d-matrix.png
The matrix click didn't switch - still showing list with F# button pressed....
Ran python3-<<<'PY'...
grep -c returns 0 counts → exit 1. Fine, both zero. >
Ran node qa.mjs
Reading qa/d-matrix.png
Matrix works. Issues:
Reading qa/d-top.png
Hero now: eyebrow top-left, stacked, seal. Issues:
Ran cat > qa/sec.mjs <<'EOF' ...
Reading qa/d-intro.png
Problems:
Read style.css
mix-blend-mode: multiply is already set - yet the image shows a lighter...
Ran python3-<<'PY'...
The enso image paper is (220,190,148) - much more saturated/darker than...
Ran cd && python3 - <<'PY' ...
Median 216 = paper. So alpha = (206 - v)/ (206-24) clipped. Paper 216 →...
Ran cd && python3 - <<'PY'...
192KB-a bit heavy. Reduce to 900px wide and quality 82.
Ran cd && python3- <<'PY'...
There's a stale hexagrams.json (177KB) - remove it. Also update HTML img src...
Ran rm -f assets/hexagrams.json && python3 - <<<'PY' ...
Ran node sec.mjs && node qa.mjs 2>&1 | tail -12
Much better. The enso is now transparent-ish but I can still see a faint...
Ran cd && python3- <<'PY'...
Ran node sec.mjs >/dev/null && echo ok
Reading qa/d-trigrams.png
Trigram grid: clean. Issues:
Reading qa/d-codex.png
Codex issues:
Reading qa/d-foot.png
Footer: dark block. Issues:
Read style.css
Searched for ".foot-seal in style.css
Colors are set to paper-toned but screenshot shows faint square with no ...
Ran python3 -c "....
Reading qa/crop-seal.png
The seal renders correctly - just small at full-page view. Fine.
Reading qa/m-top.png
Mobile hero issues:
Reading qa/m-index.png
Mobile index: cards stack 1-col, mini on right. Good. But:
Reading qa/m-drawer.png
Mobile drawer full-width. Issues:
Ran sed -n 846,900p style.css; echo ===; sed -n 1108,1150p style.css
The two-column .d-figure` at mobile squeezes. Change at ≤620: `.d-figure {...
Ran python3-<<'PY'...
Ran node sec.mjs >/dev/null && node qa.mjs 2>&1 | tail -8
Reading qa/m-drawer.png
Better. Now the figure stacks; hexagram glyph above F. Slight awkwardness:...
Ran 2 searches
Ran python3 -c ".....
Source uses (0x66f0) correctly. Rendering just looks narrow. Fine.
Reading qa/d-index.png
Cards now: number, name+kw+trigram, mini at right. Clean. But the mini diagram...
Ran python3- <<'PY' ...
Reading qa/d-hover.png
Hover invert works nicely; mini lines invert to paper.
Reading qa/m-codex.png
Mobile codex: the section head has crammed to the right of the title on...
Read style.css
4.5rem = 72px, but the gap in the render looked bigger (key at 68-140, value...
Reading qa/m-foot.png
Mobile footer good; the seal visible. dt/dd stacked with dt labels muted
Reading qa/d-codex.png
Codex now clean. Minor: the spec panel's left column and the right panel top...
Ran git init -q 2>/dev/null; printf 'node_modules\n.DS_Store\n' > .gitignore && git add -A && git ...
Now deploy the site.
Searched for in index.html
Deploying a website
The validator is right: the 10px center gap makes solid lines look broken. In...
Ran python3-<<'PY' ...
Ran node qa.mjs 2>&1 | tail -8
Reading qa/d-top.png
Now the six solid lines are unbroken, and labels align to each row (top
Ran cat > qa/measure.mjs <<'EOF'...
Rows are perfectly aligned (row gap 18, line 3px below row top due to...
Reading qa/d-drawer.png
Drawer figure now shows solid lines with labels aligned. The glyph at...
Ran git add -A && git -c user.name="Perplexity" -c user.email="computer@perplexity.ai" comm...
Deploying a website
Deployed successfully. The validation screenshot shows labels are very small...
Reading qa/m-top.png
Mobile hero is clean: solid lines, aligned labels, caption. The characters...
"""
-> Result:
The site is built and the attached preview is live.

**What's on the page** (all in Traditional Chinese, `lang="zh-Hant"`):

- **Hero** — stacked 周易 with a vermilion 易 seal, an ink-sweep wash, and a six-line 乾 diagram with 初九 to 上九 labels.
- **導言** — what the book is, how to read the lines bottom-up, plus the 天行健 pull quote and an enso figure.
- **八卦** — the eight trigrams as clickable filters (乾111天 … 坤000地).
- **六十四卦** — 64 cards in King Wen order with a search box (filters across 卦名, 卦象, 卦義, 卦辭 and trigram pair), a 卦序/上下卦 view switch, and a random pick. Every card opens a side panel with 卦辭, 象曰, 白話, the seven 大象/運勢/事業/經商/求名/婚戀/決策 entries, the six 爻辭 with 象曰, and the 邵雍/傅佩榮 commentary, with prev/next and Escape to close.
- **體例與編碼** — line positions, 九/六 naming, binary encoding (乾 111111 = 63, 坤 000000 = 0), and Unicode U+4DC0–U+4DFF.
- **Footer** — sources with links to [易安居吉祥網](https://www.zhouyi.cc/zhouyi/yijing64/) and the [Unicode chart](https://www.unicode.org/charts/PDF/U4DC0.pdf), plus the OpenCC s2tw note. [zhouyi](https://www.zhouyi.cc/zhouyi/yijing64/)

Two fixes went in after visual review: solid yang lines were rendering with a gap that made 乾 look like 坤, and the enso image carried its own paper tone, so I rebuilt its alpha and the page background now shows through.

Where would you like to take it: keep iterating on the preview, publish it to a pplx.app link, deploy through the Vercel connector, or open the attached app to share it (the Share menu also has an Allow remix option)?


















Beautiful enso. Use it in the intro section (half-opacity, behind text or beside).

Plan assets:

hero: horizontal ink sweep as background at top (multiply, opacity ~0.5), faded.

intro: enso image right column? Since layout is asymmetric, put enso as background circle behind the pull quote. Maybe use enso as the section's visual on the right, 480px.

skip vertical stroke.

Clean up: convert to WebP with compression to keep weight low. Use cwebp or PIL. 2.7MB PNGs → webp ~200KB.

Now build content. Sections:

Header/nav (sticky, minimal): 周易 · 六十四卦 | 導言 八卦 六十四卦 體例 | lang toggle? no.

Hero:

vertical 周易 on left? Let me design: Full-viewport with paper bg. Left aligned block: small label "Zhouyi · The Book of Changes"; huge "周易" (vertical writing mode, two chars stacked, ~clamp 8-12rem) with a seal stamp; subtitle "六十四卦・卦辭・象辭・爻辭"; a line "據《易安居》……" ; scroll cue.

Right: a live 乾卦 line diagram with six lines animating in, plus 卦符 ䷀ and "乾為天" labels. Actually showing rotating hexagrams? Keep static 乾 with subtle draw-in.

導言 (about): two columns — left text (3 paragraphs) with a pull quote; right enso image.

八卦 section: 8 items in a row (grid 4×2 on mobile). Each: trigger symbol ☰, name, binary, 象. Hover/click filters the 64 grid by that trigram? Nice interaction: clicking a trigram filters hexagrams containing it. Good functional.

六十四卦: toolbar with search input, view toggle (卦序 / 上下卦), and count. Grid list: 64 cards (compact rows) — each: number, glyph, name, 卦象, tiny six-line diagram. Click → drawer.

體例 section: explains 六爻 structure, 二進位, Unicode, with a diagram of 爻位 (初→上) and a sample.

Footer: sources with URLs, note about 繁體 conversion.

Drawer: right side panel 480px, full height, scrollable, with close button, 卦名 big, glyph, 6-line diagram with labels, 卦辭, 象曰, 白話, list of 判斷, 六爻 table, and prev/next navigation. Also deep-link via hash (#gua-1)? Simpler: no hash, but support keyboard arrows. Maybe support hash for shareability: on load read location.hash. That's fine (no history API needed if we just use hash set? setting location.hash adds history entries — acceptable? Guard: use history.replaceState? In sandboxed iframe, history API may be restricted. Avoid; skip hash.)

Focus management: drawer focus trap basic, Escape close.

Data: build data.js from hex.json with fields: n, name, gua, up, low, sym, bu, dec, guaci, xiang, plain, daxiang, yunshi, shiye, jingshang, qiuming, hunlian, juece, fu, shao, yao[].

Length ~200KB.

Search: match name, gua, guaci, keyword (卦義). Add pinyin? Not available. Skip.

Let me now write files. First create project dir and data.

For the hexagram diagram component: six rows, each with line (solid or broken) + label (初九...). Render with divs.

Matrix view: 8×8 with row/col headers ☰ 乾天 etc.

Styling details:

Colors: --paper #f4ecdd; --paper-deep #e9dfc9; --ink #171412; --ink-soft #4a4238; --muted #7a6f60; --seal #a5341f; --rule rgba(23,20,18,.14).

Borders hairlines 1px.

Type: 'Noto Serif TC' 300/400/500/700 for everything Chinese; Latin numerals 'Cormorant Garamond' italic maybe. Load via Google Fonts with display=swap. Noto Serif TC full weights are heavy but Google serves unicode-range subsets; only needed glyphs load. Good.

UI labels: 'Noto Sans TC'? Extra font request. Instead use serif at 12px with letter-spacing .18em — elegant, fewer fonts. Do that.

Numbers: use 'Cormorant Garamond' 300 for big numerals.

Motion: subtle reveal (opacity/translateY) via IntersectionObserver; hero lines draw with clip-path animation; drawer slide.

Accessibility: skip link, aria, focus states, reduced motion.

Now, the "two materials" — the MD and CSV. I'll cite both in footer (as files? no links). Cite the source URL 易安居 and note the dataset. Also mention Unicode block source. Fine.

Let me write the build script for data.js, then HTML/CSS/JS.

Page title: 周易・六十四卦 — 卦辭・象辭・爻辭對照.

I'll write CSS carefully; ~700 lines. Let's go.

First data.

Assets look right. Now I'll assemble the site — data first, then the page.


The site is built and the attached preview is live.

What's on the page (all in Traditional Chinese, lang="zh-Hant"):

Hero — stacked 周易 with a vermilion 易 seal, an ink-sweep wash, and a six-line 乾 diagram with 初九 to 上九 labels.

導言 — what the book is, how to read the lines bottom-up, plus the 天行健 pull quote and an enso figure.

八卦 — the eight trigrams as clickable filters (乾111天 … 坤000地).

六十四卦 — 64 cards in King Wen order with a search box (filters across 卦名, 卦象, 卦義, 卦辭 and trigram pair), a 卦序/上下卦 view switch, and a random pick. Every card opens a side panel with 卦辭, 象曰, 白話, the seven 大象/運勢/事業/經商/求名/婚戀/決策 entries, the six 爻辭 with 象曰, and the 邵雍/傅佩榮 commentary, with prev/next and Escape to close.

體例與編碼 — line positions, 九/六 naming, binary encoding (乾 111111 = 63, 坤 000000 = 0), and Unicode U+4DC0–U+4DFF.

Footer — sources with links to 
易安居吉祥網
 and the Unicode chart, plus the OpenCC s2tw note.

Two fixes went in after visual review: solid yang lines were rendering with a gap that made 乾 look like 坤, and the enso image carried its own paper tone, so I rebuilt its alpha and the page background now shows through.
