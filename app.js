(() => {
  'use strict';

  const DATA = window.HEXAGRAMS || [];
  const byN = new Map(DATA.map((h) => [h.n, h]));
  const TRIGRAMS = ['乾', '兌', '離', '震', '巽', '坎', '艮', '坤'];
  const NAT = { 乾: '天', 兌: '澤', 離: '火', 震: '雷', 巽: '風', 坎: '水', 艮: '山', 坤: '地' };
  const YAO_ORDER = ['初', '二', '三', '四', '五', '上'];

  const listView = document.getElementById('listView');
  const matrixView = document.getElementById('matrixView');
  const matrixEl = document.getElementById('matrix');
  const countEl = document.getElementById('count');
  const searchEl = document.getElementById('q');
  const emptyNote = document.getElementById('emptyNote');
  const drawer = document.getElementById('drawer');
  const drawerBody = document.getElementById('drawerBody');
  const panel = drawer.querySelector('.drawer-panel');
  const viewButtons = Array.from(document.querySelectorAll('[data-view]'));
  const trigramButtons = Array.from(document.querySelectorAll('.trigram'));

  let view = 'list';
  let query = '';
  let triFilter = null;
  let current = null;
  let lastTrigger = null;

  /* ---------- helpers ---------- */
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const pad2 = (n) => String(n).padStart(2, '0');

  const isYang = (bu, idxFromBottom) => bu[idxFromBottom] === '1';

  function yaoLabel(bu, idx) {
    const yang = isYang(bu, idx);
    const pos = YAO_ORDER[idx];
    if (idx === 0) return (yang ? '初九' : '初六');
    if (idx === 5) return (yang ? '上九' : '上六');
    return (yang ? '九' : '六') + pos;
  }

  function figureMarkup(h, cls) {
    const rows = [5, 4, 3, 2, 1, 0]
      .map((i) => {
        const yang = h.bu[i] === '1';
        const line = yang
          ? '<div class="hex-line solid"><i></i></div>'
          : '<div class="hex-line broken"><i></i><i></i></div>';
        return `<div class="hex-row">${line}<span class="hex-label">${yaoLabel(h.bu, i)}</span></div>`;
      })
      .join('');
    return `<div class="${cls}">${rows}</div>`;
  }

  function miniMarkup(bu) {
    const rows = bu
      .split('')
      .map((c) =>
        c === '1'
          ? '<span class="ml solid"><i></i></span>'
          : '<span class="ml broken"><i></i><i></i></span>'
      )
      .reverse()
      .join('');
    return `<span class="mini" aria-hidden="true">${rows}</span>`;
  }

  function matches(h) {
    if (triFilter && h.up !== triFilter && h.low !== triFilter) return false;
    if (!query) return true;
    const q = query.trim();
    if (!q) return true;
    return (
      h.name.includes(q) ||
      h.short.includes(q) ||
      h.kw.includes(q) ||
      h.guaci.includes(q) ||
      `${h.up}${h.low}`.includes(q) ||
      h.sym === q
    );
  }

  /* ---------- list ---------- */
  function renderList() {
    const rows = DATA.filter(matches);
    listView.innerHTML = rows
      .map(
        (h) => `
      <button class="hex-card" type="button" data-n="${h.n}" aria-label="第 ${h.n} 卦 ${esc(h.name)}">
        <span class="c-num">${pad2(h.n)}</span>
        <span class="c-name"><b>${esc(h.name)}</b><small>${esc(h.kw)}　${esc(h.up)}上${esc(h.low)}下</small></span>
        ${miniMarkup(h.bu)}
      </button>`
      )
      .join('');
    countEl.innerHTML = `<b>${rows.length}</b>卦`;
    emptyNote.hidden = rows.length > 0;
  }

  /* ---------- matrix ---------- */
  function renderMatrix() {
    const head =
      '<thead><tr><th scope="col"><span class="sr-only">下卦</span></th>' +
      TRIGRAMS.map((t) => `<th scope="col">${t}${NAT[t]}</th>`).join('') +
      '</tr></thead>';

    const body = TRIGRAMS.map((lo) => {
      const cells = TRIGRAMS.map((up) => {
        const h = DATA.find((x) => x.up === up && x.low === lo);
        const dim = !matches(h) ? ' style="opacity:.18"' : '';
        return `<td${dim}><button class="mcell" type="button" data-n="${h.n}" aria-label="第 ${h.n} 卦 ${esc(
          h.name
        )}">
          <span class="m-glyph" aria-hidden="true">${h.sym}</span>
          <span class="m-name">${esc(h.short.replace('卦', ''))}</span>
        </button></td>`;
      }).join('');
      return `<tr><th scope="row">${lo}${NAT[lo]}</th>${cells}</tr>`;
    }).join('');

    matrixEl.innerHTML = head + `<tbody>${body}</tbody>`;
    countEl.innerHTML = `<b>${DATA.filter(matches).length}</b>卦`;
    emptyNote.hidden = true;
  }

  function render() {
    if (view === 'list') {
      listView.hidden = false;
      matrixView.hidden = true;
      renderList();
    } else {
      listView.hidden = true;
      matrixView.hidden = false;
      renderMatrix();
    }
  }

  /* ---------- drawer ---------- */
  function fact(label, text) {
    if (!text) return '';
    return `<div class="d-fact"><dt>${label}</dt><dd>${esc(text)}</dd></div>`;
  }

  function openDrawer(n, trigger) {
    const h = byN.get(n);
    if (!h) return;
    current = n;
    lastTrigger = trigger || null;

    const yaoRows = h.yao
      .map((y) => `<tr><td>${esc(y.p)}</td><td>${esc(y.t)}</td><td>${esc(y.x)}</td></tr>`)
      .join('');

    const fu = h.fu.length
      ? `<p>${h.fu.map((x) => esc(x)).join('<br />')}</p>`
      : '';
    const shao = h.shao.length ? `<p>${h.shao.map((x) => esc(x)).join('<br />')}</p>` : '';

    drawerBody.innerHTML = `
      <p class="d-eyebrow">第 ${h.n} 卦</p>
      <h2 class="d-name" id="drawerTitle">${esc(h.name)}</h2>
      <p class="d-kw">${esc(h.kw)}</p>

      <div class="d-figure">
        ${figureMarkup(h, 'hex-figure')}
        <div class="d-meta">
          <span class="d-glyph" aria-hidden="true">${h.sym}</span>
          <strong>上${esc(h.up)}・下${esc(h.low)}</strong>
          <span>二進位 ${h.bu}</span>
          <span>十進位 ${h.dec}　U+${(0x4dc0 + h.n - 1).toString(16).toUpperCase()}</span>
        </div>
      </div>

      <div class="d-block"><h3>卦辭</h3><p class="lead">${esc(h.guaci)}</p></div>
      <div class="d-block"><h3>象曰</h3><p>${esc(h.xiang)}</p></div>
      <div class="d-block"><h3>白話</h3><p>${esc(h.plain)}</p></div>

      <dl class="d-facts">
        ${fact('大象', h.daxiang)}
        ${fact('運勢', h.yunshi)}
        ${fact('事業', h.shiye)}
        ${fact('經商', h.jing)}
        ${fact('求名', h.ming)}
        ${fact('婚戀', h.hun)}
        ${fact('決策', h.jue)}
      </dl>

      <div class="d-block">
        <h3>六爻爻辭</h3>
        <table class="yao-table">
          <thead><tr><th scope="col">爻位</th><th scope="col">爻辭</th><th scope="col">象曰</th></tr></thead>
          <tbody>${yaoRows}</tbody>
        </table>
      </div>

      <div class="d-block"><h3>邵雍解</h3>${shao}</div>
      <div class="d-block"><h3>傅佩榮解</h3>${fu}</div>

      <p class="d-foot">資料：易安居吉祥網《易經六十四卦詳解》・繁體轉換：OpenCC s2tw</p>
    `;

    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    panel.scrollTop = 0;
    const closeBtn = drawer.querySelector('.d-close');
    closeBtn.focus({ preventScroll: true });
  }

  function closeDrawer() {
    if (drawer.hidden) return;
    drawer.hidden = true;
    document.body.style.overflow = '';
    current = null;
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
    lastTrigger = null;
  }

  function step(delta) {
    if (current === null) return;
    let n = current + delta;
    if (n < 1) n = 64;
    if (n > 64) n = 1;
    openDrawer(n, lastTrigger);
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const card = e.target.closest('[data-n]');
    if (card) {
      openDrawer(Number(card.dataset.n), card);
      return;
    }
    if (e.target.closest('[data-close]')) closeDrawer();
  });

  document.getElementById('prevBtn').addEventListener('click', () => step(-1));
  document.getElementById('nextBtn').addEventListener('click', () => step(1));

  document.addEventListener('keydown', (e) => {
    if (drawer.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDrawer();
      return;
    }
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'Tab') {
      const focusables = panel.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  viewButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      view = btn.dataset.view;
      viewButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      render();
    });
  });

  trigramButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = btn.dataset.tri;
      triFilter = triFilter === t ? null : t;
      trigramButtons.forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.tri === triFilter))
      );
      render();
      document.getElementById('hexagrams').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  let t;
  searchEl.addEventListener('input', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      query = searchEl.value;
      render();
    }, 140);
  });

  document.getElementById('randomBtn').addEventListener('click', (e) => {
    const pool = DATA.filter(matches);
    const pick = pool.length ? pool[Math.floor(Math.random() * pool.length)] : DATA[0];
    openDrawer(pick.n, e.currentTarget);
  });

  /* ---------- chrome ---------- */
  const head = document.getElementById('siteHead');
  const onScroll = () => head.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
  }

  render();
})();
