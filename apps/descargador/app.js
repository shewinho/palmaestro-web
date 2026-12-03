(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const API_BASE = 'https://palmaestro-dl.onrender.com';
  const HIST_STORAGE_KEY = 'pm_descargador_hist_v2';

  let currentMode = 'video'; // video | audio
  let toastTimer = null;

  function showToast(msg) {
    const t = $('dvToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  let lastSentHeight = 0;
  function postHeight() {
    if (window.parent && window.parent !== window) {
      const appEl = $('dvApp');
      const h = Math.ceil((appEl ? appEl.offsetHeight : document.body.scrollHeight)) + 20;
      if (Math.abs(h - lastSentHeight) > 4) {
        lastSentHeight = h;
        window.parent.postMessage({ type: 'pm-descargador-height', height: h }, '*');
      }
    }
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function fmtDuration(sec) {
    const n = Number(sec || 0);
    if (!n) return '';
    const m = Math.floor(n / 60);
    const s = Math.floor(n % 60);
    return `${m}:${String(s).padStart(2, '0')} min`;
  }

  function detectPlatform(url) {
    const u = String(url || '').trim();
    if (!u) return { id: 'none', name: 'Esperando enlace', direct: false };
    if (/\.(mp4|webm|mov|m4v|mp3|wav|m4a|ogg|flac)(\?.*)?$/i.test(u)) {
      return { id: 'direct', name: 'Archivo directo', direct: true };
    }
    const rules = [
      [/youtube\.com|youtu\.be/i, 'youtube', 'YouTube'],
      [/tiktok\.com/i, 'tiktok', 'TikTok'],
      [/instagram\.com/i, 'instagram', 'Instagram'],
      [/twitter\.com|x\.com/i, 'x', 'X / Twitter'],
      [/facebook\.com|fb\.watch/i, 'facebook', 'Facebook'],
      [/vimeo\.com/i, 'vimeo', 'Vimeo'],
      [/reddit\.com|redd\.it/i, 'reddit', 'Reddit'],
      [/pinterest\.com|pin\.it/i, 'pinterest', 'Pinterest'],
      [/soundcloud\.com/i, 'soundcloud', 'SoundCloud'],
      [/twitch\.tv/i, 'twitch', 'Twitch']
    ];
    for (const [rx, id, name] of rules) {
      if (rx.test(u)) return { id, name, direct: false };
    }
    if (/^https?:\/\//i.test(u)) return { id: 'web', name: 'Enlace web', direct: false };
    return { id: 'invalid', name: 'Enlace no válido', direct: false };
  }

  function setMode(mode) {
    currentMode = mode;
    $('modeBtnVideo').classList.toggle('active', mode === 'video');
    $('modeBtnAudio').classList.toggle('active', mode === 'audio');
    const sel = $('dvFormat');
    if (mode === 'video') {
      sel.innerHTML = `
        <option value="mp4" selected>MP4 (universal · recomendado)</option>
        <option value="webm">WebM (más liviano)</option>
      `;
      $('dvQualityWrap').hidden = false;
      $('dvMuteWrap').hidden = false;
    } else {
      sel.innerHTML = `
        <option value="mp3" selected>MP3 (universal · recomendado)</option>
        <option value="m4a">M4A / AAC (Apple / WhatsApp)</option>
        <option value="wav">WAV (sin pérdida)</option>
        <option value="ogg">OGG / Opus</option>
      `;
      $('dvQualityWrap').hidden = true;
      $('dvMuteWrap').hidden = true;
    }
    postHeight();
  }

  function syncPlatformUi() {
    const info = detectPlatform($('dvUrl').value);
    const pill = $('dvPlatformPill');
    pill.textContent = info.name;
    pill.style.background = info.direct ? '#DCFCE7' : (info.id === 'none' || info.id === 'invalid' ? '#FFF8EE' : '#FEF08A');
  }

  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(HIST_STORAGE_KEY) || '[]'); }
    catch (_) { return []; }
  }
  function pushHistory(url, label) {
    const h = loadHistory().filter((x) => x.url !== url);
    h.unshift({ url, label, at: new Date().toISOString().slice(0, 10) });
    localStorage.setItem(HIST_STORAGE_KEY, JSON.stringify(h.slice(0, 6)));
    renderHistory();
  }
  function renderHistory() {
    const h = loadHistory();
    const box = $('dvHistory');
    if (!h.length) {
      box.innerHTML = '<div style="font-size:11.5px;color:#94A3B8;">Aquí aparecerán tus últimos enlaces.</div>';
      return;
    }
    box.innerHTML = h.map((item, idx) => `
      <div class="dv-hist-item">
        <span><b>${esc(item.label)}:</b> ${esc(item.url.replace(/^https?:\/\//, '').slice(0, 34))}</span>
        <button type="button" data-hidx="${idx}">Usar</button>
      </div>
    `).join('');
    box.querySelectorAll('[data-hidx]').forEach((b) => {
      b.addEventListener('click', () => {
        const item = h[Number(b.dataset.hidx)];
        if (item) { $('dvUrl').value = item.url; syncPlatformUi(); }
      });
    });
    postHeight();
  }

  function showResult(html) {
    const box = $('dvResult');
    box.hidden = false;
    box.innerHTML = html;
    postHeight();
  }

  // Despierta el motor gratuito en Render en segundo plano apenas abre la página
  async function warmUpEngine() {
    const pill = $('dvEngineStatus');
    try {
      const r = await fetch(API_BASE + '/health', { method: 'GET' });
      if (r.ok) {
        pill.textContent = 'Motor listo';
        pill.classList.add('online');
      } else {
        pill.textContent = 'Motor en espera';
      }
    } catch (_) {
      pill.textContent = 'Despertando motor...';
    }
  }

  async function analyzeAndPrepare() {
    const url = $('dvUrl').value.trim();
    const info = detectPlatform(url);
    if (!/^https?:\/\//i.test(url)) {
      showToast('Pega un enlace válido que empiece por https://');
      return;
    }

    // 1. Enlace directo a archivo (.mp4, .webm, .mp3, .wav, etc.)
    if (info.direct) {
      const cleanName = url.split('?')[0].split('/').pop() || 'archivo_palmaestro.mp4';
      pushHistory(url, 'Archivo directo');
      showResult(`
        <div class="dv-preview-title">${esc(cleanName)}</div>
        <div class="dv-preview-sub">Enlace directo listo para guardar al instante.</div>
        <a class="dv-dl-link" href="${esc(url)}" download="${esc(cleanName)}" target="_blank" rel="noopener">Descargar archivo ahora</a>
      `);
      return;
    }

    const fmt = $('dvFormat').value;
    const qual = $('dvQuality').value;
    const effectiveMode = currentMode === 'audio' ? 'audio' : ($('dvAudioTrack').value === 'mute' ? 'mute' : 'video');
    const dlUrl = `${API_BASE}/api/download?url=${encodeURIComponent(url)}&mode=${encodeURIComponent(effectiveMode)}&format=${encodeURIComponent(fmt)}&quality=${encodeURIComponent(qual)}`;

    const btn = $('btnAnalyze');
    btn.disabled = true;
    showResult(`
      <strong>Analizando enlace (${esc(info.name)})...</strong>
      <div style="font-size:12px;color:#475569;margin-top:4px;">Si el motor gratuito estaba en reposo, esto puede demorar ~25 segundos la primera vez.</div>
    `);

    try {
      const res = await fetch(API_BASE + '/api/info', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.detail || 'No pudimos obtener este video. Revisa que el enlace sea público.');
      }

      $('dvEngineStatus').textContent = 'Motor listo';
      $('dvEngineStatus').classList.add('online');
      pushHistory(url, data.extractor || info.name);

      const durTxt = fmtDuration(data.duration);
      const subParts = [data.extractor || info.name, data.uploader, durTxt].filter(Boolean).join(' · ');
      const labelFmt = currentMode === 'audio' ? fmt.toUpperCase() : `${fmt.toUpperCase()} ${qual === 'max' ? 'Máx.' : qual + 'p'}`;

      showResult(`
        <div class="dv-preview-card">
          ${data.thumbnail ? `<img class="dv-thumb" src="${esc(data.thumbnail)}" alt="Miniatura" referrerpolicy="no-referrer" />` : ''}
          <div class="dv-preview-meta">
            <div class="dv-preview-title">${esc(data.title)}</div>
            <div class="dv-preview-sub">${esc(subParts)}</div>
            <a class="dv-dl-link" href="${esc(dlUrl)}" id="dvDirectDlBtn">Descargar ${esc(labelFmt)} ahora</a>
            <div style="font-size:11.5px;color:#475569;margin-top:6px;">La descarga parte en unos segundos mientras convertimos al formato elegido.</div>
          </div>
        </div>
      `);
      showToast('Video listo para descargar');
    } catch (err) {
      showResult(`
        <strong style="color:#C92325;">No se pudo descargar este enlace</strong>
        <div style="margin-top:4px;color:#334155;">${esc(err.message || err)}</div>
      `);
    } finally {
      btn.disabled = false;
    }
  }

  $('modeBtnVideo').addEventListener('click', () => setMode('video'));
  $('modeBtnAudio').addEventListener('click', () => setMode('audio'));
  $('dvUrl').addEventListener('input', syncPlatformUi);
  $('dvUrl').addEventListener('keydown', (e) => { if (e.key === 'Enter') analyzeAndPrepare(); });
  $('btnPaste').addEventListener('click', async () => {
    try {
      const txt = await navigator.clipboard.readText();
      if (txt) { $('dvUrl').value = txt.trim(); syncPlatformUi(); showToast('Enlace pegado'); }
    } catch (_) { showToast('Pega el enlace con Ctrl+V'); }
  });
  $('btnClear').addEventListener('click', () => {
    $('dvUrl').value = '';
    $('dvResult').hidden = true;
    syncPlatformUi();
  });
  $('btnAnalyze').addEventListener('click', analyzeAndPrepare);

  setMode('video');
  syncPlatformUi();
  renderHistory();
  warmUpEngine();
  postHeight();
  setTimeout(postHeight, 300);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(postHeight).observe($('dvApp'));
  }
  window.addEventListener('resize', postHeight);
})();
