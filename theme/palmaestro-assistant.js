/**
 * Pa´l Maestro — Asistente Buscador Web (Orama @orama/orama + Maestro IA RAG)
 * - Capa 1: Búsqueda instantánea tolerante a errores tipográficos sobre config/search-index.json
 *   usando Orama (oramasearch/orama) con fallback difuso local sin dependencias si está sin red.
 * - Capa 2: "Pregúntale al Maestro IA" (RAG con Gemini vía endpoint público seguro de Apps Script).
 * - Se abre desde el botón flotante, desde el buscador del header o con Ctrl+K.
 */
(function () {
  'use strict';
  if (window.__PM_ASSISTANT_LOADED__) return;
  window.__PM_ASSISTANT_LOADED__ = true;

  const BASE_URL = window.PM_ASSETS_BASE || 'https://shewinho.github.io/palmaestro-web';
  let indexItems = [];
  let oramaDb = null;
  let oramaSearchFn = null;
  let publicApiUrl = '';
  let modalEl = null;
  let isOpen = false;
  let lastHits = [];

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function levenshtein(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 3;
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, (_, i) => i);
    for (let j = 1; j <= n; j++) {
      let prev = dp[0];
      dp[0] = j;
      for (let i = 1; i <= m; i++) {
        const tmp = dp[i];
        dp[i] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[i], dp[i - 1]);
        prev = tmp;
      }
    }
    return dp[m];
  }

  function localFallbackSearch(query, limit) {
    const terms = norm(query).split(/\s+/).filter((w) => w.length >= 2);
    if (!terms.length) return indexItems.slice(0, limit);
    const scored = [];
    for (let i = 0; i < indexItems.length; i++) {
      const it = indexItems[i];
      const titleN = norm(it.title);
      const hay = norm(it.title + ' ' + it.keywords + ' ' + it.summary);
      const hayWords = hay.split(/[^a-z0-9]+/).filter(Boolean);
      let score = 0;
      for (let k = 0; k < terms.length; k++) {
        const t = terms[k];
        if (titleN.includes(t)) score += 6;
        else if (hay.includes(t)) score += 3;
        else if (t.length >= 4 && hayWords.some((w) => Math.abs(w.length - t.length) <= 1 && levenshtein(w, t) <= 1)) {
          score += 1.8;
        }
      }
      if (score > 0) {
        if (it.kind === 'Herramienta') score += 0.9;
        else if (it.kind === 'Módulo Obra') score += 0.6;
        scored.push({ item: it, score });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map((s) => s.item);
  }

  async function initOrama() {
    try {
      const [idxRes, cfgRes] = await Promise.all([
        fetch(`${BASE_URL}/config/search-index.json?v=${Math.floor(Date.now() / 60000)}`),
        fetch(`${BASE_URL}/config/palmaestro-config.json?v=${Math.floor(Date.now() / 60000)}`).catch(() => null)
      ]);
      if (idxRes && idxRes.ok) {
        const data = await idxRes.json();
        indexItems = Array.isArray(data.items) ? data.items : [];
      }
      if (cfgRes && cfgRes.ok) {
        const cfg = await cfgRes.json();
        if (cfg && cfg.publicApiReady && cfg.publicApiUrl) publicApiUrl = cfg.publicApiUrl;
      }
    } catch (_) {}

    // Motor oficial Orama (@orama/orama) desde CDN ESM; si falla, usa localFallbackSearch
    if (indexItems.length) {
      try {
        const mod = await import('https://cdn.jsdelivr.net/npm/@orama/orama@3.1.11/+esm');
        if (mod && mod.create && mod.insertMultiple && mod.search) {
          const db = await mod.create({
            schema: {
              id: 'string',
              kind: 'string',
              title: 'string',
              summary: 'string',
              keywords: 'string',
              url: 'string'
            }
          });
          await mod.insertMultiple(db, indexItems);
          oramaDb = db;
          oramaSearchFn = mod.search;
        }
      } catch (_) {
        // Fallback local silencioso
      }
    }
  }

  async function runSearch(query) {
    const q = String(query || '').trim();
    if (!q) return indexItems.filter((x) => x.kind === 'Herramienta').slice(0, 6);
    if (oramaDb && oramaSearchFn) {
      try {
        const res = await oramaSearchFn(oramaDb, {
          term: q,
          limit: 8,
          tolerance: 2,
          boost: { title: 2.5, keywords: 1.8, summary: 1.0 }
        });
        if (res && Array.isArray(res.hits) && res.hits.length) {
          return res.hits.map((h) => h.document);
        }
      } catch (_) {}
    }
    return localFallbackSearch(q, 8);
  }

  function injectStyles() {
    if (document.getElementById('pm-assistant-css')) return;
    const st = document.createElement('style');
    st.id = 'pm-assistant-css';
    st.textContent = `
      .pm-asst-fab {
        position: fixed;
        right: 18px;
        bottom: 20px;
        z-index: 9990;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 10px 14px;
        border: 2.5px solid #1F2536;
        border-radius: 12px;
        background: #1C2754;
        color: #FFD000;
        font-family: var(--pm-font, 'Allo', system-ui, sans-serif);
        font-size: 13px;
        font-weight: 800;
        cursor: pointer;
        box-shadow: 4px 4px 0 #1F2536;
        transition: transform 140ms ease, box-shadow 140ms ease;
      }
      .pm-asst-fab:hover { transform: translate(-1px, -1px); box-shadow: 5px 5px 0 #1F2536; }
      .pm-asst-fab kbd {
        font-family: ui-monospace, Consolas, monospace;
        font-size: 10.5px;
        padding: 2px 6px;
        border-radius: 5px;
        background: rgba(255, 255, 255, 0.14);
        color: #FFF8EE;
        border: 1px solid rgba(255, 255, 255, 0.25);
      }
      @media (max-width: 680px) {
        .pm-asst-fab { bottom: 68px; right: 12px; padding: 9px 12px; font-size: 12px; }
        .pm-asst-fab kbd { display: none; }
      }
      .pm-asst-backdrop {
        position: fixed;
        inset: 0;
        z-index: 10020;
        background: rgba(28, 39, 84, 0.62);
        display: none;
        align-items: flex-start;
        justify-content: center;
        padding: 56px 14px 20px;
        overflow-y: auto;
      }
      .pm-asst-backdrop.is-open { display: flex; }
      .pm-asst-modal {
        width: 100%;
        max-width: 660px;
        background: #FFF8EE;
        color: #1F2536;
        border: 2.5px solid #1F2536;
        border-radius: 16px;
        box-shadow: 6px 6px 0 #1F2536;
        overflow: hidden;
        font-family: var(--pm-font, 'Allo', system-ui, sans-serif);
      }
      .pm-asst-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 12px 16px;
        background: #1C2754;
        color: #FFF8EE;
        border-bottom: 2.5px solid #1F2536;
      }
      .pm-asst-head-title { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 800; }
      .pm-asst-close {
        width: 32px; height: 32px;
        border: 2px solid #FFF8EE;
        border-radius: 8px;
        background: transparent;
        color: #FFF8EE;
        font-size: 18px;
        font-weight: 800;
        cursor: pointer;
        line-height: 1;
      }
      .pm-asst-body { padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 12px; }
      .pm-asst-input-row { display: flex; gap: 8px; flex-wrap: wrap; }
      .pm-asst-input {
        flex: 1;
        min-width: 200px;
        padding: 10px 12px;
        border: 2px solid #1F2536;
        border-radius: 10px;
        background: #FFFFFF;
        color: #1F2536;
        font: inherit;
        font-size: 14px;
        font-weight: 700;
      }
      .pm-asst-ai-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 10px 14px;
        border: 2px solid #1F2536;
        border-radius: 10px;
        background: #FFD000;
        color: #1F2536;
        font: inherit;
        font-size: 13px;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 3px 3px 0 #1F2536;
        white-space: nowrap;
      }
      .pm-asst-ai-btn:disabled { opacity: 0.6; cursor: wait; }
      .pm-asst-chips { display: flex; flex-wrap: wrap; gap: 6px; }
      .pm-asst-chip {
        padding: 4px 10px;
        border: 1.5px solid #1F2536;
        border-radius: 8px;
        background: #FFFFFF;
        color: #1F2536;
        font: inherit;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
      }
      .pm-asst-chip:hover { background: #FFF3B0; }
      .pm-asst-ai-box {
        display: none;
        padding: 12px 14px;
        background: #1C2754;
        color: #FFF8EE;
        border: 2px solid #1F2536;
        border-radius: 12px;
        font-size: 13.5px;
        line-height: 1.5;
      }
      .pm-asst-ai-box.is-visible { display: block; }
      .pm-asst-ai-tag {
        display: inline-block;
        margin-bottom: 6px;
        padding: 2px 8px;
        border-radius: 6px;
        background: #FFD000;
        color: #1F2536;
        font-size: 11px;
        font-weight: 900;
      }
      .pm-asst-results {
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-height: 360px;
        overflow-y: auto;
      }
      .pm-asst-hit {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 10px 12px;
        border: 2px solid #1F2536;
        border-radius: 11px;
        background: #FFFFFF;
        color: #1F2536 !important;
        text-decoration: none !important;
        transition: background-color 120ms ease, transform 120ms ease;
      }
      .pm-asst-hit:hover { background: #FFFDF0; transform: translateX(2px); }
      .pm-asst-hit-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
      .pm-asst-hit-title { font-size: 14px; font-weight: 900; color: #1F2536; }
      .pm-asst-hit-kind {
        font-size: 11px; font-weight: 800; padding: 2px 7px; border-radius: 6px;
        background: #E0F7FF; color: #1C2754; border: 1.5px solid #1F2536; flex-shrink: 0;
      }
      .pm-asst-hit-desc { font-size: 12.5px; color: #475569; line-height: 1.4; }
      .pm-asst-foot {
        display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;
        font-size: 11.5px; color: #475569; padding-top: 4px; border-top: 1.5px dashed rgba(31,37,54,0.2);
      }
    `;
    document.head.appendChild(st);
  }

  function renderHits(hits, query) {
    lastHits = hits;
    const box = modalEl.querySelector('#pm-asst-results');
    const meta = modalEl.querySelector('#pm-asst-meta');
    if (meta) {
      meta.textContent = query
        ? `${hits.length} resultados instantáneos (${oramaDb ? 'motor Orama' : 'índice local'})`
        : 'Herramientas destacadas · escribe lo que necesitas calcular o hacer';
    }
    if (!hits.length) {
      box.innerHTML = `<div style="padding:14px;border:2px dashed #1F2536;border-radius:10px;background:#fff;font-size:13px;">No hubo coincidencia exacta para <strong>${esc(query)}</strong>. Toca <strong>Pregúntale al Maestro IA</strong> arriba para recibir orientación personalizada.</div>`;
      return;
    }
    box.innerHTML = hits.map((h) => `
      <a class="pm-asst-hit" href="${esc(h.url)}">
        <div class="pm-asst-hit-top">
          <span class="pm-asst-hit-title">${esc(h.title)}</span>
          <span class="pm-asst-hit-kind">${esc(h.kind)}</span>
        </div>
        <div class="pm-asst-hit-desc">${esc(h.summary)}</div>
      </a>
    `).join('');
  }

  async function askAi() {
    const inp = modalEl.querySelector('#pm-asst-input');
    const btn = modalEl.querySelector('#pm-asst-ai-btn');
    const aiBox = modalEl.querySelector('#pm-asst-ai-box');
    const q = (inp.value || '').trim();
    if (!q) {
      inp.focus();
      return;
    }
    btn.disabled = true;
    aiBox.classList.add('is-visible');
    aiBox.innerHTML = '<span class="pm-asst-ai-tag">Maestro IA</span><div>Buscando en el mesón y armando tu respuesta...</div>';

    const hits = lastHits.length ? lastHits.slice(0, 4) : await runSearch(q);
    const ctx = hits.map((h) => `- [${h.kind}] ${h.title}: ${h.summary} (${h.url})`).join('\n');

    if (!publicApiUrl) {
      aiBox.innerHTML = `<span class="pm-asst-ai-tag">Guía rápida</span><div>Según tu consulta, te conviene partir por <strong>${esc(hits[0] ? hits[0].title : 'Cubicación Maestra')}</strong>. Toca el resultado directo abajo para abrirlo.</div>`;
      btn.disabled = false;
      return;
    }

    try {
      const url = `${publicApiUrl}?public=ask&q=${encodeURIComponent(q)}&ctx=${encodeURIComponent(ctx.slice(0, 1200))}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data && data.ok && data.answer) {
        aiBox.innerHTML = `<span class="pm-asst-ai-tag">Maestro IA · Respuesta</span><div>${esc(data.answer).replace(/\n/g, '<br>')}</div>`;
      } else {
        throw new Error((data && data.error) || 'Sin respuesta IA');
      }
    } catch (_) {
      const top = hits[0];
      aiBox.innerHTML = `<span class="pm-asst-ai-tag">Recomendación directa</span><div>${top ? `Para eso te sirve directo <strong>${esc(top.title)}</strong>: ${esc(top.summary)}` : 'Prueba buscando con una palabra clave como pintura, melamina, zinc, cerámica o subtítulos.'}</div>`;
    } finally {
      btn.disabled = false;
    }
  }

  function openModal(initialQuery) {
    if (!modalEl) buildUI();
    isOpen = true;
    modalEl.classList.add('is-open');
    const inp = modalEl.querySelector('#pm-asst-input');
    const aiBox = modalEl.querySelector('#pm-asst-ai-box');
    aiBox.classList.remove('is-visible');
    if (typeof initialQuery === 'string') inp.value = initialQuery;
    setTimeout(() => { inp.focus(); inp.select(); }, 40);
    runSearch(inp.value).then((hits) => renderHits(hits, inp.value));
  }

  function closeModal() {
    if (!modalEl) return;
    isOpen = false;
    modalEl.classList.remove('is-open');
  }

  function buildUI() {
    injectStyles();

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'pm-asst-fab';
    fab.className = 'pm-asst-fab';
    fab.setAttribute('aria-label', 'Abrir buscador y Asistente Pa´l Maestro');
    fab.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <span>Buscar · Maestro IA</span>
      <kbd>Ctrl K</kbd>
    `;
    fab.addEventListener('click', () => openModal(''));
    document.body.appendChild(fab);

    const backdrop = document.createElement('div');
    backdrop.className = 'pm-asst-backdrop';
    backdrop.id = 'pm-asst-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Buscador Inteligente y Asistente Pa´l Maestro');
    backdrop.innerHTML = `
      <div class="pm-asst-modal">
        <div class="pm-asst-head">
          <div class="pm-asst-head-title">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#FFD000" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <span>Buscador y Asistente Pa´l Maestro</span>
          </div>
          <button type="button" class="pm-asst-close" id="pm-asst-close" aria-label="Cerrar buscador">&times;</button>
        </div>
        <div class="pm-asst-body">
          <div class="pm-asst-input-row">
            <input type="search" id="pm-asst-input" class="pm-asst-input" placeholder="¿Qué necesitas calcular, cotizar o hacer? (ej: zinc 5V, melamina, cuánto cobrar pintura)" />
            <button type="button" id="pm-asst-ai-btn" class="pm-asst-ai-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              Pregúntale al Maestro IA
            </button>
          </div>
          <div class="pm-asst-chips">
            <button type="button" class="pm-asst-chip" data-q="cuanto cobrar ceramica">Cuánto cobrar cerámica</button>
            <button type="button" class="pm-asst-chip" data-q="cortar melamina">Cortar melamina</button>
            <button type="button" class="pm-asst-chip" data-q="hormigon sacos 25 kg">Hormigón 25 kg</button>
            <button type="button" class="pm-asst-chip" data-q="zinc 5v techo">Techos Zinc 5V</button>
            <button type="button" class="pm-asst-chip" data-q="volcanita">Volcanita ST/RH</button>
            <button type="button" class="pm-asst-chip" data-q="subtitulos">Subtítulos gratis</button>
          </div>
          <div id="pm-asst-ai-box" class="pm-asst-ai-box"></div>
          <div id="pm-asst-results" class="pm-asst-results"></div>
          <div class="pm-asst-foot">
            <span id="pm-asst-meta">Cargando índice de herramientas...</span>
            <span>Motor Orama · Gratis</span>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);
    modalEl = backdrop;

    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeModal(); });
    backdrop.querySelector('#pm-asst-close').addEventListener('click', closeModal);
    backdrop.querySelector('#pm-asst-ai-btn').addEventListener('click', askAi);

    const inp = backdrop.querySelector('#pm-asst-input');
    inp.addEventListener('input', () => {
      runSearch(inp.value).then((hits) => renderHits(hits, inp.value));
    });
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        askAi();
      }
    });

    backdrop.querySelectorAll('.pm-asst-chip').forEach((ch) => {
      ch.addEventListener('click', () => {
        inp.value = ch.dataset.q;
        runSearch(inp.value).then((hits) => renderHits(hits, inp.value));
        inp.focus();
      });
    });

    // Conectar buscador existente del header de Blogger al asistente
    const headerForm = document.querySelector('.pm-search-form');
    const headerInput = document.getElementById('pm-search-input');
    if (headerForm && headerInput) {
      headerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        openModal(headerInput.value || '');
      });
      headerInput.addEventListener('focus', () => {
        if (!isOpen && headerInput.value.trim().length > 0) openModal(headerInput.value);
      });
    }

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) closeModal();
        else openModal('');
      } else if (e.key === 'Escape' && isOpen) {
        closeModal();
      }
    });

    window.pmOpenAssistant = openModal;
  }

  function start() {
    buildUI();
    initOrama();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
