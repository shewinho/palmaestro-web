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

  /* ==================== CAJA DE HERRAMIENTAS SEPARADA EN 3 CATEGORÍAS ==================== */
  function renderTools(tools, categories, activeFilter) {
    const slot = document.getElementById('pm-tools-slot');
    if (!slot || !Array.isArray(tools)) return;
    const cats = (Array.isArray(categories) && categories.length) ? categories : DEFAULT_CATEGORIES;
    const filter = activeFilter || 'all';

    const dayNum = calcDailyDayNumber('2026-12-01', 120);
    const dayTag = `Día #${String(dayNum).padStart(3, '0')} Hoy`;

    const groupsHtml = cats
      .filter((c) => filter === 'all' || c.id === filter)
      .map((cat) => {
        const items = tools.filter((t) => (t.category || 'creadores') === cat.id);
        if (!items.length) return '';
        const tilesHtml = items.map((tool) => {
          const st = THEME_STYLES[tool.theme] || THEME_STYLES.blue;
          const boxClass = tool.dashed ? 'pm-coupon' : 'pm-btn';
          const iconSvg = ICONS[tool.icon] || ICONS.wrench;
          const badgeText = tool.id === 'cachai-o-no' ? dayTag : (tool.badge || '');
          const isInternalAnchor = String(tool.url || '').includes('#blog');
          return `
            <a href="${escapeHtml(tool.url)}" class="pat-trigger ${st.pat} ${boxClass} pm-tool-tile ${isInternalAnchor ? '' : 'pm-tool-link'}">
              <div class="pm-tool-top">
                <div class="pm-tool-ico" style="background:${st.icoBg}; color:${st.icoColor};">${iconSvg}</div>
                <span class="pm-badge" style="background:${tool.badgeColor || '#FFF'}; color:${tool.badgeText || '#1F2536'};">${escapeHtml(badgeText)}</span>
              </div>
              <div>
                <h4 class="pm-title-xl pm-tool-name">${escapeHtml(tool.title)}</h4>
                <div class="pm-tech-italic" style="margin-top:4px;">${escapeHtml(tool.tech || '')}</div>
              </div>
              <p class="pm-tool-desc">${escapeHtml(tool.description || '')}</p>
            </a>
          `;
        }).join('');

        return `
          <section class="pm-tool-group" id="${escapeHtml(cat.anchor || cat.id)}" aria-label="${escapeHtml(cat.title)}">
            <div class="pm-group-head">
              <div>
                <div class="pm-group-title-wrap">
                  <span class="pm-group-dot" style="background:${escapeHtml(cat.accent || '#FFD000')};"></span>
                  <h3 class="pm-title-xl pm-group-title">${escapeHtml(cat.title)}</h3>
                </div>
                <div class="pm-tech-italic" style="margin-top:3px;">${escapeHtml(cat.subtitle || '')}</div>
              </div>
              <span class="pm-group-count">${items.length} ${items.length === 1 ? 'recurso' : 'recursos'}</span>
            </div>
            <div class="pm-tools-grid">${tilesHtml}</div>
          </section>
        `;
      }).join('');

    slot.innerHTML = groupsHtml;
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

    // Si llega con hash #creadores / #chasquilla / #datazos, aseguramos vista completa y scroll suave
    const hash = (window.location.hash || '').replace('#', '');
    if (['creadores', 'chasquilla', 'datazos'].includes(hash)) {
      setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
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
