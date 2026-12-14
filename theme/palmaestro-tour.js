/**
 * Pa´l Maestro · Motor de Tutoriales Guiados + Grabador Demo Cine (estilo Screen Studio)
 * - Tours esenciales siempre al día (apuntan a controles reales de cada app).
 * - Modo Cine: cursor vectorial animado con pulso de clic + zoom suave de cámara al elemento activo.
 * - Grabación directa en navegador (getDisplayMedia + MediaRecorder WebM) sin instalar nada.
 */
(() => {
  'use strict';
  if (window.__PM_TOUR_LOADED__) return;
  window.__PM_TOUR_LOADED__ = true;

  const TOURS = {
    cubicacion: [
      { sel: '[data-tour="tabs"]', title: '7 módulos de cubicación en Chile', body: 'Cambia entre Pintura, Cerámicos, Hormigón IDIEM 25 kg, Enfierradura SVG, Metalcon, Techos/Cubiertas y Conversor en un clic.' },
      { sel: '[data-tour="paint-surfaces"]', title: 'Carga tus muros y descuenta vanos', body: 'Agrega todos los muros o cielos que necesites y descuenta puertas y ventanas automáticamente.' },
      { sel: '[data-tour="paint-result"]', title: 'Compra óptima en Chile y WhatsApp', body: 'Te calcula litros exactos, combinación de tinetas/galones y un botón para mandar el resumen a obra.' },
      { sel: '#tabBtnCeramicos', title: 'Pasa a Cerámicos y Porcelanato', body: 'Trae tus mismos muros desde Pintura y calcula cajas, adhesivo de 25 kg, llana dentada y fragüe.', click: true },
      { sel: '[data-tour="tile-result"]', title: 'Cajas, adhesivo y fragüe exactos', body: 'Te indica si necesitas adhesivo flexible C2, doble encolado y separadores según el formato elegido.' },
      { sel: '#tabBtnHormigon', title: 'Pasa a Hormigón IDIEM (NCh 170)', body: 'Haz clic en Hormigón para dosificar G15–G30 o morteros con sacos de 25 kg.', click: true },
      { sel: '[data-tour="concrete-mode"]', title: 'Modo Obra o Modo Técnico IDIEM', body: 'Alterna entre carretillas/baldes/receta por 1 saco (terreno) y tabla técnica kg/m³ con razón a/c.', click: false }
    ],
    tarifario: [
      { sel: '[data-tour="tm-filters"]', title: 'Ajusta zona, modalidad y boleta', body: 'Elige Solo Mano de Obra o Todo Costo, tu zona de Chile, nivel de terminación y si cotizas trato neto, boleta o empresa.' },
      { sel: '[data-tour="tm-list"]', title: 'Suma partidas a tu presupuesto', body: 'Revisa qué incluye cada partida y toca "+ Cotizar" para llevar los metros a tu presupuesto en vivo.' },
      { sel: '[data-tour="tm-quote"]', title: 'Copia a WhatsApp o baja tu Excel', body: 'Edita cantidades y precios unitarios a tu pinta y descarga tu presupuesto o el Tarifario Completo en Excel (.xls) con fórmulas.' }
    ],
    glosario: [
      { sel: '[data-tour="gl-search"]', title: 'Busca cómo se pide en ferretería', body: 'Filtra por categoría o escribe cualquier material (Volcanita, Metalcon, Zinc 5V, Tarugo, Adhesivo C2) para ver su ficha.' },
      { sel: '[data-tour="gl-cards"]', title: 'Norma NCh, precio y error a evitar', body: 'Cada ficha incluye formato chileno, rango CLP, consejo para no botar plata en obra y botón directo a la calculadora.' }
    ],
    dimensionador: [
      { sel: '[data-tour="board-cfg"]', title: 'Elige tu plancha y sierra', body: 'Selecciona Melamina 183×250, Terciado/OSB 122×244 o Yeso-Cartón 120×240, grosor de sierra y si quieres respetar veta.' },
      { sel: '[data-tour="pieces-box"]', title: 'Agrega tus piezas y tapacantos', body: 'Ingresa largo, ancho, cantidad y marca los lados (L1, L2, A1, A2) que llevan tapacanto.' },
      { sel: '[data-tour="cut-result"]', title: 'Planos SVG 2D y lista barraca', body: 'Obtén el plano visual de cada plancha, % de aprovechamiento, metros de tapacanto y copia la lista lista para la barraca.' }
    ],
    descargador: [
      { sel: '[data-tour="url-box"]', title: 'Pega cualquier enlace público', body: 'Acepta TikTok, Instagram, YouTube, X, Facebook, Vimeo, Reddit, SoundCloud o archivos directos.' },
      { sel: '[data-tour="format-box"]', title: 'Elige Video o Solo Audio', body: 'Cambia en un toque entre Video (MP4/WebM) o Solo Audio (MP3, M4A, WAV, OGG).' },
      { sel: '[data-tour="download-btn"]', title: 'Busca y descarga en 1 clic', body: 'Verás la miniatura y el título al instante, con un botón directo para guardar sin anuncios.' },
      { sel: '[data-tour="pro-panel"]', title: 'Sin popups + Ya Nomáh', body: 'Si después quieres recortar o cambiar el formato de tu archivo, abre Ya Nomáh directo desde acá.' }
    ],
    'pal-sub': [
      { sel: '.ps-header', title: 'Pa´l Sub: subtítulos sin marca de agua', body: 'Genera subtítulos palabra por palabra directo en tu navegador, ideal para Reels y TikToks.' },
      { sel: '#btnDemo, .ps-dropzone, input[type="file"]', title: 'Carga tu video o prueba la demo', body: 'Arrastra tu MP4/MOV vertical o toca Demo para probar los estilos tipográficos al instante.' },
      { sel: '.ps-col-left .ps-card:nth-of-type(2), .ps-presets-bar, main', title: 'Ajusta estilo, color y altura', body: 'Arrastra los subtítulos directamente sobre el video y elige fuente, contorno y resaltado.' },
      { sel: '.ps-card-export, #btnExpFull', title: 'Exporta en MP4, Overlay, SRT o ASS', body: 'Descarga el video quemado o el overlay transparente listo para CapCut y Premiere.' }
    ],
    'pal-cuadro': [
      { sel: '.ea-header', title: 'Pa´l Cuadro · 300 DPI para imprimir', body: 'Diseña pósters A5/A4/A3, placas reproductor y llaveros doble cara listos para imprenta.' },
      { sel: '.ea-tabs, [role="tablist"], nav', title: 'Escoge tu formato', body: 'Alterna entre Póster musical/cine, Placa estilo reproductor o Llavero con código QR.' },
      { sel: 'input[type="file"], .ea-form, form', title: 'Personaliza foto, textos y QR', body: 'Sube tu foto o busca portada, edita título y pega tu enlace de Spotify/IMDb para el QR.' },
      { sel: 'canvas, .ea-preview', title: 'Vista en vivo y descarga 300 DPI', body: 'Revisa el resultado exacto y descarga en PNG o PDF de alta resolución gratis.' }
    ],
    'ya-nomah': [
      { sel: '.yn-header', title: 'Ya Nomáh · Conversor 100% local', body: 'Tus archivos nunca salen de tu computador: todo se procesa dentro del navegador.' },
      { sel: '.yn-tabs, [role="tablist"], nav', title: 'Elige categoría de archivo', body: 'Imágenes, PDF, OCR para escaneos, Word/Excel, Audio, Video y paquetes ZIP.' },
      { sel: '.yn-dropzone, input[type="file"], main', title: 'Arrastra tus archivos y convierte', body: 'Selecciona el formato de salida y descarga en segundos sin límites ni marcas de agua.' }
    ],
    'meson-grafico': [
      { sel: '#root', title: 'El Mesón Gráfico · Estudio en navegador', body: 'Arma láminas tipo prensa, tarjetas Win95, stickers troquelados y recortes sin fondo.' },
      { sel: 'header, nav, [role="tablist"], #root > div', title: 'Explora los módulos creativos', body: 'Usa las herramientas superiores para cambiar entre prensa, stickers, tipografía viva y quita-fondos.' },
      { sel: 'canvas, main, #root', title: 'Edita en vivo y exporta PNG', body: 'Personaliza colores, bordes y sombras estilo Pa´l Maestro y descarga tu pieza lista para redes.' }
    ],
    'cachai-o-no': [
      { sel: '.top-header, header, h1', title: '¿Cachai o no? · Pregunta diaria', body: 'Cada día se desbloquea una pregunta real de normativa chilena, ferretería, mitos o errores en obra.' },
      { sel: '#dailyStage, .quiz-stage', title: 'Responde la Pregunta del Día', body: 'Marca tu alternativa para ver la explicación verificada y la norma chilena exacta.' },
      { sel: '.nav-tabs, .wheel-wrap', title: 'Gira la ruleta y sube de rango', body: 'Practica en el modo Ruleta con las 6 categorías y comparte tu puntaje con otros maestros.' }
    ]
  };

  function detectAppKey() {
    const trig = document.querySelector('[data-tour-trigger]');
    if (trig && trig.dataset.tourTrigger && TOURS[trig.dataset.tourTrigger]) return trig.dataset.tourTrigger;
    const p = location.pathname.toLowerCase();
    for (const k of Object.keys(TOURS)) {
      if (p.includes(k)) return k;
    }
    return 'cubicacion';
  }

  function injectStyles() {
    if (document.getElementById('pm-tour-styles')) return;
    const st = document.createElement('style');
    st.id = 'pm-tour-styles';
    st.textContent = `
      .pm-tour-fab {
        position: fixed; right: 16px; bottom: 16px; z-index: 9990;
        display: inline-flex; align-items: center; gap: 6px;
        border: 2.5px solid #1F2536; background: #FFD000; color: #1F2536;
        border-radius: 999px; padding: 9px 15px; font-family: 'Allo', system-ui, sans-serif;
        font-weight: 900; font-size: 13px; cursor: pointer;
        box-shadow: 4px 4px 0 #1F2536; transition: transform .15s;
      }
      .pm-tour-fab:hover { transform: translate(-1px, -1px); }
      .pm-tour-backdrop {
        position: fixed; inset: 0; z-index: 9991; background: rgba(15, 23, 42, 0.48);
        pointer-events: auto; transition: opacity .25s;
      }
      .pm-tour-spot {
        position: fixed; z-index: 9992; pointer-events: none;
        border: 3.5px solid #FFD000; border-radius: 16px;
        box-shadow: 0 0 0 9999px rgba(15, 23, 42, 0.52), 0 0 24px rgba(255, 208, 0, 0.65);
        transition: top .45s cubic-bezier(.22,1,.36,1), left .45s cubic-bezier(.22,1,.36,1), width .45s cubic-bezier(.22,1,.36,1), height .45s cubic-bezier(.22,1,.36,1);
      }
      .pm-tour-card {
        position: fixed; z-index: 9995; width: min(360px, calc(100vw - 24px));
        background: #FFF8EE; color: #1F2536; border: 2.5px solid #1F2536;
        border-radius: 18px; box-shadow: 6px 6px 0 #1F2536; padding: 15px 16px;
        font-family: 'Allo', system-ui, sans-serif;
        transition: top .38s cubic-bezier(.22,1,.36,1), left .38s cubic-bezier(.22,1,.36,1);
      }
      .pm-tour-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; }
      .pm-tour-step {
        display: inline-block; padding: 3px 9px; border-radius: 999px;
        background: #FFD000; border: 2px solid #1F2536; font-size: 11px; font-weight: 900; text-transform: uppercase;
      }
      .pm-tour-close {
        border: 2px solid #1F2536; background: #FFFFFF; color: #1F2536;
        border-radius: 8px; width: 28px; height: 28px; font-weight: 900; cursor: pointer;
      }
      .pm-tour-title { margin: 4px 0 6px; font-size: 16.5px; font-weight: 900; line-height: 1.2; }
      .pm-tour-body { margin: 0 0 12px; font-size: 13px; line-height: 1.48; color: #334155; }
      .pm-tour-btns { display: flex; gap: 7px; flex-wrap: wrap; }
      .pm-tour-btn {
        flex: 1; border: 2px solid #1F2536; background: #FFFFFF; color: #1F2536;
        border-radius: 10px; padding: 8px 10px; font-family: inherit;
        font-weight: 900; font-size: 12.5px; cursor: pointer; box-shadow: 2px 2px 0 #1F2536;
      }
      .pm-tour-btn-pri { background: #1C2754; color: #FFFFFF; }
      .pm-tour-btn-cine {
        width: 100%; margin-top: 8px; border: 2px solid #1F2536;
        background: #C92325; color: #FFFFFF; border-radius: 10px; padding: 8px 10px;
        font-family: inherit; font-weight: 900; font-size: 12px; cursor: pointer;
        box-shadow: 2px 2px 0 #1F2536;
      }
      .pm-tour-cursor {
        position: fixed; z-index: 9999; width: 28px; height: 28px; pointer-events: none;
        transition: transform .65s cubic-bezier(.22,1,.36,1);
        filter: drop-shadow(0 4px 6px rgba(0,0,0,0.4));
      }
      .pm-tour-ripple {
        position: fixed; z-index: 9998; width: 18px; height: 18px; border-radius: 50%;
        border: 3px solid #FF5A1F; pointer-events: none;
        transform: translate(-50%, -50%) scale(0.4); opacity: 1;
        animation: pmRipple .55s ease-out forwards;
      }
      @keyframes pmRipple {
        to { transform: translate(-50%, -50%) scale(3.2); opacity: 0; }
      }
      body.pm-cine-active {
        transition: transform .7s cubic-bezier(.22,1,.36,1);
        will-change: transform;
      }
    `;
    document.head.appendChild(st);
  }

  let activeSteps = [];
  let stepIdx = 0;
  let els = {};
  let cineRunning = false;
  let recorder = null;
  let recChunks = [];
  let recStream = null;

  function findEl(sel) {
    if (!sel) return null;
    for (const part of sel.split(',')) {
      const node = document.querySelector(part.trim());
      if (node && node.offsetParent !== null) return node;
    }
    return document.querySelector(sel.split(',')[0].trim());
  }

  function clearZoom() {
    document.body.classList.remove('pm-cine-active');
    document.body.style.transform = '';
    document.body.style.transformOrigin = '';
  }

  function applyCineZoom(rect) {
    if (window.innerWidth < 720) return; // En móvil mantiene encuadre limpio sin recortar
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    document.body.classList.add('pm-cine-active');
    document.body.style.transformOrigin = `${Math.round(cx)}px ${Math.round(cy)}px`;
    document.body.style.transform = 'scale(1.08)';
  }

  function spawnRipple(x, y) {
    const r = document.createElement('div');
    r.className = 'pm-tour-ripple';
    r.style.left = x + 'px';
    r.style.top = y + 'px';
    document.body.appendChild(r);
    setTimeout(() => r.remove(), 600);
  }

  function positionCard(rect) {
    const card = els.card;
    if (!card) return;
    const cw = Math.min(360, window.innerWidth - 24);
    const ch = card.offsetHeight || 210;
    let top = rect.bottom + 14;
    if (top + ch > window.innerHeight - 12) top = Math.max(12, rect.top - ch - 14);
    let left = Math.max(12, Math.min(window.innerWidth - cw - 12, rect.left + (rect.width - cw) / 2));
    card.style.top = top + 'px';
    card.style.left = left + 'px';
  }

  function renderStep(useCineZoom) {
    const step = activeSteps[stepIdx];
    if (!step) { stopTour(); return; }
    const target = findEl(step.sel);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => {
      const rect = target
        ? target.getBoundingClientRect()
        : { top: window.innerHeight * 0.25, left: window.innerWidth * 0.2, width: window.innerWidth * 0.6, height: 140, bottom: window.innerHeight * 0.25 + 140 };
      const pad = 6;
      els.spot.style.top = Math.max(4, rect.top - pad) + 'px';
      els.spot.style.left = Math.max(4, rect.left - pad) + 'px';
      els.spot.style.width = Math.min(window.innerWidth - 8, rect.width + pad * 2) + 'px';
      els.spot.style.height = Math.min(window.innerHeight - 8, rect.height + pad * 2) + 'px';

      els.stepLbl.textContent = `Paso ${stepIdx + 1} de ${activeSteps.length}`;
      els.title.textContent = step.title;
      els.body.textContent = step.body;
      els.btnPrev.disabled = stepIdx === 0;
      els.btnNext.textContent = stepIdx === activeSteps.length - 1 ? 'Terminar' : 'Siguiente →';
      positionCard(rect);

      if (useCineZoom) {
        applyCineZoom(rect);
        if (els.cursor) {
          const cx = Math.round(rect.left + rect.width * 0.52);
          const cy = Math.round(rect.top + rect.height * 0.45);
          els.cursor.style.transform = `translate(${cx}px, ${cy}px)`;
          setTimeout(() => spawnRipple(cx, cy), 620);
        }
      }
      if (step.click && target) {
        setTimeout(() => { try { target.click(); } catch (_) {} }, useCineZoom ? 680 : 120);
      }
    }, 260);
  }

  function stopRecordingIfActive() {
    if (recorder && recorder.state !== 'inactive') {
      try { recorder.stop(); } catch (_) {}
    }
    if (recStream) {
      recStream.getTracks().forEach((t) => t.stop());
      recStream = null;
    }
  }

  function stopTour() {
    cineRunning = false;
    clearZoom();
    stopRecordingIfActive();
    Object.values(els).forEach((el) => { if (el && el.remove && el.dataset && el.dataset.pmTourNode) el.remove(); });
    els = {};
    document.removeEventListener('keydown', onKey);
  }

  function onKey(e) {
    if (e.key === 'Escape') stopTour();
    else if (e.key === 'ArrowRight') nextStep();
    else if (e.key === 'ArrowLeft' && stepIdx > 0) { stepIdx--; renderStep(false); }
  }

  function nextStep() {
    if (stepIdx < activeSteps.length - 1) {
      stepIdx++;
      renderStep(false);
    } else {
      stopTour();
    }
  }

  async function runCineDemo(withRecord) {
    if (cineRunning) return;
    cineRunning = true;
    recChunks = [];

    if (withRecord && navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia && window.MediaRecorder) {
      try {
        recStream = await navigator.mediaDevices.getDisplayMedia({
          video: { frameRate: 30, displaySurface: 'browser' },
          audio: false
        });
        const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm';
        recorder = new MediaRecorder(recStream, { mimeType: mime, videoBitsPerSecond: 6000000 });
        recorder.ondataavailable = (ev) => { if (ev.data && ev.data.size) recChunks.push(ev.data); };
        recorder.onstop = () => {
          if (!recChunks.length) return;
          const blob = new Blob(recChunks, { type: 'video/webm' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = `tutorial_${detectAppKey()}_palmaestro.webm`;
          a.click();
        };
        recorder.start();
      } catch (_) {
        // Usuario canceló compartir pestaña: corre igual la demo visual sin grabar
      }
    }

    // Cursor vectorial estilo After Effects / Screen Studio
    const cur = document.createElement('div');
    cur.className = 'pm-tour-cursor';
    cur.dataset.pmTourNode = '1';
    cur.innerHTML = `<svg width="28" height="28" viewBox="0 0 24 24"><path d="M4 3l7.2 18 2.4-6.4L20 12.2 4 3z" fill="#FFD000" stroke="#1F2536" stroke-width="2" stroke-linejoin="round"/></svg>`;
    cur.style.top = '0px'; cur.style.left = '0px';
    cur.style.transform = `translate(${Math.round(window.innerWidth / 2)}px, ${Math.round(window.innerHeight / 2)}px)`;
    document.body.appendChild(cur);
    els.cursor = cur;

    for (let i = 0; i < activeSteps.length; i++) {
      if (!cineRunning) break;
      stepIdx = i;
      renderStep(true);
      await new Promise((r) => setTimeout(r, 3000));
    }
    clearZoom();
    await new Promise((r) => setTimeout(r, 450));
    stopTour();
  }

  function startTour(appKey) {
    stopTour();
    injectStyles();
    const key = appKey && TOURS[appKey] ? appKey : detectAppKey();
    activeSteps = TOURS[key] || TOURS.cubicacion;
    stepIdx = 0;

    const spot = document.createElement('div');
    spot.className = 'pm-tour-spot';
    spot.dataset.pmTourNode = '1';
    document.body.appendChild(spot);

    const card = document.createElement('div');
    card.className = 'pm-tour-card';
    card.dataset.pmTourNode = '1';
    card.innerHTML = `
      <div class="pm-tour-head">
        <span class="pm-tour-step" id="pmTourStepLbl">Paso 1</span>
        <button type="button" class="pm-tour-close" id="pmTourClose" aria-label="Cerrar guía">&times;</button>
      </div>
      <h3 class="pm-tour-title" id="pmTourTitle"></h3>
      <p class="pm-tour-body" id="pmTourBody"></p>
      <div class="pm-tour-btns">
        <button type="button" class="pm-tour-btn" id="pmTourPrev">← Anterior</button>
        <button type="button" class="pm-tour-btn pm-tour-btn-pri" id="pmTourNext">Siguiente →</button>
      </div>
      <button type="button" class="pm-tour-btn-cine" id="pmTourCine">Grabar Demo Cine (cursor + zoom · WebM)</button>
    `;
    document.body.appendChild(card);

    els = {
      spot,
      card,
      stepLbl: card.querySelector('#pmTourStepLbl'),
      title: card.querySelector('#pmTourTitle'),
      body: card.querySelector('#pmTourBody'),
      btnPrev: card.querySelector('#pmTourPrev'),
      btnNext: card.querySelector('#pmTourNext'),
      btnClose: card.querySelector('#pmTourClose'),
      btnCine: card.querySelector('#pmTourCine')
    };

    els.btnClose.onclick = stopTour;
    els.btnPrev.onclick = () => { if (stepIdx > 0) { stepIdx--; renderStep(false); } };
    els.btnNext.onclick = nextStep;
    els.btnCine.onclick = () => runCineDemo(true);
    document.addEventListener('keydown', onKey);
    renderStep(false);
  }

  function init() {
    injectStyles();
    const triggers = document.querySelectorAll('[data-tour-trigger]');
    if (triggers.length) {
      triggers.forEach((btn) => {
        btn.addEventListener('click', () => startTour(btn.dataset.tourTrigger));
      });
    } else {
      const fab = document.createElement('button');
      fab.type = 'button';
      fab.className = 'pm-tour-fab';
      fab.id = 'pmTourFab';
      fab.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> Guía`;
      fab.addEventListener('click', () => startTour(detectAppKey()));
      document.body.appendChild(fab);
    }
  }

  window.PMTour = { start: startTour, stop: stopTour, cine: runCineDemo };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
