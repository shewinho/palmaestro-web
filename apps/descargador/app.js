(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const API_STORAGE_KEY = 'pm_descargador_api_v1';
  const HIST_STORAGE_KEY = 'pm_descargador_hist_v1';
  let toastTimer = null;

  function showToast(msg) {
    const t = $('dvToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  function postHeight() {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'pm-descargador-height', height: document.documentElement.scrollHeight + 24 }, '*');
    }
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
    if (/^https?:\/\//i.test(u)) return { id: 'web', name: 'Web compatible yt-dlp', direct: false };
    return { id: 'invalid', name: 'Enlace no válido', direct: false };
  }

  function buildYtDlpCommand() {
    const url = $('dvUrl').value.trim() || 'PEGA_TU_URL';
    const mode = $('dvMode').value;
    const fmt = $('dvFormat').value;
    const qual = $('dvQuality').value;
    const subs = $('dvSubs').checked;
    const audioExts = ['mp3', 'wav', 'm4a', 'ogg'];
    const isAudio = mode === 'audio' || audioExts.includes(fmt);

    let cmd = 'yt-dlp ';
    if (isAudio) {
      const af = audioExts.includes(fmt) ? fmt : 'mp3';
      cmd += `-x --audio-format ${af} --audio-quality 0 `;
    } else {
      const vf = fmt === 'webm' ? 'webm' : 'mp4';
      const hFilter = qual === 'max' ? '' : `[height<=${qual}]`;
      if (mode === 'mute') {
        cmd += `-f "bestvideo${hFilter}/best" --remux-video ${vf} `;
      } else {
        cmd += `-f "bestvideo${hFilter}+bestaudio/best${hFilter}/best" --merge-output-format ${vf} `;
      }
    }
    if (subs) cmd += '--write-subs --write-auto-subs --sub-langs es,en --convert-subs srt ';
    cmd += `"${url}"`;
    $('dvCmdPreview').textContent = cmd;
    return cmd;
  }

  function syncPlatformUi() {
    const info = detectPlatform($('dvUrl').value);
    const pill = $('dvPlatformPill');
    pill.textContent = info.name;
    pill.style.background = info.direct ? '#DCFCE7' : (info.id === 'none' || info.id === 'invalid' ? '#FFF8EE' : '#FEF08A');
    buildYtDlpCommand();
  }

  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(HIST_STORAGE_KEY) || '[]'); }
    catch (_) { return []; }
  }
  function pushHistory(url, platform) {
    const h = loadHistory().filter((x) => x.url !== url);
    h.unshift({ url, platform, at: new Date().toISOString().slice(0, 10) });
    localStorage.setItem(HIST_STORAGE_KEY, JSON.stringify(h.slice(0, 6)));
    renderHistory();
  }
  function renderHistory() {
    const h = loadHistory();
    const box = $('dvHistory');
    if (!h.length) {
      box.innerHTML = '<div style="font-size:11.5px;color:#94A3B8;">Aún no has analizado enlaces.</div>';
      return;
    }
    box.innerHTML = h.map((item, idx) => `
      <div class="dv-hist-item">
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><b>${item.platform}:</b> ${item.url.replace(/^https?:\/\//, '').slice(0, 36)}</span>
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

  async function runDownload() {
    const url = $('dvUrl').value.trim();
    const info = detectPlatform(url);
    if (!/^https?:\/\//i.test(url)) {
      showToast('Pega un enlace válido que empiece por https://');
      return;
    }
    pushHistory(url, info.name);

    // 1. Enlace directo a archivo (.mp4, .webm, .mp3, .wav, etc.) -> funciona 100% directo
    if (info.direct) {
      const cleanName = url.split('?')[0].split('/').pop() || 'archivo_palmaestro.mp4';
      showResult(`
        <strong>Enlace directo detectado (${cleanName})</strong><br/>
        Puedes descargarlo directo ahora o pasarlo por <b>Ya Nomáh</b> si necesitas otro formato.<br/>
        <a class="dv-dl-link" href="${url}" download="${cleanName}" target="_blank" rel="noopener">Descargar archivo directo</a>
      `);
      return;
    }

    // 2. Motor API configurado (servidor propio backend-ytdlp o instancia Cobalt v10)
    const apiBase = (localStorage.getItem(API_STORAGE_KEY) || '').trim().replace(/\/+$/, '');
    if (!apiBase) {
      const cmd = buildYtDlpCommand();
      showResult(`
        <strong>Enlace detectado: ${info.name}</strong><br/>
        Para descargar desde <b>${info.name}</b> directo en el navegador, abre la caja <em>"Motor de descarga en la nube"</em> abajo y conecta tu servidor gratuito <code>backend-ytdlp</code> (incluido en el repositorio) o una instancia Cobalt.<br/>
        <strong>Mientras tanto, ya tienes tu comando exacto listo a la derecha:</strong>
        <div style="margin-top:8px;"><button type="button" class="dv-btn-sec" id="dvInlineCopy">Copiar comando yt-dlp</button></div>
      `);
      const btn = $('dvInlineCopy');
      if (btn) btn.onclick = async () => {
        try { await navigator.clipboard.writeText(cmd); showToast('Comando yt-dlp copiado'); } catch (_) {}
      };
      return;
    }

    showResult(`<strong>Conectando con tu motor (${info.name})...</strong>`);
    const mode = $('dvMode').value;
    const fmt = $('dvFormat').value;
    const qual = $('dvQuality').value;
    const isAudio = mode === 'audio' || ['mp3', 'wav', 'm4a', 'ogg'].includes(fmt);

    try {
      // Intenta protocolo propio backend-ytdlp (/api/resolve) y fallback a Cobalt v10 (POST /)
      let res = await fetch(apiBase + '/api/resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ url, mode: isAudio ? 'audio' : mode, format: fmt, quality: qual })
      }).catch(() => null);

      if (!res || res.status === 404) {
        res = await fetch(apiBase + '/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            url,
            downloadMode: isAudio ? 'audio' : (mode === 'mute' ? 'mute' : 'auto'),
            videoQuality: qual === 'max' ? 'max' : qual,
            audioFormat: ['mp3', 'wav', 'ogg'].includes(fmt) ? fmt : 'mp3',
            tiktokH265: false
          })
        });
      }

      const data = await res.json();
      if (data && data.url) {
        showResult(`
          <strong>Listo para descargar (${info.name}${data.title ? ' · ' + data.title : ''})</strong><br/>
          <a class="dv-dl-link" href="${data.url}" target="_blank" rel="noopener" download>Descargar ${fmt.toUpperCase()} ahora</a>
        `);
      } else if (data && Array.isArray(data.picker) && data.picker.length) {
        const links = data.picker.map((p, i) => `<a class="dv-dl-link" href="${p.url}" target="_blank" rel="noopener">Elemento ${i + 1}</a>`).join('');
        showResult(`<strong>Se encontraron ${data.picker.length} archivos en ${info.name}:</strong><br/>${links}`);
      } else {
        throw new Error((data && (data.error || data.detail || (data.error && data.error.code))) || 'El servidor no devolvió un enlace descargable');
      }
    } catch (err) {
      showResult(`
        <strong>El motor en la nube no pudo resolver este enlace:</strong> ${String(err.message || err)}<br/>
        Puedes usar el comando <b>yt-dlp</b> de la derecha (funciona en más de 1.000 sitios) o revisar tu servidor en la configuración de abajo.
      `);
    }
  }

  async function saveAndTestApi() {
    const val = $('dvApiUrl').value.trim().replace(/\/+$/, '');
    localStorage.setItem(API_STORAGE_KEY, val);
    if (!val) {
      $('dvServerBadge').textContent = 'Sin servidor configurado';
      $('dvServerMsg').textContent = 'Servidor borrado. Queda activo modo enlaces directos + generador yt-dlp.';
      return;
    }
    $('dvServerMsg').textContent = 'Probando conexión...';
    const t0 = performance.now();
    try {
      const r = await fetch(val + '/health', { method: 'GET' }).catch(() => fetch(val + '/', { method: 'GET' }));
      const ms = Math.round(performance.now() - t0);
      if (r && r.ok) {
        $('dvServerBadge').textContent = `Conectado (${ms} ms)`;
        $('dvServerMsg').textContent = `Servidor activo y respondiendo en ${ms} ms.`;
        showToast('Motor de descarga conectado');
      } else {
        throw new Error('HTTP ' + (r ? r.status : 'sin respuesta'));
      }
    } catch (e) {
      $('dvServerBadge').textContent = 'Guardado (verificar CORS)';
      $('dvServerMsg').textContent = 'Guardado, pero la prueba devolvió: ' + String(e.message || e);
    }
  }

  // Eventos
  $('dvUrl').addEventListener('input', syncPlatformUi);
  ['dvMode', 'dvFormat', 'dvQuality', 'dvNoWatermark', 'dvSubs'].forEach((id) => {
    $(id).addEventListener('change', buildYtDlpCommand);
  });
  $('btnPaste').addEventListener('click', async () => {
    try {
      const txt = await navigator.clipboard.readText();
      if (txt) { $('dvUrl').value = txt.trim(); syncPlatformUi(); showToast('Enlace pegado'); }
    } catch (_) { showToast('Pega el enlace manualmente con Ctrl+V'); }
  });
  $('btnClear').addEventListener('click', () => {
    $('dvUrl').value = '';
    $('dvResult').hidden = true;
    syncPlatformUi();
  });
  $('btnDownload').addEventListener('click', runDownload);
  $('btnCopyCmd').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(buildYtDlpCommand()); showToast('Comando yt-dlp copiado'); }
    catch (_) { showToast('Selecciona y copia el comando'); }
  });
  $('btnSaveApi').addEventListener('click', saveAndTestApi);

  // Inicio
  const savedApi = localStorage.getItem(API_STORAGE_KEY) || '';
  if (savedApi) {
    $('dvApiUrl').value = savedApi;
    $('dvServerBadge').textContent = 'Configurado';
  }
  syncPlatformUi();
  renderHistory();
  window.addEventListener('resize', postHeight);
})();
