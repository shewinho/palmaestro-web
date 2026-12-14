(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);

  const TOOLS = [
    {
      id: 'cubicacion',
      cat: 'chasquilla',
      name: 'Cubicación Maestra',
      desc: '7 módulos de obra: Pintura, Cerámicos, Hormigón IDIEM 25 kg, Enfierradura SVG, Metalcon, Techos/Cubiertas y Conversor.',
      badge: '7 en 1 · Offline',
      accent: '#38BDF8',
      src: '../apps/cubicacion/index.html',
      external: 'https://www.palmaestro.xyz/p/cubicacion.html',
      featured: true,
      keywords: 'pintura litros galones tinetas ceramica porcelanato cajas adhesivo fragüe hormigon mortero cemento 25 kg idiem nch 170 radier fierro enfierradura estribos alambre metalcon tabique techo zinc 5v teja asfaltica policarbonato conversor pulgadas'
    },
    {
      id: 'descargador',
      cat: 'creadores',
      name: 'Descargador Maestro',
      desc: 'Baja videos y audios en MP4, WebM, MP3, WAV o M4A desde TikTok, Instagram, YouTube, X y más sin anuncios.',
      badge: '1 Clic',
      accent: '#FF5A1F',
      src: '../apps/descargador/index.html',
      external: 'https://www.palmaestro.xyz/p/descargar-videos-gratis.html',
      featured: true,
      keywords: 'descargar video mp4 mp3 wav audio tiktok instagram youtube reels'
    },
    {
      id: 'meson-grafico',
      cat: 'creadores',
      name: 'El Mesón Gráfico',
      desc: 'Estudio gráfico gratis: láminas estilo prensa, tarjetas Win95, stickers troquelados y recortes sin fondo.',
      badge: 'Estudio',
      accent: '#FF5A1F',
      src: '../apps/meson-grafico/index.html',
      external: 'https://www.palmaestro.xyz/p/meson-grafico.html',
      featured: true,
      keywords: 'diseño grafica prensa stickers win95 quitar fondo png'
    },
    {
      id: 'pal-sub',
      cat: 'creadores',
      name: 'Pa´l Sub',
      desc: 'Subtítulos palabra por palabra gratis sin marca de agua: MP4, Overlay para CapCut/Premiere, SRT y ASS.',
      badge: 'Subtítulos',
      accent: '#C92325',
      src: '../apps/pal-sub/index.html',
      external: 'https://www.palmaestro.xyz/p/pal-sub.html',
      featured: true,
      keywords: 'subtitulos reels tiktok capcut premiere srt ass video'
    },
    {
      id: 'pal-cuadro',
      cat: 'creadores',
      name: 'Pa´l Cuadro',
      desc: 'Pósters A5/A4/A3, placas reproductor y llaveros doble cara en 300 DPI con código QR personalizado.',
      badge: '300 DPI',
      accent: '#38BDF8',
      src: '../apps/pal-cuadro/index.html',
      external: 'https://www.palmaestro.xyz/p/pal-cuadro.html',
      featured: false,
      keywords: 'poster cuadro llavero 300 dpi spotify qr musica peliculas'
    },
    {
      id: 'ya-nomah',
      cat: 'creadores',
      name: 'Ya Nomáh',
      desc: 'Conversor universal 100% local en tu equipo: fotos, PDF, OCR, Word, Excel, audio, video y ZIP.',
      badge: 'Sin nube',
      accent: '#22C55E',
      src: '../apps/ya-nomah/index.html',
      external: 'https://www.palmaestro.xyz/p/ya-nomah.html',
      featured: true,
      keywords: 'convertir pdf ocr word excel zip audio video imagen compresor'
    },
    {
      id: 'dimensionador',
      cat: 'chasquilla',
      name: 'Dimensionador Maestro',
      desc: 'Optimizador 2D de cortes en planchas (melamina 183×250, terciado/OSB 122×244, yeso-cartón) con plano SVG y tapacanto.',
      badge: 'Offline OK',
      accent: '#22C55E',
      src: '../apps/dimensionador/index.html',
      external: 'https://www.palmaestro.xyz/p/dimensionador.html',
      featured: true,
      keywords: 'madera melamina terciado osb yeso carton internit plancha cortes dimensionador barraca tapacanto muebletron'
    },
    {
      id: 'tarifario',
      cat: 'chasquilla',
      name: 'Tarifario Maestro 2027',
      desc: 'Precios reales por m² en Chile (Mano de Obra y Todo Costo), armador de presupuesto y planillas Excel con fórmulas gratis.',
      badge: 'Excel Gratis',
      accent: '#FFD000',
      src: '../apps/tarifario/index.html',
      external: 'https://www.palmaestro.xyz/p/tarifario.html',
      featured: true,
      keywords: 'tarifario precios cuanto cobrar m2 mano de obra presupuesto excel chile pintura ceramica tabique radier techumbre'
    },
    {
      id: 'glosario',
      cat: 'chasquilla',
      name: 'Glosario y Fichas Chile',
      desc: '24 fichas técnicas de materiales en Chile: cómo pedirlos en ferretería, formatos, normas NCh, precios ref. y tips de obra.',
      badge: 'Offline OK',
      accent: '#38BDF8',
      src: '../apps/glosario/index.html',
      external: 'https://www.palmaestro.xyz/p/glosario.html',
      featured: false,
      keywords: 'glosario fichas tecnicas materiales chile volcanita metalcon zinc cemento 25kg osb terciado tarugo adhesivo nch'
    },
    {
      id: 'excels',
      cat: 'chasquilla',
      name: 'Excels Útiles de Obra',
      desc: 'Planillas probadas en terreno para ordenar presupuestos, cubicaciones y avances.',
      badge: 'Planillas',
      accent: '#FFD000',
      src: '',
      external: 'https://www.palmaestro.xyz/p/utilidades-pamaestro.html',
      featured: false,
      keywords: 'excel planilla presupuesto costos materiales obra'
    }
  ];

  const ICONS = {
    cubicacion: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
    descargador: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    'meson-grafico': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    'pal-sub': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="M6 12h4"/><path d="M14 12h4"/><path d="M6 16h8"/></svg>',
    'pal-cuadro': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><rect x="3" y="3" width="18" height="18" rx="2.5"/><rect x="7" y="7" width="10" height="7" rx="1"/></svg>',
    'ya-nomah': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/></svg>',
    dimensionador: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M21.3 8.7L8.7 21.3c-1 1-2.5 1-3.4 0l-2.6-2.6c-1-1-1-2.5 0-3.4L15.3 2.7c1-1 2.5-1 3.4 0l2.6 2.6c1 1 1 2.5 0 3.4Z"/></svg>',
    tarifario: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M12 8v8"/><path d="M9.5 10.5c0-1.1 1.1-1.8 2.5-1.8s2.5.7 2.5 1.8-1 1.5-2.5 1.8-2.5.7-2.5 1.8 1.1 1.8 2.5 1.8 2.5-.7 2.5-1.8"/></svg>',
    glosario: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    excels: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>'
  };

  let deferredPrompt = null;
  let toastTimer = null;

  function showToast(msg) {
    const t = $('pmaToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function cardHtml(t) {
    const fg = (t.accent === '#FF5A1F' || t.accent === '#C92325') ? '#FFFFFF' : '#1F2536';
    return `
      <button type="button" class="pma-tool-card" data-open-tool="${esc(t.id)}">
        <div class="pma-tool-top">
          <div class="pma-tool-ico" style="background:${t.accent};color:${fg};">${ICONS[t.id] || ICONS.cubicacion}</div>
          <span class="pma-tool-badge" style="background:${t.accent};color:${fg};">${esc(t.badge)}</span>
        </div>
        <h3>${esc(t.name)}</h3>
        <p>${esc(t.desc)}</p>
        <div class="pma-tool-foot">
          <span>${t.src ? 'Abrir en la app' : 'Abrir en palmaestro.xyz'}</span>
          <span>→</span>
        </div>
      </button>
    `;
  }

  function bindToolCards(root) {
    (root || document).querySelectorAll('[data-open-tool]').forEach((btn) => {
      btn.addEventListener('click', () => openTool(btn.dataset.openTool));
    });
  }

  function renderToolLists() {
    $('pmaQuickGrid').innerHTML = TOOLS.filter((t) => t.featured).map(cardHtml).join('');
    $('pmaChasquillaGrid').innerHTML = TOOLS.filter((t) => t.cat === 'chasquilla').map(cardHtml).join('');
    $('pmaCreadoresGrid').innerHTML = TOOLS.filter((t) => t.cat === 'creadores').map(cardHtml).join('');
    bindToolCards($('pmaMain'));
  }

  // ==================== NAVEGACIÓN + VISOR DE HERRAMIENTA ====================
  function setTab(tabName, updateHash = true) {
    closeToolStage(false);
    document.querySelectorAll('.pma-view').forEach((v) => {
      const show = v.id === 'view-' + tabName;
      v.classList.toggle('active', show);
      v.hidden = !show;
    });
    document.querySelectorAll('.pma-nav-item').forEach((b) => {
      b.classList.toggle('active', b.dataset.nav === tabName);
    });
    if (tabName === 'cachai' && !$('frameCachai').src) {
      $('frameCachai').src = '../apps/cachai-o-no.html';
    }
    if (tabName === 'ferre' && !$('frameFerre').src) {
      $('frameFerre').src = '../apps/ferre-de-julio.html';
    }
    if (updateHash) location.hash = 'tab/' + tabName;
    window.scrollTo(0, 0);
  }

  function openTool(id, updateHash = true) {
    const t = TOOLS.find((x) => x.id === id);
    if (!t) return;
    if (!t.src) {
      window.open(t.external, '_blank', 'noopener');
      return;
    }
    $('pmaToolTitle').textContent = t.name;
    $('pmaToolExt').href = t.external;
    $('pmaToolFrame').src = t.src;
    $('pmaToolStage').hidden = false;
    if (updateHash) location.hash = 'tool/' + t.id;
  }

  function closeToolStage(updateHash = true) {
    if ($('pmaToolStage').hidden) return;
    $('pmaToolStage').hidden = true;
    $('pmaToolFrame').src = 'about:blank';
    if (updateHash && location.hash.startsWith('#tool/')) {
      history.back();
    }
  }

  document.querySelectorAll('[data-nav]').forEach((b) => {
    b.addEventListener('click', () => setTab(b.dataset.nav));
  });
  $('btnToolBack').addEventListener('click', () => {
    $('pmaToolStage').hidden = true;
    $('pmaToolFrame').src = 'about:blank';
    if (location.hash.startsWith('#tool/')) location.hash = 'tab/inicio';
  });

  function applyHashRoute() {
    const h = (location.hash || '').replace(/^#/, '');
    if (h.startsWith('tool/')) {
      openTool(h.slice(5), false);
    } else if (h.startsWith('tab/')) {
      setTab(h.slice(4), false);
    } else {
      closeToolStage(false);
    }
  }
  window.addEventListener('hashchange', applyHashRoute);

  // ==================== BUSCADOR RÁPIDO ====================
  $('pmaSearch').addEventListener('input', () => {
    const q = $('pmaSearch').value.trim().toLowerCase();
    const box = $('pmaSearchResults');
    if (!q) { box.hidden = true; box.innerHTML = ''; return; }
    const hits = TOOLS.filter((t) =>
      t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q) || t.keywords.includes(q)
    );
    box.hidden = false;
    box.innerHTML = hits.length
      ? hits.map(cardHtml).join('')
      : '<div style="grid-column:1/-1;padding:12px;background:#FFFFFF;border:2px solid #1F2536;border-radius:12px;font-weight:800;font-size:13px;">No encontramos una herramienta con ese nombre.</div>';
    bindToolCards(box);
  });

  // ==================== PREGUNTA DEL DÍA ¿CACHAI O NO? ====================
  async function loadDailyQuestion() {
    try {
      const r = await fetch('../apps/cachai-o-no-data/preguntas.json');
      const data = await r.json();
      const startParts = String(data.fecha_inicio || '2026-12-01').split('-').map(Number);
      const startMs = Date.UTC(startParts[0], (startParts[1] || 12) - 1, startParts[2] || 1);
      const now = new Date();
      const todayMs = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
      const diffDays = Math.floor((todayMs - startMs) / 86400000) + 1;
      const dayNum = Math.max(1, Math.min(data.preguntas.length, diffDays));
      const q = data.preguntas.find((x) => x.dia === dayNum) || data.preguntas[0];

      $('pmaDailyBadge').textContent = `¿Cachai o no? · Día #${String(q.dia).padStart(3, '0')}`;
      $('pmaDailyQ').textContent = q.pregunta;

      const optsBox = $('pmaDailyOpts');
      optsBox.innerHTML = Object.entries(q.alternativas || {}).map(([k, v]) => `
        <button type="button" class="pma-opt-btn" data-opt="${esc(k)}"><b>${esc(k)})</b> ${esc(v)}</button>
      `).join('');

      optsBox.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = btn.dataset.opt;
          const ok = picked === q.correcta;
          optsBox.querySelectorAll('[data-opt]').forEach((b) => {
            b.disabled = true;
            if (b.dataset.opt === q.correcta) b.classList.add('ok');
            else if (b.dataset.opt === picked && !ok) b.classList.add('bad');
          });
          const exp = $('pmaDailyExp');
          exp.hidden = false;
          const ref = q.fuente ? ` · Ref: ${q.fuente.documento}${q.fuente.referencia ? ' (' + q.fuente.referencia + ')' : ''}` : '';
          exp.innerHTML = `<strong>${ok ? 'Le achuntaste, maestro.' : 'Casi — la correcta era ' + esc(q.correcta) + '.'}</strong> ${esc(q.explicacion)}${ref ? `<div style="margin-top:6px;font-size:11.5px;color:#BAE6FD;">${esc(ref)}</div>` : ''}`;
        });
      });
    } catch (_) {
      $('pmaDailyQ').textContent = 'Abre la pestaña ¿Cachai? para jugar la pregunta de hoy.';
    }
  }

  // ==================== INSTALACIÓN PWA (ANDROID + IPHONE + PC) ====================
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone) {
    $('pmaInstallBanner').hidden = true;
    $('btnInstallApp').hidden = true;
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    $('btnInstallApp').hidden = false;
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    $('pmaInstallBanner').hidden = true;
    $('btnInstallApp').hidden = true;
    showToast('App Pa´l Maestro instalada en tu equipo');
  });

  async function triggerInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (outcome === 'accepted') showToast('Instalando Pa´l Maestro...');
      return;
    }
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    $('pmaInstallSteps').innerHTML = isIOS
      ? `<p>En <strong>iPhone / iPad (Safari)</strong> instala la app en 2 toques:</p>
         <ol>
           <li>Toca el botón <strong>Compartir</strong> (cuadrado con flecha hacia arriba) en la barra inferior de Safari.</li>
           <li>Baja y toca <strong>"Agregar a pantalla de inicio"</strong> → <strong>Agregar</strong>.</li>
         </ol>`
      : `<p>En <strong>Android (Chrome / Edge)</strong> o <strong>PC</strong>:</p>
         <ol>
           <li>Toca el menú del navegador (los <strong>3 puntos</strong> arriba a la derecha o el ícono de instalar en la barra de direcciones).</li>
           <li>Elige <strong>"Instalar aplicación"</strong> o <strong>"Agregar a la pantalla principal"</strong>.</li>
         </ol>`;
    $('pmaInstallModal').hidden = false;
  }

  $('btnInstallApp').addEventListener('click', triggerInstall);
  $('btnHeroInstall').addEventListener('click', triggerInstall);
  $('btnCloseInstallModal').addEventListener('click', () => { $('pmaInstallModal').hidden = true; });
  $('pmaInstallModal').addEventListener('click', (e) => { if (e.target === $('pmaInstallModal')) $('pmaInstallModal').hidden = true; });

  // ==================== ESTADO OFFLINE + SERVICE WORKER ====================
  function updateOnlineBadge() {
    $('pmaNetStatus').textContent = navigator.onLine ? 'App Oficial · En línea' : 'Modo sin señal (Offline)';
  }
  window.addEventListener('online', updateOnlineBadge);
  window.addEventListener('offline', updateOnlineBadge);
  updateOnlineBadge();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  renderToolLists();
  loadDailyQuestion();
  applyHashRoute();
})();
