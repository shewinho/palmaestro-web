/**
 * Pa´l Maestro — Interfaz Dinámica (Blogger + GitHub Pages)
 * Carga config/palmaestro-config.json y preguntas.json para renderizar:
 * - Menú desplegable de 3 categorías + menú móvil
 * - Spotlight diario interactivo de ¿Cachai o no? (arranque 2026-12-01)
 * - Caja de Herramientas separada por categorías (Creadores, Chasquilla, Datazos)
 * - Cinta de obra, stickers clickeables, contador LED de mates y nota rápida
 */
(function () {
  const BASE_URL = window.PM_ASSETS_BASE || 'https://shewinho.github.io/palmaestro-web';

  const DEFAULT_CATEGORIES = [
    {
      id: 'creadores',
      title: 'Herramientas para Maestros Creadores',
      shortTitle: 'Maestros Creadores',
      anchor: 'creadores',
      subtitle: 'Gráfica, subtítulos, cuadros y conversores directos en tu navegador',
      accent: '#FF5A1F',
      accentText: '#FFFFFF'
    },
    {
      id: 'chasquilla',
      title: 'Herramientas para Maestros Chasquilla',
      shortTitle: 'Maestros Chasquilla',
      anchor: 'chasquilla',
      subtitle: 'Cortes de planchas, cubicaciones y planillas probadas en obra',
      accent: '#38BDF8',
      accentText: '#1F2536'
    },
    {
      id: 'datazos',
      title: 'Datazos Maestros',
      shortTitle: 'Datazos Maestros',
      anchor: 'datazos',
      subtitle: 'Normativa chilena, recomendados de ferretería y lecturas de taller',
      accent: '#FFD000',
      accentText: '#1F2536'
    }
  ];

  const FALLBACK_CONFIG = {
    campaignStartDate: '2026-12-01',
    instagramUrl: 'https://www.instagram.com/pal_maestro?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
    instagramHandle: '@pal_maestro',
    tiktokUrl: 'https://www.tiktok.com/@pal_maestro',
    communityUrl: 'https://www.palmaestro.xyz/p/unete-la-comunidad.html',
    recommendedUrl: 'https://www.palmaestro.xyz/p/la-ferre-de-julio.html',
    cachaiPageUrl: 'https://www.palmaestro.xyz/p/cachaiono.html',
    marqueeItems: [
      'MESÓN DIGITAL DE PA´L MAESTRO · HECHO EN CHILE',
      'ARRANCA ¿CACHAI O NO? · PREGUNTA DEL DÍA #001 EN PORTADA',
      'MAESTROS CREADORES · EL MESÓN GRÁFICO, PA´L SUB, PA´L CUADRO Y YA NOMÁH',
      'MAESTROS CHASQUILLA · DIMENSIONADOR DE TABLAS Y EXCELS DE OBRA',
      'DATAZOS MAESTROS · LA FERRE DE JULIO Y GUÍAS DE CONSTRUCCIÓN',
      'PLAYLIST PA´ MAESTREAR EN SPOTIFY · SÍGUENOS EN @PAL_MAESTRO'
    ],
    quickNote: {
      label: 'Nota del mesón',
      text: 'Hola maquinon@s: partimos la temporada de ¿Cachai o no? con pregunta nueva todos los días. Pasa, prueba las herramientas y si echas de menos alguna, escríbenos por @pal_maestro.'
    },
    matesBaseCount: 4821,
    categories: DEFAULT_CATEGORIES,
    tools: [
      {
        id: 'meson-grafico',
        category: 'creadores',
        title: 'El Mesón Gráfico',
        tech: 'Tarjetas Win95 · Prensa y recorte · Tipografía viva · Stickers · Quita fondos',
        description: 'Arma láminas tipo prensa, ventanas retro, stickers troquelados y recortes sin fondo directo en tu navegador.',
        url: 'https://www.palmaestro.xyz/p/meson-grafico.html',
        badge: 'Estudio',
        badgeColor: '#FF5A1F',
        badgeText: '#FFFFFF',
        theme: 'orange',
        icon: 'layers'
      },
      {
        id: 'pal-sub',
        category: 'creadores',
        title: 'Pa´l Sub',
        tech: 'Subtítulos palabra por palabra · Overlay CapCut / Premiere · MP4, SRT y ASS',
        description: 'Subtitula tus Reels y TikToks sin marca de agua, ajusta la altura arrastrando y exporta listo para editar.',
        url: 'https://www.palmaestro.xyz/p/pal-sub.html',
        badge: 'Subtítulos',
        badgeColor: '#C92325',
        badgeText: '#FFFFFF',
        theme: 'yellow',
        icon: 'subtitles'
      },
      {
        id: 'pal-cuadro',
        category: 'creadores',
        title: 'Pa´l Cuadro',
        tech: 'Pósters A5/A4/A3 · Placa Reproductor · Llaveros doble cara · QR Spotify / IMDb',
        description: 'Prepara cuadros y llaveros en 300 DPI de música, películas, series o regalos con foto propia y código QR.',
        url: 'https://www.palmaestro.xyz/p/pal-cuadro.html',
        badge: '300 DPI',
        badgeColor: '#38BDF8',
        badgeText: '#1F2536',
        theme: 'blue',
        icon: 'frame'
      },
      {
        id: 'ya-nomah',
        category: 'creadores',
        title: 'Ya Nomáh',
        tech: 'Conversor universal · Taller PDF · OCR escaneos · Docs · Audio, Video y ZIP',
        description: 'Transforma fotos, PDFs, planillas, audio y video directo en tu equipo, sin subir tus archivos a la nube.',
        url: 'https://www.palmaestro.xyz/p/ya-nomah.html',
        badge: 'Conversor',
        badgeColor: '#22C55E',
        badgeText: '#1F2536',
        theme: 'green',
        icon: 'convert'
      },
      {
        id: 'descargador',
        category: 'creadores',
        title: 'Descargador de Videos',
        tech: 'YouTube · TikTok · IG · X · MP4 / MP3 / WAV · Sin publicidad',
        description: 'Guarda videos, audios y referencias técnicas en múltiples formatos con motor verificable y sin popups.',
        url: 'https://www.palmaestro.xyz/p/descargar-videos-gratis.html',
        badge: 'Gratis',
        badgeColor: '#22C55E',
        badgeText: '#1F2536',
        theme: 'orange',
        icon: 'download'
      },
      {
        id: 'cubicacion',
        category: 'chasquilla',
        title: 'Cubicación Maestra',
        tech: 'Pintura (galones/tinetas) · Cerámicos/Porcelanato (cajas/adhesivo/fragüe) · Hormigón IDIEM 25 kg',
        description: 'Calcula pintura, cajas de cerámica/porcelanato con adhesivo y fragüe, y dosifica hormigón/mortero en Modo Obra o Modo Técnico IDIEM.',
        url: 'https://www.palmaestro.xyz/p/cubicacion.html',
        badge: 'Nuevo',
        badgeColor: '#38BDF8',
        badgeText: '#1F2536',
        theme: 'yellow',
        icon: 'chart'
      },
      {
        id: 'dimensionador',
        category: 'chasquilla',
        title: 'Dimensionador de Tablas',
        tech: 'Planchas 1,22×2,44 m · Optimización de cortes · Melamina y terciado',
        description: 'Calcula y ordena tus cortes de madera antes de ir a la barraca para aprovechar mejor cada plancha.',
        url: 'https://www.palmaestro.xyz/p/dimensionador.html',
        badge: 'Obra',
        badgeColor: '#22C55E',
        badgeText: '#1F2536',
        theme: 'blue',
        icon: 'ruler'
      },
      {
        id: 'excels',
        category: 'chasquilla',
        title: 'Excels Útiles',
        tech: 'Formato .xlsx / Google Sheets · Cubicaciones y presupuestos',
        description: 'Planillas probadas en obra para ordenar materiales, costos, rendimientos y avances de proyecto.',
        url: 'https://www.palmaestro.xyz/p/utilidades-pamaestro.html',
        badge: 'Planillas',
        badgeColor: '#FFFFFF',
        badgeText: '#1F2536',
        theme: 'green',
        icon: 'chart'
      },
      {
        id: 'cachai-o-no',
        category: 'datazos',
        title: '¿Cachai o no?',
        tech: 'Pregunta del Día · Ruleta 6 categorías · 120 preguntas de obra en Chile',
        description: 'Pon a prueba tu oficio con la pregunta diaria de normativa, ferretería y mitos, y comparte tu rango.',
        url: 'https://www.palmaestro.xyz/p/cachaiono.html',
        badge: 'Juego Diario',
        badgeColor: '#C92325',
        badgeText: '#FFFFFF',
        theme: 'yellow',
        icon: 'wheel'
      },
      {
        id: 'ferre-de-julio',
        category: 'datazos',
        title: 'La Ferre de Julio',
        tech: 'Catálogo curado · Fijaciones, herramientas y hallazgos de ferretería',
        description: 'Las herramientas y accesorios que Julio recomienda de verdad, con búsqueda rápida por palabra clave.',
        url: 'https://www.palmaestro.xyz/p/la-ferre-de-julio.html',
        badge: 'Recomendados',
        badgeColor: '#FF5A1F',
        badgeText: '#FFFFFF',
        theme: 'orange',
        icon: 'tag'
      },
      {
        id: 'articulos-meson',
        category: 'datazos',
        title: 'Artículos y Guías',
        tech: 'Lecturas técnicas · Soluciones de taller · Normativa explicada en simple',
        description: 'Notas de obra, datos constructivos y guías prácticas para resolver dudas antes de comprar o construir.',
        url: 'https://www.palmaestro.xyz/#blog',
        badge: 'Lecturas',
        badgeColor: '#38BDF8',
        badgeText: '#1F2536',
        theme: 'blue',
        icon: 'book'
      },
      {
        id: 'app-movil',
        category: 'datazos',
        title: 'App Pa´l Maestro (Celular)',
        tech: 'Gratis · Android, iPhone y PC · Modo sin señal en obra',
        description: 'Instala Pa´l Maestro en tu pantalla de inicio con Cubicación, ¿Cachai o no?, La Ferre y todas las herramientas.',
        url: 'https://shewinho.github.io/palmaestro-web/app/',
        badge: 'Instalar App',
        badgeColor: '#22C55E',
        badgeText: '#1F2536',
        theme: 'yellow',
        icon: 'download'
      }
    ],
    stickers: [
      { label: '3/4"', bg: '#FFD000', color: '#1F2536', rotate: -6, icon: 'ruler', message: 'Consejo del maestro: «Mide dos veces, corta una».' },
      { label: '80°C', bg: '#C92325', color: '#FFFFFF', rotate: 4, icon: 'flame', message: 'Agua a 80°C en la tetera, nunca hervida para el mate.' },
      { label: 'Chasquilla', bg: '#38BDF8', color: '#1F2536', rotate: -3, icon: 'wrench', message: 'Regla de oro: un buen plano evita 3 viajes a la ferretería.' }
    ]
  };

  const FALLBACK_DAY1 = {
    fecha_inicio: '2026-12-01',
    preguntas: [
      {
        id: 'NOR-001',
        dia: 1,
        categoria: 'normativa',
        dificultad: 'terminaciones',
        pregunta: '¿Qué altura mínima de piso a cielo debe tener un dormitorio o un living, medida en obra terminada?',
        alternativas: { A: '2,10 m', B: '2,30 m', C: '2,50 m' },
        correcta: 'B',
        explicacion: 'La OGUC pide 2,30 m para locales habitables. Ojo: los 2,10 m son para vías de evacuación, no para piezas.',
        fuente: { documento: 'OGUC (DS 47, versión 2-oct-2026)', referencia: 'Art. 4.1.1', pagina_pdf: 184 },
        pose_maria: { pregunta: 'senalando', respuesta: 'sonrisa' }
      }
    ]
  };

  const CACHAI_CAT_META = {
    ferreteria: { nombre: 'Ferretería', bg: '#C92325', fg: '#FFFFFF', invitado: 'julio' },
    mitos: { nombre: 'Mitos', bg: '#1C2754', fg: '#FFD000', invitado: null },
    normativa: { nombre: 'Normativa', bg: '#FFD000', fg: '#1F2536', invitado: null },
    diagnostico: { nombre: 'Mi muro', bg: '#38BDF8', fg: '#1F2536', invitado: null },
    que_compro: { nombre: '¿Qué compro?', bg: '#22C55E', fg: '#1F2536', invitado: 'julio' },
    error_obra: { nombre: 'Error en obra', bg: '#C92325', fg: '#FFFFFF', invitado: null }
  };

  const ICONS = {
    ruler: `<svg class="ico-svg ico-ruler" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/></svg>`,
    download: `<svg class="ico-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><g class="ico-dl-arrow"><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></g></svg>`,
    chart: `<svg class="ico-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line class="ico-bar-1" x1="8" y1="17" x2="8" y2="11"/><line class="ico-bar-2" x1="12" y1="17" x2="12" y2="7"/><line class="ico-bar-3" x1="16" y1="17" x2="16" y2="13"/></svg>`,
    cube: `<svg class="ico-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    money: `<svg class="ico-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="M12 8v8"/><path d="M9.5 10.5c0-1.1 1.1-1.7 2.5-1.7s2.5.6 2.5 1.7-1 1.4-2.5 1.7-2.5.6-2.5 1.7 1.1 1.7 2.5 1.7 2.5-.6 2.5-1.7"/></svg>`,
    sheet: `<svg class="ico-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="9" x2="9" y2="21"/></svg>`,
    news: `<svg class="ico-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8"/><path d="M10 10h8"/><path d="M10 14h5"/></svg>`,
    phone: `<svg class="ico-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2.5"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
    wrench: `<svg class="ico-svg ico-wrench" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    flame: `<svg class="ico-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c1 3 4 4 4 8a4 4 0 1 1-8 0c0-2 1-4 4-8Z"/></svg>`,
    tag: `<svg class="ico-svg ico-tag" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".7" fill="currentColor"/></svg>`,
    wheel: `<svg class="ico-svg ico-wrench" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/></svg>`,
    layers: `<svg class="ico-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    sparkles: `<svg class="ico-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    subtitles: `<svg class="ico-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="M6 12h4"/><path d="M14 12h4"/><path d="M6 16h8"/><path d="M17 16h1"/></svg>`,
    book: `<svg class="ico-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="9" y1="7" x2="16" y2="7"/><line x1="9" y1="11" x2="14" y2="11"/></svg>`,
    frame: `<svg class="ico-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2.5"/><rect x="6.5" y="6.5" width="11" height="8" rx="1"/><line x1="6.5" y1="17.5" x2="12.5" y2="17.5"/><circle cx="16.5" cy="17.5" r="1" fill="currentColor"/></svg>`,
    convert: `<svg class="ico-svg ico-wrench" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`
  };

  const THEME_STYLES = {
    blue: { pat: 'pat-blue-soft', icoBg: '#38BDF8', icoColor: '#1F2536' },
    orange: { pat: 'pat-orange-soft', icoBg: '#FF5A1F', icoColor: '#1F2536' },
    green: { pat: 'pat-green-soft', icoBg: '#22C55E', icoColor: '#1F2536' },
    yellow: { pat: 'pat-yellow-soft', icoBg: '#FFD000', icoColor: '#1F2536' }
  };

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function parseLocalISO(iso) {
    const parts = String(iso || '2026-12-01').split('-').map(Number);
    return new Date(parts[0] || 2026, (parts[1] || 12) - 1, parts[2] || 1);
  }

  function calcDailyDayNumber(startISO, total) {
    const start = parseLocalISO(startISO || '2026-12-01');
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diff = Math.floor((today - start) / 86400000);
    if (diff < 0) return 1;
    return (diff % (total || 120)) + 1;
  }

  function formatDayDate(startISO, dayNum) {
    const start = parseLocalISO(startISO || '2026-12-01');
    const dt = new Date(start.getFullYear(), start.getMonth(), start.getDate() + (dayNum - 1));
    return `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}/${dt.getFullYear()}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('pm-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pm-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.style.display = 'none'; }, 2800);
  }
  window.pmShowToast = showToast;

  function renderMarquee(items, dayNum) {
    const track = document.getElementById('pm-marquee-track');
    if (!track || !Array.isArray(items) || !items.length) return;
    const dayStr = '#' + String(dayNum || 1).padStart(3, '0');
    const html = items.map((t) => {
      const clean = String(t || '').replace(/#001\b/g, dayStr);
      return `<span>• ${escapeHtml(clean)}</span>`;
    }).join('');
    track.innerHTML = html + html;
  }

  /* ==================== RETROCOMPATIBILIDAD CON PLANTILLA BLOGGER ANTERIOR ==================== */
  function upgradeLegacyBloggerMarkup(cfg) {
    // 1. Corrige el contenedor de herramientas si aún trae la clase vieja pm-tools-grid
    const slot = document.getElementById('pm-tools-slot');
    if (slot) {
      slot.classList.remove('pm-tools-grid');
      slot.classList.add('pm-tools-groups');

      // Inyecta las pestañas de filtro si no existen en la plantilla vieja
      const toolbox = slot.closest('.pm-toolbox-card');
      if (toolbox && !document.getElementById('pm-cat-tabs')) {
        const tabsBar = document.createElement('div');
        tabsBar.className = 'pm-cat-tabs';
        tabsBar.id = 'pm-cat-tabs';
        tabsBar.setAttribute('role', 'tablist');
        tabsBar.setAttribute('aria-label', 'Filtrar herramientas por categoría');
        tabsBar.style.marginTop = '12px';
        tabsBar.innerHTML = `
          <button aria-selected="true" class="pm-cat-tab is-active" data-filter="all" role="tab" type="button">Todas</button>
          <button aria-selected="false" class="pm-cat-tab" data-filter="creadores" role="tab" type="button">Creadores</button>
          <button aria-selected="false" class="pm-cat-tab" data-filter="chasquilla" role="tab" type="button">Chasquilla</button>
          <button aria-selected="false" class="pm-cat-tab" data-filter="datazos" role="tab" type="button">Datazos</button>
        `;
        slot.parentNode.insertBefore(tabsBar, slot);
      }
    }

    // 2. Actualiza la cabecera vieja al menú de 3 submenús si aún no existen .pm-dropdown
    const nav = document.querySelector('header.pm-header nav.pm-nav');
    if (nav && !nav.querySelector('.pm-dropdown')) {
      nav.id = nav.id || 'pm-main-nav';
      const searchForm = nav.querySelector('.pm-search-form');
      const header = nav.closest('header.pm-header');
      const brand = header ? header.querySelector('.pm-brand') : null;
      if (header && brand && !header.querySelector('.pm-header-top')) {
        const topWrap = document.createElement('div');
        topWrap.className = 'pm-header-top';
        brand.parentNode.insertBefore(topWrap, brand);
        topWrap.appendChild(brand);
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.id = 'pm-menu-toggle';
        toggleBtn.className = 'pm-btn pm-menu-toggle';
        toggleBtn.setAttribute('aria-controls', nav.id);
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', 'Abrir menú de herramientas');
        toggleBtn.innerHTML = '<svg fill="none" height="18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" viewBox="0 0 24 24" width="18"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg><span>Menú</span>';
        topWrap.appendChild(toggleBtn);
      }

      const defs = [
        { id: 'creadores', label: 'Maestros Creadores', head: 'Herramientas para Maestros Creadores', bg: '#C92325', fg: '#FFFFFF', ico: ICONS.layers, all: '/#creadores', allTxt: 'Ver sección Creadores →' },
        { id: 'chasquilla', label: 'Maestros Chasquilla', head: 'Herramientas para Maestros Chasquilla', bg: '#38BDF8', fg: '#1F2536', ico: ICONS.wrench, all: '/#chasquilla', allTxt: 'Ver sección Chasquilla →' },
        { id: 'datazos', label: 'Datazos Maestros', head: 'Datazos Maestros', bg: '#FFD000', fg: '#1F2536', ico: ICONS.wheel, all: '/#datazos', allTxt: 'Ver sección Datazos →' }
      ];
      nav.innerHTML = defs.map((d) => `
        <div class="pm-dropdown" data-cat="${d.id}">
          <button aria-expanded="false" aria-haspopup="true" class="pat-trigger pm-btn pm-dd-trigger" style="background:${d.bg}; color:${d.fg};" type="button">
            ${d.ico}
            <span>${d.label}</span>
            <svg class="pm-dd-caret" fill="none" height="13" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6" viewBox="0 0 24 24" width="13"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="pm-submenu" role="menu">
            <div class="pm-submenu-head">${d.head}</div>
            <ul></ul>
            <a class="pm-submenu-all" href="${d.all}">${d.allTxt}</a>
          </div>
        </div>
      `).join('');
      if (searchForm) nav.appendChild(searchForm);
    }

    // 3. Inyecta el Spotlight diario de ¿Cachai o no? en portada si la plantilla vieja no lo trae
    const bento = document.getElementById('herramientas');
    if (bento && document.body.classList.contains('pm-home-view') && !document.getElementById('pm-cachai-daily-home')) {
      const sec = document.createElement('section');
      sec.className = 'pm-card pm-daily-spotlight';
      sec.id = 'pm-cachai-daily-home';
      sec.setAttribute('aria-label', 'Pregunta del día de ¿Cachai o no?');
      sec.innerHTML = `
        <div class="pm-washi red"></div>
        <div class="pm-daily-grid">
          <div class="pm-daily-main">
            <div class="pm-daily-meta">
              <span class="pm-badge" id="pm-daily-day-badge" style="background:#C92325; color:#FFFFFF;">¿Cachai o no? · Día #001</span>
              <span class="pm-badge" id="pm-daily-cat-badge" style="background:#FFD000; color:#1F2536;">Normativa</span>
              <span class="pm-tech-italic" id="pm-daily-date-label">01/12/2026 · Estreno temporada</span>
            </div>
            <h2 class="pm-title-xl pm-daily-question" id="pm-daily-question">¿Qué altura mínima de piso a cielo debe tener un dormitorio o un living, medida en obra terminada?</h2>
            <div class="pm-daily-options" id="pm-daily-options"></div>
            <div class="pm-daily-feedback" hidden id="pm-daily-feedback"></div>
          </div>
          <aside class="pm-daily-side">
            <div class="pm-daily-host-card">
              <img alt="María Estér del Tránsito — ¿Cachai o no?" id="pm-daily-host-img" src="${BASE_URL}/apps/cachai-o-no-data/img/maria_duda_lapiz.png" />
              <div class="pm-daily-host-copy">
                <div class="pm-daily-host-name" id="pm-daily-host-name">María Estér del Tránsito</div>
                <div class="pm-tech-italic" id="pm-daily-host-sub">Responde aquí o juega la ruleta completa con 120 preguntas de obra chilena.</div>
              </div>
            </div>
            <div class="pm-daily-side-actions">
              <a class="pm-btn pm-tool-link" href="${escapeHtml((cfg && cfg.cachaiPageUrl) || 'https://www.palmaestro.xyz/p/cachaiono.html')}" style="background:#FFD000; color:#1F2536; width:100%; padding:10px 14px; font-size:13px;">
                Abrir juego completo y ruleta →
              </a>
              <div class="pm-daily-countdown-row">
                <span class="pm-tech-italic">Próximo video y pregunta en</span>
                <strong class="pm-daily-clock" id="pm-daily-clock">--:--:--</strong>
              </div>
            </div>
          </aside>
        </div>
      `;
      bento.parentNode.insertBefore(sec, bento);
    }
  }

  /* ==================== MENÚS DESPLEGABLES DE 3 CATEGORÍAS + MÓVIL ==================== */
  function initDropdownMenus(cfg) {
    const nav = document.getElementById('pm-main-nav');
    const toggle = document.getElementById('pm-menu-toggle');
    const dropdowns = Array.from(document.querySelectorAll('.pm-dropdown'));

    // Sincroniza los submenús con config.json (manteniendo el HTML estático si no hay config extra)
    if (cfg && Array.isArray(cfg.tools) && dropdowns.length) {
      dropdowns.forEach((dd) => {
        const catId = dd.dataset.cat;
        const list = dd.querySelector('ul');
        if (!catId || !list) return;
        const catTools = cfg.tools.filter((t) => (t.category || 'creadores') === catId);
        if (!catTools.length) return;
        list.innerHTML = catTools.map((t) => {
          const shortDesc = (t.tech || t.description || '').split('·').slice(0, 2).join(' · ').trim();
          const isInternalAnchor = String(t.url || '').includes('#blog');
          return `<li><a class="${isInternalAnchor ? '' : 'pm-tool-link'}" href="${escapeHtml(t.url)}" role="menuitem"><strong>${escapeHtml(t.title)}</strong><span>${escapeHtml(shortDesc)}</span></a></li>`;
        }).join('');
      });
    }

    function closeAllDropdowns(except) {
      dropdowns.forEach((dd) => {
        if (dd === except) return;
        dd.classList.remove('is-open');
        const btn = dd.querySelector('.pm-dd-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }

    dropdowns.forEach((dd) => {
      const btn = dd.querySelector('.pm-dd-trigger');
      if (!btn) return;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const willOpen = !dd.classList.contains('is-open');
        closeAllDropdowns(dd);
        dd.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (!open) closeAllDropdowns(null);
      });
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.pm-dropdown')) closeAllDropdowns(null);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllDropdowns(null);
        if (nav && nav.classList.contains('is-open')) {
          nav.classList.remove('is-open');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  /* ==================== VISTAS PREVIAS ILUSTRADAS SVG (ESTILO CANALES WII · MESÓN DIGITAL) ==================== */
  function getToolPreviewSvg(tool, dayNum) {
    const dStr = '#' + String(dayNum || 14).padStart(3, '0');
    const P = {
      cubicacion: `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#1C2754"/><path d="M0 36H320M0 74H320M0 112H320M64 0V148M128 0V148M192 0V148M256 0V148" stroke="#38BDF8" stroke-opacity="0.16"/><path d="M36 96L106 46L176 96" fill="none" stroke="#FFD000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="52" y="96" width="108" height="32" fill="rgba(255,248,238,0.12)" stroke="#FFF8EE" stroke-width="2"/><line x1="106" y1="46" x2="106" y2="96" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 3"/><rect x="196" y="42" width="96" height="84" rx="8" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><text x="244" y="68" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="13" fill="#1C2754">SACO 25 kg</text><rect x="210" y="78" width="68" height="14" rx="4" fill="#FFD000"/><text x="244" y="89" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10" fill="#1F2536">G20 · IDIEM</text><text x="244" y="112" text-anchor="middle" font-family="monospace" font-weight="800" font-size="11" fill="#475569">7 MÓDULOS</text></svg>`,
      tarifario: `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#FFF8EE"/><rect x="26" y="28" width="186" height="96" rx="10" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><rect x="26" y="28" width="186" height="24" rx="8" fill="#1C2754"/><text x="38" y="44" font-family="system-ui,sans-serif" font-weight="900" font-size="11" fill="#FFD000">TARIFARIO CHILE 2027 · CLP/m²</text><text x="38" y="70" font-family="system-ui,sans-serif" font-weight="700" font-size="11" fill="#1F2536">Pintura int.</text><text x="198" y="70" text-anchor="end" font-family="monospace" font-weight="900" font-size="11" fill="#166534">$6.000/m²</text><line x1="38" y1="78" x2="198" y2="78" stroke="#E2E8F0"/><text x="38" y="94" font-family="system-ui,sans-serif" font-weight="700" font-size="11" fill="#1F2536">Cerámica</text><text x="198" y="94" text-anchor="end" font-family="monospace" font-weight="900" font-size="11" fill="#166534">$25.000/m²</text><line x1="38" y1="102" x2="198" y2="102" stroke="#E2E8F0"/><text x="38" y="116" font-family="system-ui,sans-serif" font-weight="700" font-size="11" fill="#1F2536">Metalcon</text><text x="198" y="116" text-anchor="end" font-family="monospace" font-weight="900" font-size="11" fill="#166534">$14.500/m²</text><rect x="224" y="44" width="72" height="72" rx="10" fill="#22C55E" stroke="#1F2536" stroke-width="2.5"/><text x="260" y="76" text-anchor="middle" font-family="monospace" font-weight="900" font-size="17" fill="#1F2536">.XLS</text><text x="260" y="98" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="10" fill="#1F2536">FÓRMULAS</text></svg>`,
      dimensionador: `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#1C2754"/><rect x="28" y="28" width="264" height="96" rx="6" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><rect x="34" y="34" width="112" height="54" fill="#38BDF8" stroke="#1F2536" stroke-width="2"/><text x="90" y="65" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">80×50 cm</text><rect x="150" y="34" width="84" height="54" fill="#FFD000" stroke="#1F2536" stroke-width="2"/><text x="192" y="65" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">60×50</text><rect x="34" y="92" width="200" height="26" fill="#22C55E" stroke="#1F2536" stroke-width="2"/><text x="134" y="109" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10.5" fill="#1F2536">140×25 cm · TAPACANTO L1</text><rect x="238" y="34" width="48" height="84" fill="#E2E8F0" stroke="#94A3B8" stroke-dasharray="4 3"/></svg>`,
      excels: `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#ECFDF3"/><rect x="36" y="26" width="248" height="98" rx="10" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><rect x="36" y="26" width="248" height="26" rx="8" fill="#22C55E"/><text x="50" y="43" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">fx  =SUMA(D2:D18) · OBRA.XLSX</text><path d="M36 74H284M36 98H284M114 52V124M196 52V124" stroke="#CBD5E1" stroke-width="1.5"/><rect x="198" y="100" width="84" height="22" fill="#FFF3B0"/><text x="240" y="115" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">TOTAL OK</text></svg>`,
      'meson-grafico': `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#FFF8EE"/><rect x="28" y="28" width="166" height="94" rx="6" fill="#E2E8F0" stroke="#1F2536" stroke-width="2.5"/><rect x="28" y="28" width="166" height="22" fill="#1C2754"/><text x="38" y="43" font-family="monospace" font-weight="800" font-size="10.5" fill="#FFFFFF">WIN95 · MESÓN.EXE</text><rect x="40" y="60" width="142" height="48" rx="4" fill="#FFFFFF" stroke="#1F2536" stroke-width="1.5"/><text x="111" y="88" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="13" fill="#1F2536">PRENSA &amp; UI</text><circle cx="246" cy="76" r="38" fill="#FFD000" stroke="#1F2536" stroke-width="3"/><text x="246" y="73" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="11" fill="#1F2536">STICKER</text><text x="246" y="88" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10" fill="#C92325">SIN FONDO</text></svg>`,
      'pal-sub': `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#1F2536"/><rect x="118" y="16" width="84" height="118" rx="10" fill="#1C2754" stroke="#FFF8EE" stroke-width="2.5"/><rect x="128" y="86" width="64" height="18" rx="4" fill="#FFD000"/><text x="160" y="99" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="10" fill="#1F2536">SUBTÍTULO</text><rect x="26" y="46" width="76" height="26" rx="6" fill="#22C55E" stroke="#1F2536" stroke-width="2"/><text x="64" y="63" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">OVERLAY</text><rect x="218" y="46" width="76" height="26" rx="6" fill="#38BDF8" stroke="#1F2536" stroke-width="2"/><text x="256" y="63" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">SRT / ASS</text><rect x="218" y="82" width="76" height="26" rx="6" fill="#FFF8EE" stroke="#1F2536" stroke-width="2"/><text x="256" y="99" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">MP4 1080p</text></svg>`,
      'pal-cuadro': `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#E0F7FF"/><rect x="44" y="20" width="96" height="112" rx="6" fill="#FFFFFF" stroke="#1F2536" stroke-width="3"/><rect x="54" y="30" width="76" height="58" rx="4" fill="#1C2754"/><circle cx="92" cy="59" r="18" fill="#FFD000"/><rect x="54" y="96" width="52" height="8" rx="2" fill="#1F2536"/><rect x="54" y="110" width="38" height="6" rx="2" fill="#94A3B8"/><rect x="166" y="32" width="110" height="86" rx="10" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="221" y="58" text-anchor="middle" font-family="monospace" font-weight="900" font-size="14" fill="#1C2754">300 DPI</text><text x="221" y="78" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="11" fill="#475569">A5 · A4 · A3 + QR</text><rect x="184" y="88" width="74" height="18" rx="5" fill="#FFD000"/><text x="221" y="100" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="10" fill="#1F2536">LISTO IMPRENTA</text></svg>`,
      'ya-nomah': `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#FFF8EE"/><rect x="26" y="42" width="72" height="66" rx="10" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="62" y="79" text-anchor="middle" font-family="monospace" font-weight="900" font-size="14" fill="#C92325">PDF</text><path d="M112 75H194M182 63L196 75L182 87" fill="none" stroke="#1C2754" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="210" y="28" width="84" height="28" rx="7" fill="#22C55E" stroke="#1F2536" stroke-width="2"/><text x="252" y="46" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">OCR / DOC</text><rect x="210" y="62" width="84" height="28" rx="7" fill="#38BDF8" stroke="#1F2536" stroke-width="2"/><text x="252" y="80" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">PNG / WEBP</text><rect x="210" y="96" width="84" height="28" rx="7" fill="#FFD000" stroke="#1F2536" stroke-width="2"/><text x="252" y="114" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">MP3 / ZIP</text></svg>`,
      descargador: `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#1C2754"/><rect x="34" y="34" width="252" height="32" rx="8" fill="#FFF8EE" stroke="#1F2536" stroke-width="2"/><text x="48" y="54" font-family="monospace" font-weight="700" font-size="11" fill="#475569">https://tiktok.com · youtube · ig...</text><rect x="34" y="78" width="118" height="38" rx="9" fill="#22C55E" stroke="#1F2536" stroke-width="2.5"/><text x="93" y="102" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="#1F2536">VIDEO MP4</text><rect x="168" y="78" width="118" height="38" rx="9" fill="#FFD000" stroke="#1F2536" stroke-width="2.5"/><text x="227" y="102" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="#1F2536">AUDIO MP3</text></svg>`,
      'cachai-o-no': `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#1C2754"/><circle cx="94" cy="76" r="46" fill="#FFD000" stroke="#1F2536" stroke-width="3"/><path d="M94 76L94 30A46 46 0 0 1 134 53Z" fill="#C92325"/><path d="M94 76L134 53A46 46 0 0 1 134 99Z" fill="#38BDF8"/><path d="M94 76L134 99A46 46 0 0 1 94 122Z" fill="#22C55E"/><circle cx="94" cy="76" r="11" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><rect x="158" y="34" width="134" height="82" rx="10" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><text x="225" y="60" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#C92325">DÍA ${dStr} HOY</text><text x="225" y="82" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="14" fill="#1F2536">¿CACHAI O NO?</text><text x="225" y="102" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="10.5" fill="#475569">120 preguntas Chile</text></svg>`,
      'ferre-de-julio': `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#FFF8EE"/><rect x="28" y="28" width="264" height="94" rx="12" fill="#1C2754" stroke="#1F2536" stroke-width="2.5"/><text x="48" y="58" font-family="system-ui,sans-serif" font-weight="900" font-size="16" fill="#FFD000">LA FERRE DE JULIO</text><text x="48" y="78" font-family="system-ui,sans-serif" font-weight="700" font-size="11.5" fill="#E0F7FF">Hallazgos de ferretería verificados</text><rect x="48" y="90" width="94" height="20" rx="5" fill="#22C55E"/><text x="95" y="104" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10.5" fill="#1F2536">BUSCAR PALABRA</text><rect x="152" y="90" width="116" height="20" rx="5" fill="#FFF8EE"/><text x="210" y="104" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10.5" fill="#1F2536">LINKS DIRECTOS</text></svg>`,
      glosario: `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#E0F7FF"/><rect x="28" y="24" width="124" height="100" rx="10" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="40" y="48" font-family="monospace" font-weight="900" font-size="10" fill="#1C2754">NCh 146 · CHILE</text><text x="40" y="70" font-family="system-ui,sans-serif" font-weight="900" font-size="13" fill="#1F2536">Volcanita ST/RH</text><text x="40" y="90" font-family="monospace" font-weight="800" font-size="10.5" fill="#166534">$6.700 – $7.300</text><rect x="40" y="100" width="96" height="14" rx="4" fill="#FFF3B0"/><rect x="166" y="24" width="126" height="100" rx="10" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="178" y="48" font-family="monospace" font-weight="900" font-size="10" fill="#1C2754">NCh 204 · OBRA</text><text x="178" y="70" font-family="system-ui,sans-serif" font-weight="900" font-size="13" fill="#1F2536">Metalcon 0,5/0,85</text><text x="178" y="90" font-family="monospace" font-weight="800" font-size="10.5" fill="#166534">24 FICHAS CHILE</text><rect x="178" y="100" width="96" height="14" rx="4" fill="#FFD000"/></svg>`,
      'articulos-meson': `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#FFF8EE"/><rect x="44" y="22" width="232" height="104" rx="10" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><rect x="60" y="38" width="96" height="16" rx="4" fill="#38BDF8"/><text x="108" y="50" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="9.5" fill="#1F2536">CUADERNO DE OBRA</text><rect x="60" y="64" width="196" height="10" rx="3" fill="#1F2536"/><rect x="60" y="82" width="164" height="8" rx="3" fill="#94A3B8"/><rect x="60" y="98" width="132" height="8" rx="3" fill="#CBD5E1"/></svg>`,
      'app-movil': `<svg viewBox="0 0 320 148" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="148" fill="#1C2754"/><rect x="116" y="14" width="88" height="122" rx="14" fill="#FFF8EE" stroke="#1F2536" stroke-width="3"/><rect x="126" y="28" width="68" height="22" rx="5" fill="#FFD000"/><text x="160" y="43" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="9.5" fill="#1F2536">APP MAESTRO</text><rect x="126" y="56" width="31" height="26" rx="5" fill="#38BDF8"/><rect x="163" y="56" width="31" height="26" rx="5" fill="#22C55E"/><rect x="126" y="88" width="68" height="22" rx="5" fill="#1C2754"/><text x="160" y="102" text-anchor="middle" font-family="monospace" font-weight="900" font-size="9" fill="#FFD000">OFFLINE OK</text></svg>`
    };
    return P[tool.id] || P.cubicacion;
  }

  let currentToolViewMode = 'carousel';

  /* ==================== MENÚ DE HERRAMIENTAS ESTILO CANALES WII (DESLIZABLE + GRILLA) ==================== */
  function renderTools(tools, categories, activeFilter) {
    const slot = document.getElementById('pm-tools-slot');
    if (!slot || !Array.isArray(tools)) return;
    const cats = (Array.isArray(categories) && categories.length) ? categories : DEFAULT_CATEGORIES;
    const catMap = {};
    cats.forEach((c) => { catMap[c.id] = c; });
    const filter = activeFilter || 'all';

    const dayNum = calcDailyDayNumber('2026-12-01', 120);
    const dayTag = `Día #${String(dayNum).padStart(3, '0')} Hoy`;
    const filtered = tools.filter((t) => filter === 'all' || (t.category || 'creadores') === filter);

    const cardsHtml = filtered.map((tool) => {
      const cat = catMap[tool.category] || { shortTitle: 'Herramienta', accent: '#FFD000' };
      const badgeText = tool.id === 'cachai-o-no' ? dayTag : (tool.badge || '');
      const isInternalAnchor = String(tool.url || '').includes('#blog');
      const rawTags = Array.isArray(tool.tags) && tool.tags.length
        ? tool.tags
        : String(tool.tech || '').split('·').map((s) => s.trim()).filter(Boolean).slice(0, 3);
      const tagsHtml = rawTags.map((tg) => `<span class="pm-wii-tag">${escapeHtml(tg)}</span>`).join('');
      return `
        <a href="${escapeHtml(tool.url)}" class="pm-wii-card ${isInternalAnchor ? '' : 'pm-tool-link'}" data-cat-anchor="${escapeHtml(tool.category || '')}">
          <div class="pm-wii-screen">
            ${getToolPreviewSvg(tool, dayNum)}
            <span class="pm-wii-cat-pill">
              <span class="pm-dd-dot" style="background:${escapeHtml(cat.accent || '#FFD000')};"></span>
              ${escapeHtml(cat.shortTitle || cat.title)}
            </span>
            ${badgeText ? `<span class="pm-wii-badge" style="background:${escapeHtml(tool.badgeColor || '#FFF8EE')}; color:${escapeHtml(tool.badgeText || '#1F2536')};">${escapeHtml(badgeText)}</span>` : ''}
          </div>
          <div class="pm-wii-body">
            <h3 class="pm-title-xl pm-wii-title">${escapeHtml(tool.title)}</h3>
            <p class="pm-wii-desc">${escapeHtml(tool.description || '')}</p>
            <div class="pm-wii-tags">${tagsHtml}</div>
            <div class="pm-wii-cta">
              <span>Abrir herramienta</span>
              <span>→</span>
            </div>
          </div>
        </a>
      `;
    }).join('');

    const isGrid = currentToolViewMode === 'grid';
    slot.innerHTML = `
      <div class="pm-channel-bar">
        <span class="pm-ch-counter" id="pm-ch-counter">${filtered.length} canales listos · desliza o usa las flechas</span>
        <div class="pm-channel-controls">
          ${!isGrid ? '<button type="button" class="pm-ch-nav-btn" id="pm-ch-prev" aria-label="Canal anterior">‹</button><button type="button" class="pm-ch-nav-btn" id="pm-ch-next" aria-label="Canal siguiente">›</button>' : ''}
          <button type="button" class="pm-ch-view-btn" id="pm-ch-toggle-view">${isGrid ? 'Modo Carrusel Wii' : 'Ver todas en grilla'}</button>
        </div>
      </div>
      <div class="pm-wii-deck${isGrid ? ' is-grid' : ''}" id="pm-wii-deck" tabindex="0" aria-label="Carrusel de herramientas Pa´l Maestro">
        ${cardsHtml}
      </div>
    `;

    const deck = document.getElementById('pm-wii-deck');
    const prevBtn = document.getElementById('pm-ch-prev');
    const nextBtn = document.getElementById('pm-ch-next');
    const toggleBtn = document.getElementById('pm-ch-toggle-view');

    if (prevBtn && deck) {
      prevBtn.addEventListener('click', () => deck.scrollBy({ left: -344, behavior: 'smooth' }));
    }
    if (nextBtn && deck) {
      nextBtn.addEventListener('click', () => deck.scrollBy({ left: 344, behavior: 'smooth' }));
    }
    if (deck && !isGrid) {
      deck.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') deck.scrollBy({ left: 344, behavior: 'smooth' });
        if (e.key === 'ArrowLeft') deck.scrollBy({ left: -344, behavior: 'smooth' });
      });
    }
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        currentToolViewMode = currentToolViewMode === 'carousel' ? 'grid' : 'carousel';
        renderTools(tools, categories, filter);
      });
    }
  }

  function wireCategoryTabs(tools, categories) {
    const bar = document.getElementById('pm-cat-tabs');
    if (!bar) return;
    const tabs = Array.from(bar.querySelectorAll('.pm-cat-tab'));
    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';
        tabs.forEach((t) => {
          const active = t === btn;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderTools(tools, categories, filter);
      });
    });

    // Si llega con hash #creadores / #chasquilla / #datazos, filtra directo el carrusel y baja a Herramientas
    const hash = (window.location.hash || '').replace('#', '');
    if (['creadores', 'chasquilla', 'datazos'].includes(hash)) {
      const targetTab = tabs.find((t) => t.dataset.filter === hash);
      if (targetTab) targetTab.click();
      setTimeout(() => {
        const target = document.getElementById('herramientas');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }

  /* ==================== FEED PROPIO DE INSTAGRAM @PAL_MAESTRO (REEMPLAZA COMMONNINJA) ==================== */
  async function initNativeIgFeed(cfg) {
    let host = document.getElementById('pm-ig-feed-native');
    if (!host) {
      const legacyAll = Array.from(document.querySelectorAll('.commonninja_component, [class*="commonninja"]'));
      const visibleLegacy = legacyAll.find((el) => el.closest('.pm-widget-box, section, .pm-card')) || legacyAll[legacyAll.length - 1];
      let container = visibleLegacy ? (visibleLegacy.closest('.pm-widget-box, section, .pm-card') || visibleLegacy.parentNode) : null;
      if (!container) {
        const heads = Array.from(document.querySelectorAll('h2, h3'));
        const igHead = heads.find((h) => /@pal_maestro/i.test(h.textContent || ''));
        if (igHead) container = igHead.parentNode;
      }
      if (container) {
        host = document.createElement('div');
        host.id = 'pm-ig-feed-native';
        container.appendChild(host);
        container.querySelectorAll('.commonninja_component, [class*="commonninja"]').forEach((el) => {
          el.style.setProperty('display', 'none', 'important');
        });
      }
    }
    if (!host) return;

    const igUrl = (cfg && cfg.instagramUrl) || 'https://www.instagram.com/pal_maestro/';
    const ttUrl = (cfg && cfg.tiktokUrl) || 'https://www.tiktok.com/@pal_maestro';
    const apiUrl = (cfg && cfg.publicApiReady && cfg.publicApiUrl) ? cfg.publicApiUrl : '';

    function renderFeed(profile, items, isFallback) {
      const statsText = profile && profile.followers
        ? `${profile.followers} seguidores · ${profile.posts || items.length} publicaciones`
        : 'Videos diarios de obra, ferretería y normativa chilena';
      const cards = items.map((it) => {
        const typeLabel = it.type === 'VIDEO' || it.type === 'REELS' ? 'Reel' : (it.type === 'CAROUSEL_ALBUM' ? 'Carrusel' : 'Post');
        const imgHtml = it.image
          ? `<img src="${escapeHtml(it.image)}" alt="${escapeHtml((it.caption || '@pal_maestro').slice(0, 80))}" loading="lazy" />`
          : `<div style="padding:18px;text-align:center;color:#FFD000;font-weight:900;font-size:15px;line-height:1.25;">${escapeHtml(it.badge || '@pal_maestro')}<div style="margin-top:8px;color:#FFF8EE;font-size:12px;font-weight:700;">${escapeHtml((it.caption || '').slice(0, 72))}</div></div>`;
        return `
          <a class="pm-ig-post" href="${escapeHtml(it.permalink || igUrl)}" target="_blank" rel="noopener">
            <div class="pm-ig-thumb">
              ${imgHtml}
              <span class="pm-ig-type-pill">${escapeHtml(it.badge || typeLabel)}</span>
            </div>
            <div class="pm-ig-cap">
              <p>${escapeHtml(it.caption || 'Ver publicación en @pal_maestro')}</p>
              <div class="pm-ig-cap-foot">
                <span>${it.likes ? `${it.likes} me gusta` : (it.date || '@pal_maestro')}</span>
                <span>Ver →</span>
              </div>
            </div>
          </a>
        `;
      }).join('');

      host.innerHTML = `
        <div class="pm-ig-native-head">
          <div class="pm-ig-native-meta">
            <span class="pm-badge" style="background:#1C2754;color:#FFD000;">@pal_maestro</span>
            <span class="pm-ig-native-stats">${escapeHtml(statsText)}${isFallback ? ' · Serie ¿Cachai o no?' : ' · En vivo desde Instagram'}</span>
          </div>
          <div class="pm-ig-native-actions">
            <a class="pm-btn" href="${escapeHtml(igUrl)}" target="_blank" rel="noopener" style="background:#FFD000;padding:7px 12px;font-size:12px;">Seguir en Instagram</a>
            <a class="pm-btn" href="${escapeHtml(ttUrl)}" target="_blank" rel="noopener" style="background:#FFFDF8;padding:7px 12px;font-size:12px;">TikTok</a>
          </div>
        </div>
        <div class="pm-ig-deck">${cards}</div>
      `;
    }

    // 1. Intenta cargar feed oficial en vivo desde Apps Script (?public=igfeed, caché 30 min)
    if (apiUrl) {
      try {
        const res = await fetch(`${apiUrl}?public=igfeed`);
        if (res.ok) {
          const data = await res.json();
          if (data && data.ok && Array.isArray(data.items) && data.items.length) {
            renderFeed(data.profile, data.items, false);
            return;
          }
        }
      } catch (_) {}
    }

    // 2. Fallback elegante en español: últimos 6 episodios diarios de ¿Cachai o no? (nunca queda vacío ni en inglés)
    try {
      const qRes = await fetch(`${BASE_URL}/apps/cachai-o-no-data/preguntas.json?v=${Math.floor(Date.now() / 60000)}`);
      const banco = qRes.ok ? await qRes.json() : FALLBACK_DAY1;
      const startISO = banco.fecha_inicio || '2026-12-01';
      const pregs = Array.isArray(banco.preguntas) ? banco.preguntas : [];
      const curDay = calcDailyDayNumber(startISO, pregs.length || 120);
      const recent = [];
      for (let d = curDay; d >= Math.max(1, curDay - 5); d--) {
        const found = pregs.find((p) => p.dia === d);
        if (found) {
          recent.push({
            badge: `Día #${String(d).padStart(3, '0')}`,
            caption: found.pregunta,
            date: formatDayDate(startISO, d),
            permalink: igUrl,
            image: ''
          });
        }
      }
      renderFeed(null, recent, true);
    } catch (_) {
      renderFeed(null, [{ badge: 'Reel diario', caption: 'Mira los últimos videos de ¿Cachai o no? y La Ferre de Julio en @pal_maestro.', permalink: igUrl, image: '' }], true);
    }
  }

  function loadAssistantScript() {
    if (window.__PM_ASSISTANT_LOADED__ || document.querySelector('script[src*="palmaestro-assistant.js"]')) return;
    const sc = document.createElement('script');
    sc.src = `${BASE_URL}/theme/palmaestro-assistant.js?v=${Math.floor(Date.now() / 300000)}`;
    sc.defer = true;
    document.body.appendChild(sc);
  }

  /* ==================== SPOTLIGHT PORTADA: ¿CACHAI O NO? PREGUNTA DEL DÍA ==================== */
  async function initDailyCachaiWidget(cfg) {
    const card = document.getElementById('pm-cachai-daily-home');
    if (!card) return;

    let banco = FALLBACK_DAY1;
    try {
      const res = await fetch(`${BASE_URL}/apps/cachai-o-no-data/preguntas.json?v=${Math.floor(Date.now() / 60000)}`);
      if (res.ok) banco = await res.json();
    } catch (_) {
      // Mantiene FALLBACK_DAY1 (Día #001) sin parpadeos
    }

    const startISO = banco.fecha_inicio || (cfg && cfg.campaignStartDate) || '2026-12-01';
    const preguntas = Array.isArray(banco.preguntas) && banco.preguntas.length ? banco.preguntas : FALLBACK_DAY1.preguntas;
    const dayNum = calcDailyDayNumber(startISO, preguntas.length);
    const q = preguntas.find((item) => item.dia === dayNum) || preguntas[0];
    const cm = CACHAI_CAT_META[q.categoria] || CACHAI_CAT_META.normativa;
    const dateLabel = formatDayDate(startISO, dayNum);
    const imgBase = `${BASE_URL}/apps/cachai-o-no-data/img/`;

    const dayBadge = document.getElementById('pm-daily-day-badge');
    const catBadge = document.getElementById('pm-daily-cat-badge');
    const dateEl = document.getElementById('pm-daily-date-label');
    const qEl = document.getElementById('pm-daily-question');
    const optsEl = document.getElementById('pm-daily-options');
    const fbEl = document.getElementById('pm-daily-feedback');
    const hostImg = document.getElementById('pm-daily-host-img');
    const hostName = document.getElementById('pm-daily-host-name');
    const hostSub = document.getElementById('pm-daily-host-sub');

    if (dayBadge) dayBadge.textContent = `¿Cachai o no? · Día #${String(dayNum).padStart(3, '0')}`;
    if (catBadge) {
      catBadge.textContent = cm.nombre;
      catBadge.style.background = cm.bg;
      catBadge.style.color = cm.fg;
    }
    if (dateEl) {
      dateEl.textContent = dayNum === 1
        ? `${dateLabel} · Estreno temporada`
        : `${dateLabel} · Sincronizada con @pal_maestro`;
    }
    if (qEl) qEl.textContent = q.pregunta;

    if (hostImg) {
      hostImg.src = cm.invitado === 'julio' ? `${imgBase}julio_retrato.png` : `${imgBase}maria_duda_lapiz.png`;
    }
    if (hostName) {
      hostName.textContent = cm.invitado === 'julio' ? 'Especial con Julio Venegas' : 'María Estér del Tránsito';
    }
    if (hostSub) {
      hostSub.textContent = cm.invitado === 'julio'
        ? 'Hoy pregunta Julio desde la ferretería. Elige tu respuesta o abre el juego completo.'
        : 'Responde aquí el desafío de hoy o gira la ruleta con 120 preguntas de obra chilena.';
    }

    const storageKey = 'pm_cachai_home_v1';
    let savedMap = {};
    try { savedMap = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch (_) {}

    function renderOptionsAndState(chosenKey) {
      const answered = Boolean(chosenKey);
      const isOk = answered && chosenKey === q.correcta;
      card.classList.toggle('is-answered', answered);

      if (optsEl) {
        optsEl.innerHTML = Object.entries(q.alternativas || {}).map(([k, val]) => {
          let extra = '';
          let mark = k;
          if (answered) {
            if (k === q.correcta) { extra = ' is-correct'; mark = '✓'; }
            else if (k === chosenKey) { extra = ' is-wrong'; mark = '✕'; }
            else { extra = ' is-dim'; }
          }
          return `<button class="pm-btn pm-daily-opt${extra}" data-key="${escapeHtml(k)}" type="button" ${answered ? 'disabled' : ''}><span class="pm-opt-letter">${mark}</span><span>${escapeHtml(val)}</span></button>`;
        }).join('');

        if (!answered) {
          optsEl.querySelectorAll('.pm-daily-opt').forEach((btn) => {
            btn.addEventListener('click', () => {
              const picked = btn.dataset.key;
              savedMap[String(dayNum)] = { chosen: picked, ok: picked === q.correcta, date: dateLabel };
              try { localStorage.setItem(storageKey, JSON.stringify(savedMap)); } catch (_) {}
              renderOptionsAndState(picked);
            });
          });
        }
      }

      if (answered && fbEl) {
        const fuenteTxt = q.fuente
          ? `${q.fuente.documento} · ${q.fuente.referencia}${q.fuente.pagina_pdf ? ' (pág. ' + q.fuente.pagina_pdf + ')' : ''}`
          : 'Criterio práctico de obra y ferretería chilena · Pa´l Maestro';

        if (hostImg && cm.invitado !== 'julio') {
          hostImg.src = isOk ? `${imgBase}maria_sonrisa.png` : `${imgBase}maria_sorpresa.png`;
        }

        fbEl.hidden = false;
        fbEl.innerHTML = `
          <div class="pm-daily-verdict ${isOk ? 'ok' : 'bad'}">${isOk ? '¡Le achuntaste a la primera!' : `Casi... la correcta era la ${escapeHtml(q.correcta)}`}</div>
          <p class="pm-daily-exp">${escapeHtml(q.explicacion)}</p>
          <div class="pm-tech-italic">Fuente: ${escapeHtml(fuenteTxt)}</div>
        `;
      } else if (fbEl) {
        fbEl.hidden = true;
      }
    }

    const prev = savedMap[String(dayNum)];
    renderOptionsAndState(prev ? prev.chosen : null);

    // Reloj cuenta regresiva hasta la siguiente pregunta diaria (medianoche)
    const clockEl = document.getElementById('pm-daily-clock');
    if (clockEl) {
      const updateClock = () => {
        const now = new Date();
        const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        const secs = Math.max(0, Math.floor((tomorrow - now) / 1000));
        const hh = String(Math.floor(secs / 3600)).padStart(2, '0');
        const mm = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
        const ss = String(secs % 60).padStart(2, '0');
        clockEl.textContent = `${hh}:${mm}:${ss}`;
      };
      updateClock();
      setInterval(updateClock, 1000);
    }
  }

  function renderStickers(stickers) {
    const slot = document.getElementById('pm-stickers-slot');
    if (!slot || !Array.isArray(stickers)) return;
    slot.innerHTML = stickers.map((st, idx) => `
      <button type="button" class="pm-sticker pm-sticker-pill" data-idx="${idx}"
              style="background:${st.bg}; color:${st.color}; transform:rotate(${st.rotate || 0}deg);">
        ${ICONS[st.icon] || ''}
        <span>${escapeHtml(st.label)}</span>
      </button>
    `).join('');

    slot.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const st = stickers[Number(btn.dataset.idx)];
        if (st && st.message) showToast(st.message);
      });
    });
  }

  function initMateCounter(baseCount) {
    const led = document.getElementById('pm-led-counter');
    const btn = document.getElementById('pm-btn-mate');
    if (!led || !btn) return;
    const saved = parseInt(localStorage.getItem('pm_mates_extra') || '0', 10) || 0;
    let total = (baseCount || 4821) + saved;
    led.textContent = String(total).padStart(6, '0');

    btn.addEventListener('click', () => {
      total += 1;
      const newExtra = (parseInt(localStorage.getItem('pm_mates_extra') || '0', 10) || 0) + 1;
      localStorage.setItem('pm_mates_extra', String(newExtra));
      led.textContent = String(total).padStart(6, '0');
      showToast(`Mate #${total} servido. ¡Gracias por pasar por el mesón!`);
    });
  }

  function renderQuickNote(note) {
    const labelEl = document.getElementById('pm-note-label');
    const textEl = document.getElementById('pm-note-text');
    if (!note) return;
    if (labelEl && note.label) labelEl.textContent = note.label;
    if (textEl && note.text) textEl.textContent = note.text;
  }

  function wireLoaderTransitions() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a.pm-tool-link');
      if (!link || !window.PalMaestroLoader) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || link.target === '_blank') return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;

      e.preventDefault();
      window.PalMaestroLoader.show({ progress: 0 });
      let p = 0;
      const iv = setInterval(() => {
        p = Math.min(100, p + 18);
        window.PalMaestroLoader.setProgress(p);
        if (p >= 100) {
          clearInterval(iv);
          setTimeout(() => { window.location.href = href; }, 420);
        }
      }, 75);
    });
  }

  function initHandLogo() {
    const badges = document.querySelectorAll('.pm-brand-badge');
    if (!badges.length) return;

    const F_PIVOTS = [28.25, 40.2, 52.3, 64.15];
    const REST = {
      handRot: -20, handY: 0,
      fLen: [1, 1, 1, 1],
      fRot: [-2, -0.5, 0.5, 2],
      thumbRot: 42, thumbLen: 1
    };
    const GESTURES = [
      {
        name: 'Saludo',
        handRot: -16, handY: -2,
        fLen: [1, 1, 1, 1],
        fRot: [-5, -1.5, 1.5, 5],
        thumbRot: 46, thumbLen: 1,
        waveAmp: 12, waveFreq: 11
      },
      {
        name: 'Amor y Paz',
        handRot: -6, handY: -2,
        fLen: [0.14, 0.14, 1.03, 1.05],
        fRot: [0, 0, -10, 12],
        thumbRot: -18, thumbLen: 0.32,
        waveAmp: 3, waveFreq: 5
      },
      {
        name: 'Rock',
        handRot: -8, handY: -3,
        fLen: [1.06, 0.14, 0.14, 1.05],
        fRot: [-11, 0, 0, 11],
        thumbRot: 48, thumbLen: 0.92,
        waveAmp: 5, waveFreq: 9
      },
      {
        name: '¡Wena!',
        handRot: -22, handY: -2,
        fLen: [1.08, 0.14, 0.14, 0.14],
        fRot: [-18, 0, 0, 0],
        thumbRot: 54, thumbLen: 1.05,
        waveAmp: 10, waveFreq: 10
      }
    ];

    badges.forEach((badge) => {
      badge.innerHTML = `
        <svg class="pm-hand-svg" viewBox="0 0 100 100" aria-label="Logo mano Pa´l Maestro">
          <g class="pm-hand-root">
            <g class="pm-f0"><rect x="23.5" y="29" width="9.5" height="31" rx="4.75" fill="#FFFFFF" /></g>
            <g class="pm-f1"><rect x="35.2" y="19" width="10" height="41" rx="5" fill="#FFFFFF" /></g>
            <g class="pm-f2"><rect x="47.3" y="16" width="10" height="44" rx="5" fill="#FFFFFF" /></g>
            <g class="pm-f3"><rect x="59.4" y="22" width="9.5" height="38" rx="4.75" fill="#FFFFFF" /></g>
            <path d="M 23.5 52 C 23.5 48, 68.9 48, 68.9 52 L 68.9 71 C 68.9 81, 62.5 87, 53 87 L 39.5 87 C 30 87, 23.5 81, 23.5 71 Z" fill="#FFFFFF" />
            <rect x="32.5" y="80" width="27.5" height="36" fill="#FFFFFF" />
            <g class="pm-thumb"><rect x="59" y="42" width="11" height="36" rx="5.5" fill="#FFFFFF" /></g>
          </g>
        </svg>
      `;

      const handRoot = badge.querySelector('.pm-hand-root');
      const fingers = [0, 1, 2, 3].map((i) => badge.querySelector(`.pm-f${i}`));
      const thumbGroup = badge.querySelector('.pm-thumb');
      const host = badge.closest('.pm-brand') || badge;

      let activeIdx = 0;
      let isHovered = false;
      let touchTimer = null;
      const cur = {
        handRot: REST.handRot, handY: REST.handY,
        fLen: [...REST.fLen], fRot: [...REST.fRot],
        thumbRot: REST.thumbRot, thumbLen: REST.thumbLen, waveMix: 0
      };

      host.addEventListener('mouseenter', () => {
        isHovered = true;
        badge.setAttribute('title', `Pa´l Maestro · ${GESTURES[activeIdx].name}`);
      });
      host.addEventListener('mouseleave', () => {
        isHovered = false;
        activeIdx = (activeIdx + 1) % GESTURES.length;
      });
      badge.addEventListener('touchstart', () => {
        isHovered = true;
        badge.classList.add('pm-active');
        if (touchTimer) clearTimeout(touchTimer);
        touchTimer = setTimeout(() => {
          isHovered = false;
          badge.classList.remove('pm-active');
          activeIdx = (activeIdx + 1) % GESTURES.length;
        }, 1200);
      }, { passive: true });

      let last = performance.now();
      function tick(now) {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const t = now / 1000;
        const k = Math.min(1, dt * 11);
        const g = isHovered ? GESTURES[activeIdx] : REST;

        cur.handRot += (g.handRot - cur.handRot) * k;
        cur.handY += (g.handY - cur.handY) * k;
        cur.thumbRot += (g.thumbRot - cur.thumbRot) * k;
        cur.thumbLen += (g.thumbLen - cur.thumbLen) * k;
        cur.waveMix += ((isHovered ? 1 : 0) - cur.waveMix) * Math.min(1, dt * 8);

        for (let i = 0; i < 4; i++) {
          cur.fLen[i] += (g.fLen[i] - cur.fLen[i]) * Math.min(1, dt * 13);
          cur.fRot[i] += (g.fRot[i] - cur.fRot[i]) * Math.min(1, dt * 12);
        }

        const activeG = GESTURES[activeIdx];
        const wave = Math.sin(t * activeG.waveFreq) * activeG.waveAmp * cur.waveMix;
        handRoot.setAttribute('transform', `translate(0, ${cur.handY.toFixed(2)}) rotate(${(cur.handRot + wave).toFixed(2)}, 48, 86)`);

        for (let i = 0; i < 4; i++) {
          const px = F_PIVOTS[i];
          fingers[i].setAttribute('transform', `translate(${px}, 54) rotate(${cur.fRot[i].toFixed(2)}) scale(1, ${cur.fLen[i].toFixed(3)}) translate(${-px}, -54)`);
        }
        thumbGroup.setAttribute('transform', `translate(64.5, 73) rotate(${cur.thumbRot.toFixed(2)}) scale(1, ${cur.thumbLen.toFixed(3)}) translate(-64.5, -73)`);

        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function initRansomWordmark() {
    const brandTitles = document.querySelectorAll('.pm-brand-title');
    brandTitles.forEach((el) => {
      if (el.dataset.skipWordmark === 'true') return;
      el.innerHTML = `
        <span class="pm-ransom-wordmark" aria-label="Pa´l Maestro">
          <span class="pm-cut cut-p">p</span>
          <span class="pm-cut cut-a1">a</span>
          <span class="pm-cut cut-apos">&rsquo;</span>
          <span class="pm-cut cut-L">L</span>
          <span class="pm-cut cut-m">m</span>
          <span class="pm-cut cut-a2">a</span>
          <span class="pm-cut cut-e">e</span>
          <span class="pm-cut cut-s">s</span>
          <span class="pm-cut cut-t">t</span>
          <span class="pm-cut cut-R">R</span>
          <span class="pm-cut cut-o">o</span>
        </span>
      `;

      const wm = el.querySelector('.pm-ransom-wordmark');
      const cuts = Array.from(wm.querySelectorAll('.pm-cut'));

      function pop(letter) {
        if (!letter || !letter.classList.contains('pm-cut')) return;
        letter.classList.add('pop');
        clearTimeout(letter._t);
        letter._t = setTimeout(() => letter.classList.remove('pop'), 340);
      }

      cuts.forEach((c) => {
        c.addEventListener('mouseenter', () => pop(c));
      });

      wm.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        if (!touch) return;
        const hit = document.elementFromPoint(touch.clientX, touch.clientY);
        if (hit && hit.classList.contains('pm-cut')) pop(hit);
      }, { passive: true });

      wm.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        if (!touch) return;
        const hit = document.elementFromPoint(touch.clientX, touch.clientY);
        if (hit && hit.classList.contains('pm-cut')) pop(hit);
      }, { passive: true });

      setTimeout(() => {
        cuts.forEach((c, i) => setTimeout(() => pop(c), i * 50));
      }, 380);
    });

    document.querySelectorAll('h1.pm-title-xl, h2.pm-title-xl, #extras-left h2, #extras-right h2').forEach((h) => {
      const txt = h.textContent.trim();
      if (txt === 'Caja de Herramientas') {
        h.innerHTML = 'Caja de <span class="pm-zine-accent">Herramientas</span>';
      } else if (txt === 'Pa´ leer e indagar') {
        h.innerHTML = 'Pa´ leer e <span class="pm-zine-accent navy">indagar</span>';
      } else if (txt === 'Lo más mejor') {
        h.innerHTML = 'Lo más <span class="pm-zine-accent navy">mejor</span>';
      } else if (txt === 'Temas del mesón') {
        h.innerHTML = 'Temas del <span class="pm-zine-accent">mesón</span>';
      }
    });
  }

  function initBoilFilters() {
    if (document.getElementById('pm-boil-svg-defs')) return;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('id', 'pm-boil-svg-defs');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
    svg.innerHTML = `
      <defs>
        <filter id="pm-boil-0" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="turbulence" baseFrequency="0.028" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.65" xChannelSelector="R" yChannelSelector="G"/></filter>
        <filter id="pm-boil-1" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="turbulence" baseFrequency="0.028" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.65" xChannelSelector="R" yChannelSelector="G"/></filter>
        <filter id="pm-boil-2" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="turbulence" baseFrequency="0.028" numOctaves="2" seed="17" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.65" xChannelSelector="R" yChannelSelector="G"/></filter>
        <filter id="pm-boil-3" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="turbulence" baseFrequency="0.028" numOctaves="2" seed="29" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.65" xChannelSelector="R" yChannelSelector="G"/></filter>
        <filter id="pm-boil-hi-0" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="turbulence" baseFrequency="0.03" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.35" xChannelSelector="R" yChannelSelector="G"/></filter>
        <filter id="pm-boil-hi-1" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="turbulence" baseFrequency="0.03" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.35" xChannelSelector="R" yChannelSelector="G"/></filter>
        <filter id="pm-boil-hi-2" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="turbulence" baseFrequency="0.03" numOctaves="2" seed="19" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.35" xChannelSelector="R" yChannelSelector="G"/></filter>
        <filter id="pm-boil-hi-3" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="turbulence" baseFrequency="0.03" numOctaves="2" seed="31" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.35" xChannelSelector="R" yChannelSelector="G"/></filter>
      </defs>
    `;
    document.body.appendChild(svg);
    document.documentElement.classList.add('pm-boil-ready');
  }

  async function boot() {
    initBoilFilters();
    initHandLogo();
    initRansomWordmark();
    let cfg = FALLBACK_CONFIG;
    try {
      const res = await fetch(`${BASE_URL}/config/palmaestro-config.json?v=${Math.floor(Date.now() / 60000)}`);
      if (res.ok) cfg = Object.assign({}, FALLBACK_CONFIG, await res.json());
    } catch (_) {
      // Usa FALLBACK_CONFIG si está sin red o en vista previa local
    }

    const liveDayNum = calcDailyDayNumber(cfg.campaignStartDate || '2026-12-01', 120);
    upgradeLegacyBloggerMarkup(cfg);
    // Unslop Pass 2 & 4 en vivo: nav sereno con punto de color por categoría, placeholder limpio y día real en barra móvil
    const dotColors = { creadores: '#C92325', chasquilla: '#38BDF8', datazos: '#FFD000' };
    document.querySelectorAll('.pm-dropdown').forEach((dd) => {
      const btn = dd.querySelector('.pm-dd-trigger');
      const cat = dd.dataset.cat;
      if (!btn || !dotColors[cat]) return;
      btn.style.background = '#FFFDF8';
      btn.style.color = '#1F2536';
      if (!btn.querySelector('.pm-dd-dot')) {
        const dot = document.createElement('span');
        dot.className = 'pm-dd-dot';
        dot.style.background = dotColors[cat];
        dot.setAttribute('aria-hidden', 'true');
        btn.insertBefore(dot, btn.firstChild);
      }
    });
    const searchInput = document.getElementById('pm-search-input');
    if (searchInput) searchInput.placeholder = 'Buscar herramienta...';
    document.querySelectorAll('.pm-mobile-bar a').forEach((a) => {
      a.childNodes.forEach((n) => {
        if (n.nodeType === 3 && /D[íi]a\s*#?1\b/i.test(n.textContent)) {
          n.textContent = ` Día #${liveDayNum}`;
        }
      });
    });

    initDropdownMenus(cfg);
    renderMarquee(cfg.marqueeItems, liveDayNum);
    renderTools(cfg.tools, cfg.categories, 'all');
    wireCategoryTabs(cfg.tools, cfg.categories);
    renderStickers(cfg.stickers);
    initMateCounter(cfg.matesBaseCount);
    renderQuickNote(cfg.quickNote);
    initDailyCachaiWidget(cfg);
    initNativeIgFeed(cfg);
    loadAssistantScript();
    if (cfg.recommendedUrl) {
      document.querySelectorAll('a[href*="compras-recomendadas.html"]').forEach((a) => {
        a.setAttribute('href', cfg.recommendedUrl);
      });
    }
    wireLoaderTransitions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
