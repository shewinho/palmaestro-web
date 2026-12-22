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

    // Inyecta botón de Cuenta / Iniciar sesión en la portada cuando carnetReady esté activado en config.json
    function readCarnetBadge() {
      try {
        const v2 = JSON.parse(localStorage.getItem('pm_carnet_badge_v2') || 'null');
        if (v2 && (v2.username || v2.nickname)) return v2;
        const v1 = JSON.parse(localStorage.getItem('pm_carnet_badge_v1') || 'null');
        if (v1 && (v1.nickname || v1.memberNumber)) return v1;
      } catch (_) {}
      return null;
    }

    function paintCarnetHeaderBtn(btn, badge) {
      if (!btn) return;
      if (badge && (badge.username || badge.nickname)) {
        const handle = badge.username ? `@${String(badge.username).slice(0, 16)}` : String(badge.nickname).slice(0, 16);
        const safePhoto = badge.avatarPhoto && /^data:image\/(webp|png|jpeg);base64,/i.test(badge.avatarPhoto) ? badge.avatarPhoto : '';
        const avatarHtml = safePhoto
          ? `<img src="${safePhoto}" alt="" style="width:22px;height:22px;border-radius:50%;object-fit:cover;border:1.8px solid #1F2536;background:#fff;flex-shrink:0;" />`
          : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
        btn.innerHTML = `${avatarHtml}<span>${escapeHtml(handle)}</span>`;
        btn.title = 'Abrir mi Cuenta y Carnet Pa´l Maestro';
      } else {
        btn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span>Iniciar sesión</span>`;
        btn.title = 'Iniciar sesión o crear Cuenta Pa´l Maestro';
      }
    }

    if (nav && cfg && cfg.carnetReady && !document.getElementById('pm-nav-carnet-btn')) {
      const carnetUrl = (cfg && cfg.carnetUrl) || 'https://www.palmaestro.xyz/p/carnet.html';
      const btn = document.createElement('a');
      btn.id = 'pm-nav-carnet-btn';
      btn.className = 'pm-btn pm-tool-link';
      btn.href = carnetUrl;
      btn.style.cssText = 'background:#FFD000;color:#1F2536;padding:6px 13px;font-size:12.5px;white-space:nowrap;display:inline-flex;align-items:center;gap:7px;';
      paintCarnetHeaderBtn(btn, readCarnetBadge());
      const searchForm = nav.querySelector('.pm-search-form');
      if (searchForm) nav.insertBefore(btn, searchForm);
      else nav.appendChild(btn);

      if (!window.__pmCarnetBadgeBound) {
        window.__pmCarnetBadgeBound = true;
        window.addEventListener('message', (ev) => {
          if (!ev || !ev.data || ev.data.type !== 'pm-auth-badge') return;
          try {
            if (ev.data.badge) localStorage.setItem('pm_carnet_badge_v2', JSON.stringify(ev.data.badge));
            else localStorage.removeItem('pm_carnet_badge_v2');
          } catch (_) {}
          paintCarnetHeaderBtn(document.getElementById('pm-nav-carnet-btn'), ev.data.badge || null);
        });
      }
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

  /* ==================== VISTAS VISUALES DE FUNCIONES (3 POR HERRAMIENTA · MESÓN DIGITAL) ==================== */
  function buildToolShowcase(tool, dayNum) {
    const dStr = '#' + String(dayNum || 14).padStart(3, '0');
    const S = {
      'meson-grafico': {
        bullets: [
          'Láminas tipo prensa, recortes y fichas técnicas sin programas pesados',
          'Ventanas retro Win95 / XP y cajas de texto editables en vivo',
          'Stickers troquelados die-cut con borde blanco y sombra',
          'Quita fondos PNG directo en tu navegador sin subir tus fotos'
        ],
        features: [
          {
            short: 'Ventanas & Prensa',
            title: 'Láminas de prensa y ventanas retro',
            desc: 'Combina titulares de diario, cajas estilo Win95/XP y trazos de cuaderno para portadas o Reels en segundos.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="20" y="20" width="188" height="132" rx="8" fill="#E2E8F0" stroke="#1F2536" stroke-width="2.5"/><rect x="20" y="20" width="188" height="24" rx="6" fill="#1C2754"/><text x="32" y="36" font-family="monospace" font-weight="900" font-size="11" fill="#FFD000">MESON_PRENSA.EXE</text><rect x="32" y="54" width="164" height="86" rx="4" fill="#FFFFFF" stroke="#1F2536" stroke-width="1.8"/><text x="114" y="88" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="16" fill="#1F2536">TITULAR PRENSA</text><rect x="46" y="102" width="136" height="8" rx="3" fill="#CBD5E1"/><rect x="46" y="116" width="102" height="8" rx="3" fill="#94A3B8"/><rect x="220" y="42" width="80" height="94" rx="10" fill="#FFD000" stroke="#1F2536" stroke-width="2.5"/><text x="260" y="76" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="#1F2536">RECORTES</text><text x="260" y="96" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#C92325">PNG 4K</text></svg>`
          },
          {
            short: 'Stickers Die-Cut',
            title: 'Stickers troquelados listos para redes',
            desc: 'Agrega contorno blanco grueso, rotación tipo fanzine y sombra dura a cualquier texto o figura.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><g transform="rotate(-6 112 92)"><rect x="42" y="46" width="142" height="90" rx="20" fill="#FFFFFF" stroke="#1F2536" stroke-width="3"/><rect x="52" y="56" width="122" height="70" rx="13" fill="#FFD000" stroke="#1F2536" stroke-width="2.5"/><text x="113" y="88" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="15" fill="#1F2536">STICKER</text><text x="113" y="108" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#C92325">BORDE BLANCO</text></g><circle cx="242" cy="92" r="44" fill="#FFFFFF" stroke="#1F2536" stroke-width="3"/><circle cx="242" cy="92" r="35" fill="#38BDF8" stroke="#1F2536" stroke-width="2"/><text x="242" y="90" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="#1F2536">DIE-CUT</text><text x="242" y="106" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10" fill="#1F2536">TRANSPARENTE</text></svg>`
          },
          {
            short: 'Quita Fondos',
            title: 'Recorte sin fondo 100% local',
            desc: 'Separa el sujeto del fondo directo en tu computador o celular y descarga en PNG transparente al instante.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#E2E8F0"/><path d="M160 0V180M192 0V180M224 0V180M256 0V180M288 0V180M160 30H320M160 60H320M160 90H320M160 120H320M160 150H320" stroke="#CBD5E1" stroke-width="1.5"/><rect x="0" y="0" width="160" height="180" fill="#38BDF8"/><circle cx="160" cy="84" r="44" fill="#FFD000" stroke="#1F2536" stroke-width="3"/><line x1="160" y1="16" x2="160" y2="164" stroke="#C92325" stroke-width="3" stroke-dasharray="6 4"/><rect x="22" y="138" width="112" height="24" rx="6" fill="#FFFFFF" stroke="#1F2536" stroke-width="2"/><text x="78" y="154" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10.5" fill="#1F2536">ORIGINAL</text><rect x="184" y="138" width="112" height="24" rx="6" fill="#22C55E" stroke="#1F2536" stroke-width="2"/><text x="240" y="154" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10.5" fill="#1F2536">SIN FONDO PNG</text></svg>`
          }
        ]
      },
      'pal-sub': {
        bullets: [
          'Subtítulos palabra por palabra pensados para Reels, Shorts y TikTok',
          'Arrastra la altura de los subtítulos para no tapar botones ni texto',
          'Exporta overlay transparente para CapCut, Premiere o DaVinci',
          'Descarga en MP4 1080p, SRT o ASS sin marca de agua'
        ],
        features: [
          {
            short: 'Palabra a Palabra',
            title: 'Resaltado sincronizado por palabra',
            desc: 'Destaca cada palabra mientras hablas con tipografía clara, borde grueso y lectura rápida en pantalla vertical.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1F2536"/><rect x="108" y="14" width="104" height="152" rx="14" fill="#1C2754" stroke="#FFF8EE" stroke-width="2.5"/><rect x="118" y="102" width="84" height="24" rx="6" fill="#FFD000" stroke="#1F2536" stroke-width="2"/><text x="160" y="118" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="11" fill="#1F2536">MAESTRO</text><text x="160" y="92" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="10" fill="#FFFFFF">DATO DEL DÍA</text><rect x="18" y="64" width="76" height="32" rx="8" fill="#22C55E" stroke="#1F2536" stroke-width="2"/><text x="56" y="84" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">9:16 REEL</text><rect x="226" y="64" width="76" height="32" rx="8" fill="#38BDF8" stroke="#1F2536" stroke-width="2"/><text x="264" y="84" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">SIN MARCA</text></svg>`
          },
          {
            short: 'Altura Libre',
            title: 'Posición segura arrastrando',
            desc: 'Mueve los subtítulos arriba, al centro o sobre la zona segura de Instagram y TikTok para que nunca los tape la interfaz.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="96" y="14" width="128" height="152" rx="14" fill="#1C2754" stroke="#1F2536" stroke-width="2.5"/><rect x="108" y="28" width="104" height="92" rx="6" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="5 4"/><rect x="114" y="62" width="92" height="24" rx="6" fill="#FFD000" stroke="#1F2536" stroke-width="2"/><text x="160" y="78" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="11" fill="#1F2536">ARRASTRA AQUÍ</text><path d="M254 44V130M246 54L254 44L262 54M246 120L254 130L262 120" fill="none" stroke="#C92325" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
          },
          {
            short: 'Overlay & SRT',
            title: 'Exportación para CapCut y Premiere',
            desc: 'Baja el video con subtítulos quemados en MP4, el archivo de texto SRT/ASS o un overlay limpio para montar sobre tu edición.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="26" y="42" width="82" height="96" rx="12" fill="#22C55E" stroke="#1F2536" stroke-width="2.5"/><text x="67" y="86" text-anchor="middle" font-family="monospace" font-weight="900" font-size="14" fill="#1F2536">OVERLAY</text><text x="67" y="106" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="10" fill="#1F2536">CAPCUT</text><rect x="120" y="42" width="82" height="96" rx="12" fill="#FFD000" stroke="#1F2536" stroke-width="2.5"/><text x="161" y="86" text-anchor="middle" font-family="monospace" font-weight="900" font-size="14" fill="#1F2536">MP4 HD</text><text x="161" y="106" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="10" fill="#1F2536">1080p</text><rect x="214" y="42" width="82" height="96" rx="12" fill="#38BDF8" stroke="#1F2536" stroke-width="2.5"/><text x="255" y="86" text-anchor="middle" font-family="monospace" font-weight="900" font-size="14" fill="#1F2536">SRT/ASS</text><text x="255" y="106" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="10" fill="#1F2536">PREMIERE</text></svg>`
          }
        ]
      },
      'pal-cuadro': {
        bullets: [
          'Pósters en 300 DPI listos para imprimir en A5, A4 o A3',
          'Modo Placa Reproductor de música con portada y barra de tiempo',
          'Llaveros acrílicos doble cara con medidas exactas de corte',
          'Código QR automático a Spotify, YouTube o ficha IMDb'
        ],
        features: [
          {
            short: 'Póster 300 DPI',
            title: 'Cuadros de películas, discos y fotos',
            desc: 'Arma láminas de cine, música o regalos personalizados con márgenes calibrados para imprenta en A5, A4 y A3.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#E0F7FF"/><rect x="44" y="18" width="110" height="144" rx="8" fill="#FFFFFF" stroke="#1F2536" stroke-width="3"/><rect x="56" y="30" width="86" height="82" rx="5" fill="#1C2754"/><circle cx="99" cy="71" r="24" fill="#FFD000"/><rect x="56" y="122" width="64" height="9" rx="3" fill="#1F2536"/><rect x="56" y="138" width="44" height="7" rx="3" fill="#94A3B8"/><rect x="176" y="38" width="108" height="104" rx="12" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="230" y="72" text-anchor="middle" font-family="monospace" font-weight="900" font-size="18" fill="#1C2754">300 DPI</text><text x="230" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="12" fill="#475569">A5 · A4 · A3</text><rect x="192" y="108" width="76" height="22" rx="6" fill="#FFD000"/><text x="230" y="123" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="10.5" fill="#1F2536">IMPRENTA OK</text></svg>`
          },
          {
            short: 'Placa Música',
            title: 'Placa estilo reproductor con QR',
            desc: 'Personaliza título, artista, foto y código escaneable de Spotify o YouTube para regalar o enmarcar.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="86" y="16" width="148" height="148" rx="14" fill="#FFF8EE" stroke="#1F2536" stroke-width="3"/><rect x="102" y="28" width="116" height="68" rx="8" fill="#C92325" stroke="#1F2536" stroke-width="2"/><circle cx="160" cy="62" r="20" fill="#FFD000"/><line x1="104" y1="112" x2="216" y2="112" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/><line x1="104" y1="112" x2="164" y2="112" stroke="#1F2536" stroke-width="4" stroke-linecap="round"/><circle cx="164" cy="112" r="5" fill="#1F2536"/><circle cx="160" cy="138" r="14" fill="#1F2536"/><polygon points="156,131 168,138 156,145" fill="#FFD000"/></svg>`
          },
          {
            short: 'Llaveros + QR',
            title: 'Llaveros doble cara listos para cortar',
            desc: 'Genera frente y reverso en tamaño exacto con código QR nítido listo para imprimir y armar llaveros.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="52" y="42" width="90" height="114" rx="14" fill="#FFFFFF" stroke="#1F2536" stroke-width="3"/><circle cx="97" cy="26" r="12" fill="none" stroke="#1F2536" stroke-width="3"/><rect x="64" y="56" width="66" height="64" rx="6" fill="#38BDF8" stroke="#1F2536" stroke-width="2"/><text x="97" y="142" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">FRENTE</text><rect x="178" y="42" width="90" height="114" rx="14" fill="#FFFFFF" stroke="#1F2536" stroke-width="3"/><circle cx="223" cy="26" r="12" fill="none" stroke="#1F2536" stroke-width="3"/><rect x="194" y="58" width="58" height="58" rx="4" fill="#1F2536"/><rect x="202" y="66" width="16" height="16" fill="#FFFFFF"/><rect x="228" y="66" width="16" height="16" fill="#FFFFFF"/><rect x="202" y="92" width="16" height="16" fill="#FFFFFF"/><text x="223" y="142" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">REVERSO QR</text></svg>`
          }
        ]
      },
      'ya-nomah': {
        bullets: [
          'Convierte imágenes (JPG, PNG, WEBP, SVG) y documentos al instante',
          'Taller PDF: une, divide, comprime y extrae texto OCR de escaneos',
          'Procesa audio, video y carpetas ZIP directo en tu equipo',
          '100% privado sin subir tus archivos a servidores externos'
        ],
        features: [
          {
            short: 'Taller PDF + OCR',
            title: 'Une, comprime y saca texto de PDFs',
            desc: 'Ordena páginas, baja el peso de presupuestos escaneados y convierte fotos de documentos a texto editable.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="28" y="34" width="84" height="112" rx="10" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="70" y="96" text-anchor="middle" font-family="monospace" font-weight="900" font-size="20" fill="#C92325">PDF</text><path d="M126 90H186M174 78L188 90L174 102" fill="none" stroke="#1C2754" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="202" y="34" width="90" height="112" rx="10" fill="#22C55E" stroke="#1F2536" stroke-width="2.5"/><text x="247" y="84" text-anchor="middle" font-family="monospace" font-weight="900" font-size="16" fill="#1F2536">OCR TXT</text><text x="247" y="108" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="11" fill="#1F2536">SIN NUBE</text></svg>`
          },
          {
            short: 'Fotos & WEBP',
            title: 'Conversor masivo de imágenes',
            desc: 'Transforma decenas de fotos entre JPG, PNG, WEBP y PDF sin perder nitidez ni límites diarios.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#E0F7FF"/><rect x="28" y="36" width="114" height="108" rx="12" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><polygon points="44,126 78,80 104,110 120,94 130,126" fill="#38BDF8"/><circle cx="110" cy="64" r="12" fill="#FFD000"/><rect x="174" y="36" width="118" height="30" rx="8" fill="#FFD000" stroke="#1F2536" stroke-width="2"/><text x="233" y="56" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">PNG · WEBP</text><rect x="174" y="76" width="118" height="30" rx="8" fill="#22C55E" stroke="#1F2536" stroke-width="2"/><text x="233" y="96" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">JPG LIVIANO</text><rect x="174" y="116" width="118" height="30" rx="8" fill="#FFFFFF" stroke="#1F2536" stroke-width="2"/><text x="233" y="136" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">LOTE ZIP</text></svg>`
          },
          {
            short: 'Audio & ZIP',
            title: 'Conversor local de audio, video y ZIP',
            desc: 'Extrae audio MP3/WAV, empaca carpetas en ZIP y trabaja sin depender de internet ni registros.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="28" y="40" width="264" height="100" rx="14" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><rect x="46" y="72" width="14" height="36" rx="4" fill="#C92325"/><rect x="68" y="56" width="14" height="68" rx="4" fill="#FFD000"/><rect x="90" y="64" width="14" height="52" rx="4" fill="#38BDF8"/><rect x="112" y="76" width="14" height="28" rx="4" fill="#22C55E"/><text x="210" y="84" text-anchor="middle" font-family="monospace" font-weight="900" font-size="15" fill="#1C2754">MP3 · WAV · ZIP</text><text x="210" y="108" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="11.5" fill="#475569">PROCESO LOCAL</text></svg>`
          }
        ]
      },
      descargador: {
        bullets: [
          'Compatible con YouTube, TikTok, Instagram Reels y X/Twitter',
          'Elige calidad de video MP4 o solo audio limpio en MP3 / WAV',
          'Sin ventanas emergentes, publicidad invasiva ni botones falsos',
          'Ideal para guardar tutoriales de obra y referencias técnicas'
        ],
        features: [
          {
            short: 'Pega y Elige',
            title: 'Un solo campo para todas las redes',
            desc: 'Pega el enlace de YouTube, TikTok, Instagram o X y analiza al instante todas las resoluciones disponibles.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="28" y="34" width="264" height="40" rx="10" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><text x="44" y="59" font-family="monospace" font-weight="800" font-size="12" fill="#475569">https://tiktok.com · youtube · ig</text><rect x="28" y="92" width="124" height="48" rx="10" fill="#22C55E" stroke="#1F2536" stroke-width="2.5"/><text x="90" y="121" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="14" fill="#1F2536">VIDEO MP4</text><rect x="168" y="92" width="124" height="48" rx="10" fill="#FFD000" stroke="#1F2536" stroke-width="2.5"/><text x="230" y="121" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="14" fill="#1F2536">AUDIO MP3</text></svg>`
          },
          {
            short: 'Video HD / Audio',
            title: 'Calidad verificada sin marcas de agua',
            desc: 'Descarga en 1080p, 720p o extrae solo el sonido para usarlo en tus propios videos o escucharlo sin señal.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="34" y="28" width="252" height="124" rx="14" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><rect x="52" y="46" width="216" height="28" rx="7" fill="#E0F7FF" stroke="#1F2536" stroke-width="2"/><text x="66" y="65" font-family="monospace" font-weight="900" font-size="12" fill="#1C2754">1080p FULL HD · MP4</text><rect x="52" y="84" width="216" height="28" rx="7" fill="#FFF3B0" stroke="#1F2536" stroke-width="2"/><text x="66" y="103" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">AUDIO PURO · MP3 / WAV</text><text x="160" y="138" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="11" fill="#166534">DESCARGA DIRECTA</text></svg>`
          },
          {
            short: 'Cero Popups',
            title: 'Motor limpio sin publicidad engañosa',
            desc: 'Sin pestañas de spam ni redirecciones raras: pegas el link, escoges el formato y bajas directo a tu dispositivo.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#ECFDF3"/><circle cx="160" cy="84" r="52" fill="#22C55E" stroke="#1F2536" stroke-width="3"/><path d="M136 84L154 102L186 66" fill="none" stroke="#1F2536" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="76" y="144" width="168" height="24" rx="8" fill="#FFFFFF" stroke="#1F2536" stroke-width="2"/><text x="160" y="160" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">0 POPUPS · 0 ANUNCIOS</text></svg>`
          }
        ]
      },
      'reglamentacion-termica': {
        bullets: [
          'Modelador 3D interactivo de muros capa por capa + corte técnico 2D en vivo',
          'Cálculo normativo Chile: DS N° 15 (9 zonas térmicas A–I) y Valor U / RT (NCh 853)',
          'Análisis higrotérmico de condensación superficial e intersticial (Res. Ex. 1802 y NCh 1973)',
          'Propuestas automáticas de mejora + exportación de Lámina 2D+3D PNG y Memoria PDF'
        ],
        features: [
          {
            short: 'Muro 3D + Zonas',
            title: 'Modelador 3D de muros y 9 zonas térmicas',
            desc: 'Elige tu comuna de Chile, arma las capas de tu muro en 3D y comprueba al tiro si cumples el Valor U del DS N° 15.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="34" y="28" width="252" height="124" rx="14" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><text x="160" y="76" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="16" fill="#1C2754">REGLAMENTACIÓN TÉRMICA 3D</text><text x="160" y="106" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#166534">DS N° 15 · NCh 853 · ZONAS A–I</text></svg>`
          },
          {
            short: 'Glaser & Corte 2D',
            title: 'Condensación superficial e intersticial (Glaser)',
            desc: 'Visualiza el perfil de temperatura, punto de rocío y corte técnico 2D según Res. Ex. 1802 MINVU y NCh 1973.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#E0F7FF"/><rect x="34" y="28" width="252" height="124" rx="14" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="160" y="78" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="15" fill="#1C2754">ANÁLISIS HIGROTÉRMICO</text><text x="160" y="106" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#C92325">GLASER · NCh 1973 · RES. 1802</text></svg>`
          },
          {
            short: 'Lámina & PDF',
            title: 'Mejoras constructivas y Memoria de Cálculo PDF',
            desc: 'Recibe soluciones reales para cumplir norma y descarga tu Lámina 2D+3D PNG o Memoria técnica en PDF.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#ECFDF3"/><rect x="34" y="28" width="252" height="124" rx="14" fill="#FFD000" stroke="#1F2536" stroke-width="2.5"/><text x="160" y="78" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="15" fill="#1F2536">MEMORIA PDF + LÁMINA PNG</text><text x="160" y="106" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1C2754">GRATIS · HECHO EN CHILE</text></svg>`
          }
        ]
      },
      cubicacion: {
        bullets: [
          '7 módulos en uno: Pintura, Cerámicos, Hormigón, Enfierradura, Metalcon, Techos y Conversor',
          'Dosificación chilena real IDIEM en sacos de cemento de 25 kg',
          'Planos SVG en vivo para estribos, tabiques y pendientes de techo',
          'Agrega porcentaje de merma y exporta lista de compra lista para ferretería'
        ],
        features: [
          {
            short: 'Hormigón 25 kg',
            title: 'Dosificación IDIEM en sacos de 25 kg',
            desc: 'Calcula cemento, ripio, arena y litros de agua exactos para radieres, cimientos y sobrecimientos en grados G15 a G30.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="34" y="34" width="110" height="114" rx="10" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><text x="89" y="70" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="15" fill="#1C2754">CEMENTO</text><rect x="52" y="84" width="74" height="24" rx="5" fill="#FFD000"/><text x="89" y="100" text-anchor="middle" font-family="monospace" font-weight="900" font-size="13" fill="#1F2536">25 KG</text><text x="89" y="130" text-anchor="middle" font-family="monospace" font-weight="800" font-size="10.5" fill="#475569">G20 · IDIEM</text><rect x="164" y="34" width="122" height="114" rx="10" fill="#E0F7FF" stroke="#1F2536" stroke-width="2.5"/><text x="225" y="64" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">ARENA + RIPIO</text><text x="225" y="92" text-anchor="middle" font-family="monospace" font-weight="900" font-size="16" fill="#166534">m³ EXACTOS</text><text x="225" y="122" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="11" fill="#1C2754">CARRETILLAS</text></svg>`
          },
          {
            short: 'Techos & Zinc',
            title: 'Cubiertas Zinc 5V, Acanalado y Teja',
            desc: 'Calcula planchas reales según pendiente, traslape lateral y longitudinal, OSB, fieltro y corte en SVG.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><path d="M0 45H320M0 90H320M0 135H320M80 0V180M160 0V180M240 0V180" stroke="#38BDF8" stroke-opacity="0.18"/><path d="M40 118L160 44L280 118" fill="none" stroke="#FFD000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="66" y="118" width="188" height="36" fill="rgba(255,248,238,0.12)" stroke="#FFF8EE" stroke-width="2"/><line x1="160" y1="44" x2="160" y2="118" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="5 4"/><rect x="108" y="126" width="104" height="20" rx="5" fill="#FFD000"/><text x="160" y="140" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10.5" fill="#1F2536">ZINC 5V · OSB</text></svg>`
          },
          {
            short: 'Enfierradura SVG',
            title: 'Enfierradura, estribos y alambre N°18',
            desc: 'Calcula barras de fierro, largo de estribos con dibujo SVG en vivo, traslapes y kilos de alambre negro N°18.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="26" y="28" width="126" height="124" rx="10" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><path d="M26 70H152M26 112H152M68 28V152M110 28V152" stroke="#38BDF8" stroke-width="2"/><rect x="44" y="76" width="90" height="26" rx="6" fill="#FFD000" stroke="#1F2536" stroke-width="2"/><text x="89" y="93" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10.5" fill="#1F2536">CERÁMICOS</text><rect x="168" y="28" width="126" height="124" rx="10" fill="#1C2754" stroke="#1F2536" stroke-width="2.5"/><path d="M188 46V134M216 46V134M244 46V134M272 46V134" stroke="#38BDF8" stroke-width="5"/><line x1="180" y1="46" x2="280" y2="46" stroke="#FFD000" stroke-width="5"/><line x1="180" y1="134" x2="280" y2="134" stroke="#FFD000" stroke-width="5"/><text x="231" y="96" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#FFFFFF">METALCON 40cm</text></svg>`
          }
        ]
      },
      tarifario: {
        bullets: [
          '22 partidas reales de construcción en Chile actualizadas 2026–2027',
          'Compara Mano de Obra vs Todo Costo por m² o unidad',
          'Ajuste por zona geográfica (Norte, Centro, Sur/Extremo), terminación e IVA',
          'Armador de presupuesto en vivo + 2 Excel .xls gratis con fórmulas'
        ],
        features: [
          {
            short: '22 Partidas CLP',
            title: 'Valores reales por m² en Chile',
            desc: 'Pintura, cerámica, radier, Metalcon, techumbre, electricidad y gasfitería con rangos de mercado chileno.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="24" y="22" width="272" height="136" rx="12" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><rect x="24" y="22" width="272" height="30" rx="10" fill="#1C2754"/><text x="40" y="42" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="#FFD000">TARIFARIO CHILE 2027 · CLP/m²</text><text x="40" y="76" font-family="system-ui,sans-serif" font-weight="800" font-size="12.5" fill="#1F2536">Pintura interior</text><text x="278" y="76" text-anchor="end" font-family="monospace" font-weight="900" font-size="13" fill="#166534">$6.000/m²</text><line x1="38" y1="88" x2="280" y2="88" stroke="#E2E8F0"/><text x="40" y="108" font-family="system-ui,sans-serif" font-weight="800" font-size="12.5" fill="#1F2536">Cerámica piso</text><text x="278" y="108" text-anchor="end" font-family="monospace" font-weight="900" font-size="13" fill="#166534">$25.000/m²</text><line x1="38" y1="120" x2="280" y2="120" stroke="#E2E8F0"/><text x="40" y="140" font-family="system-ui,sans-serif" font-weight="800" font-size="12.5" fill="#1F2536">Tabique Metalcon</text><text x="278" y="140" text-anchor="end" font-family="monospace" font-weight="900" font-size="13" fill="#166534">$14.500/m²</text></svg>`
          },
          {
            short: 'Presupuesto Vivo',
            title: 'Arma tu cotización y manda por WhatsApp',
            desc: 'Suma partidas con un clic, ajusta m², cambia entre boleta o IVA 19% y copia el desglose limpio para tu cliente.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="34" y="24" width="252" height="132" rx="14" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><text x="52" y="54" font-family="monospace" font-weight="900" font-size="12" fill="#475569">ZONA SUR +12% · TERMINACIÓN MEDIA</text><rect x="50" y="68" width="220" height="40" rx="8" fill="#FFD000" stroke="#1F2536" stroke-width="2"/><text x="160" y="94" text-anchor="middle" font-family="monospace" font-weight="900" font-size="18" fill="#1F2536">TOTAL $1.480.000</text><rect x="50" y="118" width="220" height="24" rx="6" fill="#22C55E" stroke="#1F2536" stroke-width="2"/><text x="160" y="134" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="11" fill="#1F2536">COPIAR PARA WHATSAPP</text></svg>`
          },
          {
            short: '2 Excels .xls',
            title: 'Planillas descargables con fórmulas listas',
            desc: 'Baja el Tarifario completo o tu presupuesto armado en archivo Excel real con fórmulas =SUMA y cálculo de IVA.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#ECFDF3"/><rect x="44" y="28" width="102" height="124" rx="12" fill="#22C55E" stroke="#1F2536" stroke-width="2.5"/><text x="95" y="88" text-anchor="middle" font-family="monospace" font-weight="900" font-size="22" fill="#1F2536">.XLS</text><text x="95" y="114" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="11" fill="#1F2536">TARIFARIO</text><rect x="174" y="28" width="102" height="124" rx="12" fill="#FFD000" stroke="#1F2536" stroke-width="2.5"/><text x="225" y="88" text-anchor="middle" font-family="monospace" font-weight="900" font-size="22" fill="#1F2536">.XLS</text><text x="225" y="114" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="11" fill="#1F2536">COTIZACIÓN</text></svg>`
          }
        ]
      },
      dimensionador: {
        bullets: [
          'Formatos reales de barraca chilena: Melamina 183×250 y Terciado/OSB 122×244',
          'Planos 2D en SVG por cada plancha con medidas y orientación de veta',
          'Calcula porcentaje de aprovechamiento y merma real con sierra (kerf)',
          'Suma metros exactos de tapacanto en los 4 cantos (L1, L2, A1, A2)'
        ],
        features: [
          {
            short: 'Planos 2D SVG',
            title: 'Despiece visual antes de ir a la barraca',
            desc: 'Acomoda automáticamente cada pieza en el tablero para gastar las menos planchas posibles y llevar el plano impreso.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="24" y="24" width="272" height="132" rx="8" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><rect x="32" y="32" width="116" height="68" fill="#38BDF8" stroke="#1F2536" stroke-width="2"/><text x="90" y="70" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">80×50 cm</text><rect x="154" y="32" width="84" height="68" fill="#FFD000" stroke="#1F2536" stroke-width="2"/><text x="196" y="70" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">60×50</text><rect x="32" y="106" width="206" height="42" fill="#22C55E" stroke="#1F2536" stroke-width="2"/><text x="135" y="131" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">140×25 cm · PIEZA 3</text><rect x="244" y="32" width="44" height="116" fill="#E2E8F0" stroke="#94A3B8" stroke-dasharray="4 3"/></svg>`
          },
          {
            short: 'Tapacanto 4 Lados',
            title: 'Cálculo exacto de metros de tapacanto',
            desc: 'Marca qué bordes llevan tapacanto (L1, L2, A1, A2) en cada pieza y obtén el metraje total listo para pedir.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="64" y="38" width="192" height="96" rx="6" fill="#E0F7FF" stroke="#1F2536" stroke-width="2.5"/><line x1="64" y1="38" x2="256" y2="38" stroke="#C92325" stroke-width="7"/><line x1="64" y1="38" x2="64" y2="134" stroke="#C92325" stroke-width="7"/><text x="160" y="28" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#C92325">L1 · CON TAPACANTO</text><text x="160" y="92" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="15" fill="#1C2754">PUERTA 70×40</text><rect x="86" y="144" width="148" height="24" rx="6" fill="#FFD000" stroke="#1F2536" stroke-width="2"/><text x="160" y="160" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">TOTAL: 18,4 METROS</text></svg>`
          },
          {
            short: 'Merma & Veta',
            title: 'Control de sierra y dirección de veta',
            desc: 'Respeta el sentido de la veta en melaminas madera, descuenta el espesor de disco (kerf) y revisa la merma real.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#E0F7FF"/><rect x="30" y="30" width="260" height="120" rx="14" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="50" y="64" font-family="system-ui,sans-serif" font-weight="900" font-size="14" fill="#1C2754">APROVECHAMIENTO REAL</text><rect x="50" y="80" width="220" height="26" rx="8" fill="#E2E8F0" stroke="#1F2536" stroke-width="2"/><rect x="50" y="80" width="188" height="26" rx="8" fill="#22C55E" stroke="#1F2536" stroke-width="2"/><text x="144" y="98" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">86% ÚTIL</text><text x="160" y="132" text-anchor="middle" font-family="monospace" font-weight="800" font-size="11.5" fill="#475569">MELAMINA 183×250 · KERF 4mm</text></svg>`
          }
        ]
      },
      excels: {
        bullets: [
          'Planillas de cubicación, costos y control de obra probadas en terreno',
          'Compatibles con Microsoft Excel, LibreOffice y Google Sheets',
          'Fórmulas abiertas y editables para adaptarlas a tu propia pega',
          'Descarga gratuita directa sin suscripciones'
        ],
        features: [
          {
            short: 'Fórmulas Listas',
            title: 'Hojas automatizadas de cubicación',
            desc: 'Ingresa tus medidas y deja que las fórmulas calculen totales, mermas y subtotales sin errores manuales.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#ECFDF3"/><rect x="28" y="24" width="264" height="132" rx="12" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><rect x="28" y="24" width="264" height="30" rx="10" fill="#22C55E"/><text x="44" y="44" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">fx  =SUMA(D2:D24) · OBRA.XLSX</text><path d="M28 84H292M28 118H292M112 54V156M200 54V156" stroke="#CBD5E1" stroke-width="1.5"/><rect x="202" y="120" width="88" height="34" fill="#FFF3B0"/><text x="246" y="142" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">TOTAL OK</text></svg>`
          },
          {
            short: 'Control Obra',
            title: 'Seguimiento de avances y materiales',
            desc: 'Ordena compras de ferretería, pagos por estado de avance y gastos diarios en una sola planilla clara.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="36" y="28" width="248" height="124" rx="12" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="54" y="58" font-family="system-ui,sans-serif" font-weight="900" font-size="13" fill="#1C2754">AVANCE DE PARTIDAS</text><rect x="54" y="72" width="180" height="16" rx="5" fill="#22C55E"/><rect x="54" y="98" width="132" height="16" rx="5" fill="#38BDF8"/><rect x="54" y="124" width="90" height="16" rx="5" fill="#FFD000"/></svg>`
          },
          {
            short: 'Sheets & Excel',
            title: 'Abre en celular, PC o Google Sheets',
            desc: 'Archivos livianos que puedes llevar en Google Drive para revisar precios y cubicaciones desde la misma obra.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="40" y="42" width="108" height="96" rx="12" fill="#22C55E" stroke="#1F2536" stroke-width="2.5"/><text x="94" y="90" text-anchor="middle" font-family="monospace" font-weight="900" font-size="16" fill="#1F2536">EXCEL</text><text x="94" y="112" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="11" fill="#1F2536">.XLSX / .XLS</text><rect x="172" y="42" width="108" height="96" rx="12" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><text x="226" y="90" text-anchor="middle" font-family="monospace" font-weight="900" font-size="15" fill="#1C2754">SHEETS</text><text x="226" y="112" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="11" fill="#475569">CELULAR OK</text></svg>`
          }
        ]
      },
      'cachai-o-no': {
        bullets: [
          'Pregunta nueva todos los días sincronizada con la serie de Reels',
          'Ruleta interactiva con 6 categorías y 120 preguntas reales de Chile',
          'Explicación técnica inmediata con norma NCh / OGUC en simple',
          'Sube de rango maestro y comparte tu puntaje con colegas'
        ],
        features: [
          {
            short: 'Pregunta Diaria',
            title: `Desafío diario ${dStr} en portada`,
            desc: 'Responde la pregunta del día, aprende la norma real detrás y compara si acertaste a la primera.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="34" y="24" width="252" height="132" rx="14" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><rect x="52" y="40" width="108" height="22" rx="6" fill="#C92325"/><text x="106" y="55" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#FFFFFF">DÍA ${dStr} HOY</text><text x="52" y="88" font-family="system-ui,sans-serif" font-weight="900" font-size="16" fill="#1F2536">¿CACHAI O NO?</text><rect x="52" y="106" width="66" height="30" rx="7" fill="#FFFFFF" stroke="#1F2536" stroke-width="2"/><text x="85" y="126" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">A</text><rect x="128" y="106" width="66" height="30" rx="7" fill="#22C55E" stroke="#1F2536" stroke-width="2"/><text x="161" y="126" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">B OK</text><rect x="204" y="106" width="66" height="30" rx="7" fill="#FFFFFF" stroke="#1F2536" stroke-width="2"/><text x="237" y="126" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">C</text></svg>`
          },
          {
            short: 'Ruleta 6 Áreas',
            title: 'Ruleta con 120 preguntas de obra real',
            desc: 'Gira entre Normativa, Estructura, Terminaciones, Ferretería, Instalaciones y Mitos de la obra chilena.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF2B8"/><circle cx="160" cy="92" r="62" fill="#FFD000" stroke="#1F2536" stroke-width="3"/><path d="M160 92L160 30A62 62 0 0 1 214 61Z" fill="#C92325"/><path d="M160 92L214 61A62 62 0 0 1 214 123Z" fill="#38BDF8"/><path d="M160 92L214 123A62 62 0 0 1 160 154Z" fill="#22C55E"/><path d="M160 92L160 154A62 62 0 0 1 106 123Z" fill="#1C2754"/><circle cx="160" cy="92" r="14" fill="#FFF8EE" stroke="#1F2536" stroke-width="3"/><polygon points="160,14 150,32 170,32" fill="#1F2536"/></svg>`
          },
          {
            short: 'Rango Maestro',
            title: 'Explicación NCh y tarjeta compartible',
            desc: 'Cada respuesta explica el porqué en chileno claro y te entrega un rango para compartir con tus colegas.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="44" y="28" width="232" height="124" rx="14" fill="#FFD000" stroke="#1F2536" stroke-width="3"/><text x="160" y="64" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#C92325">RANGO DESBLOQUEADO</text><text x="160" y="98" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="22" fill="#1F2536">MAESTRO SECO</text><rect x="86" y="114" width="148" height="24" rx="8" fill="#1C2754"/><text x="160" y="130" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#FFF8EE">120 PREGUNTAS</text></svg>`
          }
        ]
      },
      'ferre-de-julio': {
        bullets: [
          'Catálogo curado con herramientas y accesorios probados por Julio',
          'Búsqueda instantánea por palabra clave o número de video',
          'Enlaces directos sin perder tiempo buscando el modelo correcto',
          'Actualizado semana a semana con nuevos hallazgos de ferretería'
        ],
        features: [
          {
            short: 'Buscar Palabra',
            title: 'Encuentra el producto del video al tiro',
            desc: 'Escribe la palabra clave que viste en Instagram o TikTok y salta directo al enlace verificado.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="26" y="34" width="268" height="112" rx="14" fill="#1C2754" stroke="#1F2536" stroke-width="2.5"/><text x="48" y="66" font-family="system-ui,sans-serif" font-weight="900" font-size="18" fill="#FFD000">LA FERRE DE JULIO</text><rect x="48" y="82" width="224" height="36" rx="9" fill="#FFFFFF" stroke="#1F2536" stroke-width="2"/><text x="64" y="105" font-family="monospace" font-weight="800" font-size="12" fill="#475569">Buscar: nivel láser, broca...</text></svg>`
          },
          {
            short: 'Hallazgos Julio',
            title: 'Fijaciones y gadgets útiles de verdad',
            desc: 'Selección honesta de accesorios que sí ahorran tiempo en taller, armado de muebles y obra.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF2B8"/><rect x="26" y="32" width="126" height="116" rx="12" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><rect x="40" y="46" width="98" height="48" rx="8" fill="#38BDF8"/><text x="89" y="114" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="#1F2536">MEDICIÓN</text><text x="89" y="132" text-anchor="middle" font-family="monospace" font-weight="800" font-size="10" fill="#166534">VERIFICADO</text><rect x="168" y="32" width="126" height="116" rx="12" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><rect x="182" y="46" width="98" height="48" rx="8" fill="#FFD000"/><text x="231" y="114" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="#1F2536">FIJACIONES</text><text x="231" y="132" text-anchor="middle" font-family="monospace" font-weight="800" font-size="10" fill="#166534">LINK DIRECTO</text></svg>`
          },
          {
            short: 'Links Directos',
            title: 'Catálogo ordenado por categoría',
            desc: 'Filtra entre medición, corte, fijaciones y taller para guardar tus próximos encargos.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="44" y="38" width="232" height="104" rx="14" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><rect x="64" y="58" width="88" height="26" rx="7" fill="#FFD000" stroke="#1F2536" stroke-width="2"/><text x="108" y="75" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">TALLER</text><rect x="166" y="58" width="90" height="26" rx="7" fill="#38BDF8" stroke="#1F2536" stroke-width="2"/><text x="211" y="75" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1F2536">OBRA</text><rect x="64" y="96" width="192" height="28" rx="8" fill="#22C55E" stroke="#1F2536" stroke-width="2"/><text x="160" y="115" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="#1F2536">IR AL CATÁLOGO →</text></svg>`
          }
        ]
      },
      glosario: {
        bullets: [
          '24 fichas técnicas con materiales reales del mercado chileno',
          'Cómo pedir cada producto en mesón de ferretería sin enredos',
          'Normas NCh de referencia y precios orientativos 2026–2027',
          'Errores típicos de obra explicados para ahorrarte plata'
        ],
        features: [
          {
            short: '24 Fichas NCh',
            title: 'Materiales explicados en chileno claro',
            desc: 'Volcanita ST/RH/RF, Metalcon 0,5 vs 0,85, OSB, terciado estructural, cemento 25 kg y tuberías PPR/PVC.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#E0F7FF"/><rect x="24" y="24" width="128" height="132" rx="12" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="38" y="50" font-family="monospace" font-weight="900" font-size="10.5" fill="#1C2754">NCh 146</text><text x="38" y="78" font-family="system-ui,sans-serif" font-weight="900" font-size="14" fill="#1F2536">Volcanita</text><text x="38" y="102" font-family="monospace" font-weight="900" font-size="11.5" fill="#166534">$6.700–$7.300</text><rect x="38" y="118" width="96" height="20" rx="5" fill="#FFF3B0"/><rect x="168" y="24" width="128" height="132" rx="12" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="182" y="50" font-family="monospace" font-weight="900" font-size="10.5" fill="#1C2754">NCh 204</text><text x="182" y="78" font-family="system-ui,sans-serif" font-weight="900" font-size="14" fill="#1F2536">Metalcon</text><text x="182" y="102" font-family="monospace" font-weight="900" font-size="11.5" fill="#166534">0,5 / 0,85 mm</text><rect x="182" y="118" width="96" height="20" rx="5" fill="#FFD000"/></svg>`
          },
          {
            short: 'Cómo Pedirlo',
            title: 'Frase exacta para el mesón ferretero',
            desc: 'Cada ficha trae el formato comercial (espesor, largo, rendimiento) y cómo pedirlo para que no te vendan otra cosa.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="32" y="28" width="256" height="124" rx="14" fill="#1C2754" stroke="#1F2536" stroke-width="2.5"/><text x="52" y="58" font-family="monospace" font-weight="900" font-size="11" fill="#FFD000">CÓMO PEDIR EN FERRETERÍA</text><rect x="50" y="72" width="220" height="62" rx="8" fill="#FFF8EE"/><text x="64" y="98" font-family="system-ui,sans-serif" font-weight="900" font-size="12.5" fill="#1F2536">"Plancha OSB 11,1 mm</text><text x="64" y="118" font-family="system-ui,sans-serif" font-weight="900" font-size="12.5" fill="#1F2536">estructural 1,22×2,44 m"</text></svg>`
          },
          {
            short: 'Ojo en Obra',
            title: 'Alertas y errores típicos que cuestan caro',
            desc: 'Evita usar Volcanita blanca en baños, mezclar perfiles sin tornillo punta broca o comprar espesores insuficientes.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FADCD9"/><rect x="38" y="30" width="244" height="120" rx="14" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><rect x="56" y="48" width="112" height="24" rx="6" fill="#C92325"/><text x="112" y="64" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#FFFFFF">OJO EN OBRA</text><text x="56" y="98" font-family="system-ui,sans-serif" font-weight="900" font-size="13.5" fill="#1F2536">Evita fallas de compra</text><text x="56" y="122" font-family="system-ui,sans-serif" font-weight="700" font-size="12" fill="#475569">Buscador + filtro por rubro</text></svg>`
          }
        ]
      },
      'articulos-meson': {
        bullets: [
          'Guías prácticas de construcción, normativa y mantención de casa',
          'Explicaciones paso a paso sin tecnicismos innecesarios',
          'Conectadas directo a las calculadoras del mesón',
          'Lectura rápida pensada para consultar desde el celular'
        ],
        features: [
          {
            short: 'Guías de Obra',
            title: 'Artículos claros para resolver dudas',
            desc: 'Lee consejos sobre aislación, techos, revestimientos y presupuestos antes de empezar tu proyecto.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="42" y="22" width="236" height="136" rx="12" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><rect x="60" y="40" width="124" height="22" rx="6" fill="#38BDF8"/><text x="122" y="55" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10.5" fill="#1F2536">CUADERNO DE OBRA</text><rect x="60" y="76" width="200" height="12" rx="4" fill="#1F2536"/><rect x="60" y="100" width="168" height="10" rx="4" fill="#94A3B8"/><rect x="60" y="120" width="140" height="10" rx="4" fill="#CBD5E1"/></svg>`
          },
          {
            short: 'Norma Simple',
            title: 'OGUC y NCh bajadas a tierra',
            desc: 'Entiende medidas mínimas, pendientes y buenas prácticas constructivas con ejemplos cotidianos de Chile.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="44" y="34" width="232" height="112" rx="14" fill="#FFF8EE" stroke="#1F2536" stroke-width="2.5"/><text x="160" y="76" text-anchor="middle" font-family="monospace" font-weight="900" font-size="18" fill="#1C2754">OGUC · NCh</text><text x="160" y="104" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="13" fill="#475569">EXPLICADAS EN SIMPLE</text></svg>`
          },
          {
            short: 'Tips de Taller',
            title: 'Lecturas conectadas a tus herramientas',
            desc: 'Cada nota te lleva directo a la calculadora o planilla exacta para aplicar el dato de inmediato.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#E0F7FF"/><rect x="44" y="34" width="232" height="112" rx="14" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><rect x="64" y="54" width="192" height="32" rx="8" fill="#FFD000" stroke="#1F2536" stroke-width="2"/><text x="160" y="75" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="13" fill="#1F2536">LEER Y CALCULAR</text><text x="160" y="118" text-anchor="middle" font-family="monospace" font-weight="800" font-size="11.5" fill="#1C2754">PA´L MAESTRO BLOG</text></svg>`
          }
        ]
      },
      'app-movil': {
        bullets: [
          'Instala gratis como app en Android, iPhone y PC sin tienda',
          'Incluye Cubicación 7-en-1, Dimensionador 2D, Tarifario y Glosario',
          'Funciona en modo sin señal (offline) dentro de obras y subterráneos',
          'Liviana, sin cuentas obligatorias y siempre actualizada'
        ],
        features: [
          {
            short: 'Modo Sin Señal',
            title: 'Calcula en terreno aunque no haya internet',
            desc: 'Guarda las calculadoras de obra en caché local para cubicar hormigón, techos o tabiques sin señal móvil.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="108" y="14" width="104" height="152" rx="18" fill="#FFF8EE" stroke="#1F2536" stroke-width="3"/><rect x="120" y="32" width="80" height="24" rx="6" fill="#FFD000"/><text x="160" y="48" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="10.5" fill="#1F2536">APP MAESTRO</text><rect x="120" y="64" width="37" height="32" rx="6" fill="#38BDF8"/><rect x="163" y="64" width="37" height="32" rx="6" fill="#22C55E"/><rect x="120" y="106" width="80" height="26" rx="6" fill="#1C2754"/><text x="160" y="123" text-anchor="middle" font-family="monospace" font-weight="900" font-size="10" fill="#FFD000">OFFLINE OK</text></svg>`
          },
          {
            short: '4 Apps en 1',
            title: 'Tus herramientas de obra en el bolsillo',
            desc: 'Cambia entre Cubicación, Dimensionador, Tarifario 2027 y Glosario con un toque desde la barra inferior.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="34" y="30" width="120" height="54" rx="10" fill="#FFD000" stroke="#1F2536" stroke-width="2.5"/><text x="94" y="62" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="#1F2536">CUBICACIÓN</text><rect x="166" y="30" width="120" height="54" rx="10" fill="#38BDF8" stroke="#1F2536" stroke-width="2.5"/><text x="226" y="62" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="#1F2536">PLANOS 2D</text><rect x="34" y="96" width="120" height="54" rx="10" fill="#22C55E" stroke="#1F2536" stroke-width="2.5"/><text x="94" y="128" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="#1F2536">TARIFARIO</text><rect x="166" y="96" width="120" height="54" rx="10" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="226" y="128" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="12" fill="#1F2536">GLOSARIO</text></svg>`
          },
          {
            short: 'Instalar Gratis',
            title: 'Acceso directo en pantalla de inicio',
            desc: 'Sin llenar la memoria del teléfono: toca "Instalar app" y queda igual que una aplicación nativa.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#E0F7FF"/><rect x="46" y="34" width="228" height="112" rx="16" fill="#FFFFFF" stroke="#1F2536" stroke-width="2.5"/><text x="160" y="72" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="16" fill="#1C2754">ANDROID · IPHONE · PC</text><rect x="82" y="92" width="156" height="34" rx="10" fill="#FFD000" stroke="#1F2536" stroke-width="2.5"/><text x="160" y="114" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="13" fill="#1F2536">INSTALAR PWA</text></svg>`
          }
        ]
      },
      carnet: {
        bullets: [
          'Creador de personaje 3D estilo dibujo Paint giratorio en 360°',
          'Accesorios chilenos: casco de obra, overol, chaleco reflectante, mate y huincha',
          'Descarga tu Carnet Oficial en PNG e Historia 9:16 lista para Instagram y TikTok',
          'Cuenta gratis con Google para desbloquear recursos exclusivos y concursos'
        ],
        features: [
          {
            short: 'Personaje 3D',
            title: 'Creador 3D tipo Cartoon/Paint giratorio',
            desc: 'Elige pelo, colores, ojos que parpadean, bocas, lentes, casco amarillo, chaleco reflectante y mate o huincha.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF8EE"/><rect x="92" y="20" width="136" height="140" rx="22" fill="#E0F7FF" stroke="#1F2536" stroke-width="3"/><circle cx="160" cy="84" r="36" fill="#F6C79F" stroke="#1F2536" stroke-width="3"/><path d="M122 72 Q160 36 198 72 Z" fill="#FFD000" stroke="#1F2536" stroke-width="3"/><text x="160" y="144" text-anchor="middle" font-family="monospace" font-weight="900" font-size="11" fill="#1C2754">3D PAINT · 360°</text></svg>`
          },
          {
            short: 'Carnet + Historia',
            title: 'Credencial PNG y formato Historia IG 9:16',
            desc: 'Descarga tu Carnet Oficial con número de socio, apodo, rubro, timbre rojo y versión vertical para redes.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#1C2754"/><rect x="34" y="26" width="252" height="128" rx="14" fill="#FFF8EE" stroke="#1F2536" stroke-width="3"/><rect x="34" y="26" width="252" height="32" rx="10" fill="#FFD000"/><text x="160" y="47" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="13" fill="#1F2536">CARNET PA´L MAESTRO</text><rect x="52" y="72" width="64" height="66" rx="8" fill="#38BDF8" stroke="#1F2536" stroke-width="2"/><rect x="130" y="76" width="136" height="16" rx="4" fill="#1F2536"/><rect x="130" y="102" width="102" height="12" rx="4" fill="#94A3B8"/><rect x="130" y="122" width="84" height="16" rx="4" fill="#22C55E"/></svg>`
          },
          {
            short: 'Exclusivos y Sorteos',
            title: 'Recursos privados y concursos en 1 clic',
            desc: 'Inicia sesión con Google o correo para abrir descargables exclusivos y participar en sorteos con tu número de carnet.',
            svg: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#FFF2B8"/><rect x="36" y="30" width="248" height="120" rx="14" fill="#FFFFFF" stroke="#1F2536" stroke-width="3"/><text x="160" y="66" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="15" fill="#C92325">CONCURSOS Y RECURSOS</text><rect x="64" y="84" width="192" height="36" rx="10" fill="#22C55E" stroke="#1F2536" stroke-width="2.5"/><text x="160" y="107" text-anchor="middle" font-family="monospace" font-weight="900" font-size="12" fill="#1F2536">PARTICIPAR EN 1 CLIC</text></svg>`
          }
        ]
      }
    };
    const found = S[tool.id];
    if (found) return found;
    const fallbackTags = String(tool.tech || '').split('·').map((x) => x.trim()).filter(Boolean);
    return {
      bullets: [
        tool.description || 'Herramienta gratuita del mesón digital Pa´l Maestro',
        fallbackTags[0] || 'Gratis y directa en tu navegador',
        fallbackTags[1] || 'Pensada para Chile y uso en obra o taller',
        fallbackTags[2] || 'Sin registros obligatorios'
      ],
      features: [
        { short: 'Vista 1', title: tool.title, desc: tool.description || '', svg: S.cubicacion.features[0].svg },
        { short: 'Vista 2', title: 'Uso rápido', desc: tool.tech || '', svg: S.cubicacion.features[1].svg },
        { short: 'Vista 3', title: 'Gratis en Chile', desc: 'Abre directo desde PC o celular.', svg: S.cubicacion.features[2].svg }
      ]
    };
  }

  let currentToolViewMode = 'carousel';
  let currentWiiFilter = 'all';
  let currentWiiIndex = 0;
  let hoverLockUntilLeave = false;
  let activeModalTool = null;
  let activeModalFeatureIdx = 0;
  let lastSlideDir = '';
  let lastModalFeatDir = '';
  let modalCloseTimer = null;
  const preloadedPreviews = new Set();

  function getPreviewUrl(toolId, num) {
    return `${BASE_URL}/theme/previews/${encodeURIComponent(toolId)}-${num}.webp?v=20261214`;
  }

  function preloadPreviewsFor(toolsArr) {
    (toolsArr || []).forEach((t) => {
      if (!t || !t.id) return;
      [1, 2, 3].forEach((n) => {
        const u = getPreviewUrl(t.id, n);
        if (preloadedPreviews.has(u)) return;
        preloadedPreviews.add(u);
        const im = new Image();
        im.decoding = 'async';
        im.src = u;
      });
    });
  }

  function renderFeatureMedia(toolId, idx, feat, eager) {
    const src = getPreviewUrl(toolId, idx + 1);
    const alt = escapeHtml(`${feat.title || feat.short || toolId}`);
    return `<img src="${escapeHtml(src)}" alt="${alt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='block';" /><div style="display:none;width:100%;height:100%;">${feat.svg || ''}</div>`;
  }

  /* ==================== MODAL EXPANDIDO DE HERRAMIENTA (BOCETO 2) ==================== */
  function ensureWiiModal() {
    let backdrop = document.getElementById('pm-wii-modal-backdrop');
    if (backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.id = 'pm-wii-modal-backdrop';
    backdrop.className = 'pm-wii-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML = `<div class="pm-wii-modal-frame" id="pm-wii-modal-frame"></div>`;
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeWiiModal();
    });
    document.addEventListener('keydown', (e) => {
      if (!backdrop.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeWiiModal();
      if (e.key === 'ArrowRight') stepWiiModalFeature(1);
      if (e.key === 'ArrowLeft') stepWiiModalFeature(-1);
    });
    return backdrop;
  }

  function closeWiiModal() {
    const backdrop = document.getElementById('pm-wii-modal-backdrop');
    if (!backdrop || !backdrop.classList.contains('is-open')) return;
    if (modalCloseTimer) { clearTimeout(modalCloseTimer); modalCloseTimer = null; }
    backdrop.classList.add('is-closing');
    hoverLockUntilLeave = true;
    modalCloseTimer = setTimeout(() => {
      backdrop.classList.remove('is-open', 'is-closing');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      activeModalTool = null;
      modalCloseTimer = null;
    }, 170);
  }

  function stepWiiModalFeature(delta) {
    if (!activeModalTool) return;
    const total = activeModalTool._showcase.features.length;
    lastModalFeatDir = delta >= 0 ? 'next' : 'prev';
    activeModalFeatureIdx = (activeModalFeatureIdx + delta + total) % total;
    renderWiiModalContent();
  }

  function renderWiiModalContent() {
    const frame = document.getElementById('pm-wii-modal-frame');
    if (!frame || !activeModalTool) return;
    const tool = activeModalTool;
    const sc = tool._showcase;
    const feat = sc.features[activeModalFeatureIdx] || sc.features[0];
    const cat = tool._cat || { shortTitle: 'Herramienta', accent: '#FFD000' };
    const isInternalAnchor = String(tool.url || '').includes('#blog');
    const featAnimClass = lastModalFeatDir === 'next' ? ' anim-feat-next' : (lastModalFeatDir === 'prev' ? ' anim-feat-prev' : '');

    frame.setAttribute('data-theme', tool.category || 'chasquilla');
    frame.innerHTML = `
      <div class="pm-wii-modal-top">
        <button type="button" class="pm-wii-modal-close" id="pm-wii-modal-close" aria-label="Cerrar vista">&times;</button>
        <div class="pm-wii-hero-badges">
          <span class="pm-wii-pill-badge">
            <span class="pm-dd-dot" style="background:${escapeHtml(cat.accent || '#FFD000')};"></span>
            ${escapeHtml(cat.shortTitle || cat.title)}
          </span>
          ${tool._badgeText ? `<span class="pm-wii-pill-badge" style="background:${escapeHtml(tool.badgeColor || '#FFF8EE')};color:${escapeHtml(tool.badgeText || '#1F2536')};">${escapeHtml(tool._badgeText)}</span>` : ''}
        </div>
        <h3 class="pm-title-xl pm-wii-modal-title">${escapeHtml(tool.title)}</h3>
        <ul class="pm-wii-bullets">
          ${sc.bullets.map((b) => `<li><span class="pm-wii-plus">+</span><span>${escapeHtml(b)}</span></li>`).join('')}
        </ul>
        <a href="${escapeHtml(tool.url)}" class="pm-wii-enter-btn ${isInternalAnchor ? '' : 'pm-tool-link'}" id="pm-wii-enter-btn">
          <span>ENTRAR</span>
          <span class="pm-wii-enter-arrow" aria-hidden="true">→</span>
        </a>
      </div>

      <div class="pm-wii-func-carousel" id="pm-wii-func-carousel">
        <button type="button" class="pm-wii-func-nav prev" id="pm-wii-func-prev" aria-label="Función anterior"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 4L6 12l10 8z"/></svg></button>
        <div class="pm-wii-func-box${featAnimClass}" id="pm-wii-func-box">
          <div class="pm-wii-func-art">${renderFeatureMedia(tool.id, activeModalFeatureIdx, feat, true)}</div>
          <div class="pm-wii-func-copy">
            <span class="pm-wii-func-kicker">Función ${activeModalFeatureIdx + 1} de ${sc.features.length}</span>
            <h4 class="pm-wii-func-name">${escapeHtml(feat.title)}</h4>
            <p class="pm-wii-func-desc">${escapeHtml(feat.desc)}</p>
          </div>
        </div>
        <button type="button" class="pm-wii-func-nav next" id="pm-wii-func-next" aria-label="Función siguiente"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 4l10 8-10 8z"/></svg></button>
      </div>

      <div class="pm-wii-func-pills">
        ${sc.features.map((f, idx) => `<button type="button" class="pm-wii-func-pill${idx === activeModalFeatureIdx ? ' is-active' : ''}" data-fidx="${idx}">${idx + 1}. ${escapeHtml(f.short)}</button>`).join('')}
      </div>
    `;

    const closeBtn = document.getElementById('pm-wii-modal-close');
    const prevBtn = document.getElementById('pm-wii-func-prev');
    const nextBtn = document.getElementById('pm-wii-func-next');
    const enterBtn = document.getElementById('pm-wii-enter-btn');
    const funcBox = document.getElementById('pm-wii-func-box');

    if (closeBtn) closeBtn.addEventListener('click', closeWiiModal);
    if (prevBtn) prevBtn.addEventListener('click', () => stepWiiModalFeature(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepWiiModalFeature(1));
    if (enterBtn && isInternalAnchor) enterBtn.addEventListener('click', closeWiiModal);
    frame.querySelectorAll('.pm-wii-func-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextIdx = Number(btn.dataset.fidx) || 0;
        lastModalFeatDir = nextIdx >= activeModalFeatureIdx ? 'next' : 'prev';
        activeModalFeatureIdx = nextIdx;
        renderWiiModalContent();
      });
    });

    // Swipe táctil dentro del carrusel de funciones del modal
    if (funcBox) {
      let sx = 0;
      funcBox.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
      funcBox.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 42) stepWiiModalFeature(dx < 0 ? 1 : -1);
      }, { passive: true });
    }
  }

  function openWiiModal(tool, featureIdx, cat, badgeText, dayNum) {
    const backdrop = ensureWiiModal();
    if (modalCloseTimer) { clearTimeout(modalCloseTimer); modalCloseTimer = null; }
    backdrop.classList.remove('is-closing');
    activeModalTool = Object.assign({}, tool, {
      _cat: cat,
      _badgeText: badgeText,
      _showcase: buildToolShowcase(tool, dayNum)
    });
    activeModalFeatureIdx = Math.max(0, Math.min(2, Number(featureIdx) || 0));
    lastModalFeatDir = '';
    preloadPreviewsFor([tool]);
    renderWiiModalContent();
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  /* ==================== MENÚ WII COVERFLOW + DOCK DE SECCIONES (BOCETO 1) ==================== */
  function renderTools(tools, categories, activeFilter, resetIndex) {
    const slot = document.getElementById('pm-tools-slot');
    if (!slot || !Array.isArray(tools)) return;
    const toolboxCard = slot.closest('.pm-toolbox-card');
    if (toolboxCard) toolboxCard.classList.add('pm-wii-mounted');

    const cats = (Array.isArray(categories) && categories.length) ? categories : DEFAULT_CATEGORIES;
    const catMap = {};
    cats.forEach((c) => { catMap[c.id] = c; });
    currentWiiFilter = activeFilter || 'all';

    const dayNum = calcDailyDayNumber('2026-12-01', 120);
    const dayTag = `Día #${String(dayNum).padStart(3, '0')} Hoy`;
    const filtered = tools.filter((t) => currentWiiFilter === 'all' || (t.category || 'creadores') === currentWiiFilter);
    if (!filtered.length) return;

    if (resetIndex || currentWiiIndex >= filtered.length || currentWiiIndex < 0) {
      currentWiiIndex = 0;
    }

    const counts = {
      all: tools.length,
      creadores: tools.filter((t) => (t.category || 'creadores') === 'creadores').length,
      datazos: tools.filter((t) => t.category === 'datazos').length,
      chasquilla: tools.filter((t) => t.category === 'chasquilla').length
    };

    const dockHtml = `
      <div class="pm-wii-dock-row">
        <div class="pm-wii-dock" role="tablist" aria-label="Secciones de herramientas">
          <button type="button" class="pm-wii-tab${currentWiiFilter === 'creadores' ? ' is-active' : ''}" data-cat="creadores" role="tab" aria-selected="${currentWiiFilter === 'creadores'}">
            <span>Creadores</span><span class="pm-wii-tab-count">${counts.creadores}</span>
          </button>
          <button type="button" class="pm-wii-tab${currentWiiFilter === 'datazos' ? ' is-active' : ''}" data-cat="datazos" role="tab" aria-selected="${currentWiiFilter === 'datazos'}">
            <span>Datazos</span><span class="pm-wii-tab-count">${counts.datazos}</span>
          </button>
          <button type="button" class="pm-wii-tab${currentWiiFilter === 'chasquilla' ? ' is-active' : ''}" data-cat="chasquilla" role="tab" aria-selected="${currentWiiFilter === 'chasquilla'}">
            <span>Chasquilla</span><span class="pm-wii-tab-count">${counts.chasquilla}</span>
          </button>
          <button type="button" class="pm-wii-tab${currentWiiFilter === 'all' ? ' is-active' : ''}" data-cat="all" role="tab" aria-selected="${currentWiiFilter === 'all'}">
            <span>Todas</span><span class="pm-wii-tab-count">${counts.all}</span>
          </button>
        </div>
        <button type="button" class="pm-ch-view-btn" id="pm-ch-toggle-view">${currentToolViewMode === 'grid' ? 'Modo Visor Wii' : 'Ver todas en grilla'}</button>
      </div>
    `;

    let bodyHtml = '';
    if (currentToolViewMode === 'grid') {
      const gridCards = filtered.map((tool, idx) => {
        const cat = catMap[tool.category] || { shortTitle: 'Herramienta', accent: '#FFD000' };
        const sc = buildToolShowcase(tool, dayNum);
        const badgeText = tool.id === 'cachai-o-no' ? dayTag : (tool.badge || '');
        return `
          <div class="pm-wii-grid-card" data-gidx="${idx}" tabindex="0" role="button" aria-label="Ver funciones de ${escapeHtml(tool.title)}">
            <div class="pm-wii-grid-art">${renderFeatureMedia(tool.id, 0, sc.features[0], idx < 3)}</div>
            <div class="pm-wii-grid-body">
              <div class="pm-wii-hero-badges">
                <span class="pm-wii-pill-badge"><span class="pm-dd-dot" style="background:${escapeHtml(cat.accent || '#FFD000')};"></span>${escapeHtml(cat.shortTitle || cat.title)}</span>
                ${badgeText ? `<span class="pm-wii-pill-badge" style="background:${escapeHtml(tool.badgeColor || '#FFF8EE')};color:${escapeHtml(tool.badgeText || '#1F2536')};">${escapeHtml(badgeText)}</span>` : ''}
              </div>
              <h3 class="pm-title-xl">${escapeHtml(tool.title)}</h3>
              <p>${escapeHtml(tool.description || '')}</p>
              <div class="pm-wii-grid-actions">
                <span>Ver 3 funciones</span>
                <a href="${escapeHtml(tool.url)}" class="pm-wii-quick-open" onclick="event.stopPropagation()">Entrar →</a>
              </div>
            </div>
          </div>
        `;
      }).join('');
      bodyHtml = `
        <div class="pm-wii-meta-bar">
          <span class="pm-ch-counter">${filtered.length} herramientas · toca cualquiera para ver sus 3 funciones o entra directo</span>
        </div>
        <div class="pm-wii-grid">${gridCards}</div>
      `;
    } else {
      const total = filtered.length;
      const activeTool = filtered[currentWiiIndex];
      const prevTool = filtered[(currentWiiIndex - 1 + total) % total];
      const nextTool = filtered[(currentWiiIndex + 1) % total];
      const activeCat = catMap[activeTool.category] || { shortTitle: 'Herramienta', accent: '#FFD000' };
      const badgeText = activeTool.id === 'cachai-o-no' ? dayTag : (activeTool.badge || '');
      const sc = buildToolShowcase(activeTool, dayNum);
      const stageTheme = currentWiiFilter === 'all' ? (activeTool.category || 'chasquilla') : currentWiiFilter;
      const isInternalAnchor = String(activeTool.url || '').includes('#blog');
      const animClass = lastSlideDir === 'next' ? ' anim-next' : (lastSlideDir === 'prev' ? ' anim-prev' : (lastSlideDir === 'tab' ? ' anim-tab' : ''));

      // Precarga silenciosa de las herramientas vecinas para transición instantánea sin parpadeo
      preloadPreviewsFor([activeTool, prevTool, nextTool]);

      const dotsHtml = filtered.map((t, i) => `
        <button type="button" class="pm-wii-dot${i === currentWiiIndex ? ' is-active' : ''}" data-dot="${i}" aria-label="Ir a ${escapeHtml(t.title)}"></button>
      `).join('');

      bodyHtml = `
        <div class="pm-wii-meta-bar">
          <span class="pm-ch-counter" id="pm-ch-counter">Herramienta ${currentWiiIndex + 1} de ${total} · ${escapeHtml(activeCat.shortTitle || activeCat.title)}</span>
          <span class="pm-wii-hint">Clic o mantén el mouse encima para ver funciones</span>
        </div>
        <div class="pm-wii-stage${animClass}" id="pm-wii-stage" data-theme="${escapeHtml(stageTheme)}" tabindex="0" aria-label="Visor de herramientas Pa´l Maestro">
          <div class="pm-wii-stage-row">
            ${total > 1 ? `
              <button type="button" class="pm-wii-peek pm-wii-peek-left" id="pm-wii-peek-left" aria-label="Ver herramienta anterior: ${escapeHtml(prevTool.title)}">
                <span class="pm-wii-peek-sub">← Anterior</span>
                <span class="pm-wii-peek-art"><img src="${escapeHtml(getPreviewUrl(prevTool.id, 1))}" alt="${escapeHtml(prevTool.title)}" loading="lazy" /></span>
                <span class="pm-wii-peek-title">${escapeHtml(prevTool.title)}</span>
              </button>
            ` : ''}

            <article class="pm-wii-hero-card${animClass}" id="pm-wii-hero-card" tabindex="0" role="button" aria-label="Abrir vista ampliada de ${escapeHtml(activeTool.title)}">
              <div class="pm-wii-hero-head">
                <h3 class="pm-title-xl pm-wii-hero-title">${escapeHtml(activeTool.title)}</h3>
                <div class="pm-wii-hero-badges">
                  <span class="pm-wii-pill-badge">
                    <span class="pm-dd-dot" style="background:${escapeHtml(activeCat.accent || '#FFD000')};"></span>
                    ${escapeHtml(activeCat.shortTitle || activeCat.title)}
                  </span>
                  ${badgeText ? `<span class="pm-wii-pill-badge" style="background:${escapeHtml(activeTool.badgeColor || '#FFF8EE')};color:${escapeHtml(activeTool.badgeText || '#1F2536')};">${escapeHtml(badgeText)}</span>` : ''}
                </div>
              </div>

              <ul class="pm-wii-bullets">
                ${sc.bullets.map((b) => `<li><span class="pm-wii-plus">+</span><span>${escapeHtml(b)}</span></li>`).join('')}
              </ul>

              <div class="pm-wii-thumbs-3">
                ${sc.features.map((f, fIdx) => `
                  <button type="button" class="pm-wii-thumb-card" data-thumb-idx="${fIdx}" aria-label="Ver función ${escapeHtml(f.short)} de ${escapeHtml(activeTool.title)}">
                    <span class="pm-wii-thumb-art">${renderFeatureMedia(activeTool.id, fIdx, f, true)}</span>
                    <span class="pm-wii-thumb-cap">
                      <span>${escapeHtml(f.short)}</span>
                      <span aria-hidden="true">+</span>
                    </span>
                  </button>
                `).join('')}
              </div>

              <div class="pm-wii-hero-foot">
                <span class="pm-wii-hint">Toca una vista o amplía la tarjeta</span>
                <a href="${escapeHtml(activeTool.url)}" class="pm-wii-quick-open ${isInternalAnchor ? '' : 'pm-tool-link'}" id="pm-wii-direct-link">
                  Entrar directo →
                </a>
              </div>
              <div class="pm-wii-hover-bar" aria-hidden="true"></div>
            </article>

            ${total > 1 ? `
              <button type="button" class="pm-wii-peek pm-wii-peek-right" id="pm-wii-peek-right" aria-label="Ver herramienta siguiente: ${escapeHtml(nextTool.title)}">
                <span class="pm-wii-peek-sub">Siguiente →</span>
                <span class="pm-wii-peek-art"><img src="${escapeHtml(getPreviewUrl(nextTool.id, 1))}" alt="${escapeHtml(nextTool.title)}" loading="lazy" /></span>
                <span class="pm-wii-peek-title">${escapeHtml(nextTool.title)}</span>
              </button>
            ` : ''}

            ${total > 1 ? `
              <button type="button" class="pm-wii-arrow prev" id="pm-ch-prev" aria-label="Herramienta anterior"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 4L6 12l10 8z"/></svg></button>
              <button type="button" class="pm-wii-arrow next" id="pm-ch-next" aria-label="Herramienta siguiente"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 4l10 8-10 8z"/></svg></button>
            ` : ''}
          </div>
          <div class="pm-wii-dots">${dotsHtml}</div>
        </div>
      `;
    }

    slot.innerHTML = `<div class="pm-wii-shell">${dockHtml}${bodyHtml}</div>`;

    // Wire Dock de 3 colores + Todas
    slot.querySelectorAll('.pm-wii-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCat = btn.dataset.cat || 'all';
        lastSlideDir = 'tab';
        renderTools(tools, categories, nextCat, true);
      });
    });

    const toggleBtn = document.getElementById('pm-ch-toggle-view');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        currentToolViewMode = currentToolViewMode === 'carousel' ? 'grid' : 'carousel';
        lastSlideDir = 'tab';
        renderTools(tools, categories, currentWiiFilter, false);
      });
    }

    if (currentToolViewMode === 'grid') {
      slot.querySelectorAll('.pm-wii-grid-card').forEach((card) => {
        const openIt = () => {
          const idx = Number(card.dataset.gidx) || 0;
          const t = filtered[idx];
          if (!t) return;
          const cat = catMap[t.category] || { shortTitle: 'Herramienta', accent: '#FFD000' };
          const bTxt = t.id === 'cachai-o-no' ? dayTag : (t.badge || '');
          openWiiModal(t, 0, cat, bTxt, dayNum);
        };
        card.addEventListener('click', openIt);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openIt(); }
        });
      });
      return;
    }

    // Wire Carrusel Coverflow
    const total = filtered.length;
    const activeTool = filtered[currentWiiIndex];
    const activeCat = catMap[activeTool.category] || { shortTitle: 'Herramienta', accent: '#FFD000' };
    const badgeText = activeTool.id === 'cachai-o-no' ? dayTag : (activeTool.badge || '');
    let hoverTimer = null;

    function cancelHoverArm() {
      if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
      const hc = document.getElementById('pm-wii-hero-card');
      if (hc) hc.classList.remove('is-hover-arming');
    }

    function stepSlide(delta) {
      cancelHoverArm();
      lastSlideDir = delta >= 0 ? 'next' : 'prev';
      currentWiiIndex = (currentWiiIndex + delta + total) % total;
      renderTools(tools, categories, currentWiiFilter, false);
    }

    const prevBtn = document.getElementById('pm-ch-prev');
    const nextBtn = document.getElementById('pm-ch-next');
    const peekLeft = document.getElementById('pm-wii-peek-left');
    const peekRight = document.getElementById('pm-wii-peek-right');
    const heroCard = document.getElementById('pm-wii-hero-card');
    const directLink = document.getElementById('pm-wii-direct-link');
    const stage = document.getElementById('pm-wii-stage');

    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); stepSlide(-1); });
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); stepSlide(1); });
    if (peekLeft) peekLeft.addEventListener('click', (e) => { e.stopPropagation(); stepSlide(-1); });
    if (peekRight) peekRight.addEventListener('click', (e) => { e.stopPropagation(); stepSlide(1); });
    if (directLink) directLink.addEventListener('click', (e) => { e.stopPropagation(); cancelHoverArm(); });

    slot.querySelectorAll('.pm-wii-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        cancelHoverArm();
        const targetIdx = Number(dot.dataset.dot) || 0;
        if (targetIdx === currentWiiIndex) return;
        lastSlideDir = targetIdx > currentWiiIndex ? 'next' : 'prev';
        currentWiiIndex = targetIdx;
        renderTools(tools, categories, currentWiiFilter, false);
      });
    });

    if (heroCard) {
      // Clic en la tarjeta central -> abre Boceto 2 en función 1
      heroCard.addEventListener('click', () => {
        cancelHoverArm();
        openWiiModal(activeTool, 0, activeCat, badgeText, dayNum);
      });
      heroCard.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          cancelHoverArm();
          openWiiModal(activeTool, 0, activeCat, badgeText, dayNum);
        }
      });

      // Clic en cada una de las 3 mini-vistas -> abre Boceto 2 directo en esa función
      heroCard.querySelectorAll('.pm-wii-thumb-card').forEach((thumb) => {
        thumb.addEventListener('click', (e) => {
          e.stopPropagation();
          cancelHoverArm();
          const fIdx = Number(thumb.dataset.thumbIdx) || 0;
          openWiiModal(activeTool, fIdx, activeCat, badgeText, dayNum);
        });
      });

      // Mantener el mouse encima en PC (~650 ms) agranda y abre Boceto 2 sin atrapar al usuario al cerrar
      const supportsHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (supportsHover) {
        heroCard.addEventListener('mouseenter', () => {
          if (hoverLockUntilLeave || activeModalTool) return;
          cancelHoverArm();
          heroCard.classList.add('is-hover-arming');
          hoverTimer = setTimeout(() => {
            hoverTimer = null;
            heroCard.classList.remove('is-hover-arming');
            openWiiModal(activeTool, 0, activeCat, badgeText, dayNum);
          }, 650);
        });
        heroCard.addEventListener('mouseleave', () => {
          cancelHoverArm();
          hoverLockUntilLeave = false;
        });
      }
    }

    if (stage) {
      stage.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); stepSlide(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); stepSlide(-1); }
      });
      // Swipe táctil interactivo en vivo (arrastra la tarjeta con el dedo y suelta con rebote)
      let touchStartX = 0;
      let touchStartY = 0;
      let isHorizontalDrag = false;
      stage.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        isHorizontalDrag = false;
      }, { passive: true });
      stage.addEventListener('touchmove', (e) => {
        if (!heroCard || total <= 1) return;
        const dx = e.touches[0].clientX - touchStartX;
        const dy = e.touches[0].clientY - touchStartY;
        if (!isHorizontalDrag && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.1) {
          isHorizontalDrag = true;
          heroCard.classList.add('is-dragging');
        }
        if (isHorizontalDrag) {
          const damp = Math.max(-110, Math.min(110, dx * 0.48));
          heroCard.style.transform = `translate3d(${damp}px, 0, 0) rotate(${(damp * 0.025).toFixed(2)}deg)`;
        }
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (heroCard) {
          heroCard.classList.remove('is-dragging');
          heroCard.style.transform = '';
        }
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          stepSlide(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }
  }

  function wireCategoryTabs(tools, categories) {
    // Escucha cambios de hash (#creadores, #chasquilla, #datazos) desde el menú superior y la barra inferior móvil
    function applyHashFilter(shouldScroll) {
      const hash = (window.location.hash || '').replace('#', '');
      if (['creadores', 'chasquilla', 'datazos'].includes(hash)) {
        renderTools(tools, categories, hash, true);
        if (shouldScroll) {
          setTimeout(() => {
            const target = document.getElementById('herramientas');
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }
      }
    }
    applyHashFilter(true);
    window.addEventListener('hashchange', () => applyHashFilter(true));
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
      } else if (txt === 'Calculadoras de Obra y Herramientas Gratis') {
        h.innerHTML = 'Calculadoras de Obra y <span class="pm-zine-accent">Herramientas Gratis</span>';
      } else if (txt === 'Pa´ leer e indagar') {
        h.innerHTML = 'Pa´ leer e <span class="pm-zine-accent navy">indagar</span>';
      } else if (txt === 'Lo más mejor') {
        h.innerHTML = 'Lo más <span class="pm-zine-accent navy">mejor</span>';
      } else if (txt === 'Temas del mesón') {
        h.innerHTML = 'Temas del <span class="pm-zine-accent">mesón</span>';
      }
    });
  }

  /* ==================== REFUERZO SEO + SCHEMA VÁLIDO PARA PÁGINAS /p/... ==================== */
  function initPageSeoEnhancer() {
    if (!document.body.classList.contains('pm-page-view')) return;
    const path = (window.location.pathname || '').toLowerCase();
    const SEO_PAGES = {
      '/p/reglamentacion-termica': {
        h2: 'Calculadora de Reglamentación Térmica Chile (DS N° 15 OGUC Art. 4.1.10 · NCh 853 · NCh 1973)',
        intro: 'Modela tu muro en 3D y corte técnico 2D, calcula transmitancia térmica (Valor U / RT según NCh 853) para las 9 zonas térmicas de Chile (A–I), evalúa condensación superficial e intersticial (Res. Ex. 1802 MINVU y NCh 1973) y exporta tu Lámina PNG o Memoria de Cálculo PDF gratis.',
        bullets: [
          'Comunas de Chile con exigencias del DS N° 15 (OGUC Art. 4.1.10) y materiales normados + personalizados (λ y μ).',
          'Gráficos higrotérmicos de Glaser en julio crítico (Res. Ex. 1802) o ciclo anual de 12 meses (NCh 1973).',
          'Exportación directa de Lámina técnica 2D+3D en PNG y Memoria de Cálculo lista para PDF.'
        ],
        faqs: [
          ['¿Cómo saber mi zona térmica en Chile según el DS N° 15?', 'Selecciona tu comuna en el buscador de la calculadora para obtener automáticamente tu zona térmica (de la A a la I), el Valor U máximo permitido para muros y los datos climáticos de julio.'],
          ['¿Puedo descargar la memoria de cálculo térmica en PDF gratis?', 'Sí, pulsa Memoria PDF en la barra superior para generar el informe completo con tabla de capas, Valor U, verificación higrotérmica y gráficos listo para guardar o imprimir.']
        ],
        appName: 'Reglamentación Térmica Pa´l Maestro 3D',
        appCat: 'EducationalApplication'
      },
      '/p/cubicacion': {
        h2: 'Cómo cubicar hormigón en sacos de 25 kg, techos, Metalcon y pintura en Chile',
        intro: 'Cubicación Maestra 7-en-1 reúne los cálculos reales que necesitas antes de ir a la ferretería en Chile: sacos de cemento de 25 kg por m³ (dosificación IDIEM G15–G30), litros de pintura, cajas de cerámica + adhesivo Bekron, barras de fierro con estribos SVG, perfiles Metalcon a 40/60 cm y planchas de zinc 5V o teja asfáltica con traslapes.',
        bullets: [
          'Cuántos sacos de cemento de 25 kg por metro cúbico: calcula radieres, cimientos y losas incluyendo merma del 5% al 10%.',
          'Calcular planchas de zinc para techo: ingresa pendiente, aleros y traslapes y obtén corte SVG + tornillos techo.',
          'Lista lista para copiar por WhatsApp y cotizar rápido en barraca o ferretería.'
        ],
        faqs: [
          ['¿Cuántos sacos de cemento de 25 kg lleva 1 m³ de hormigón H20/G20 en Chile?', 'Un hormigón G20 tradicional preparado en obra utiliza entre 12 y 14 sacos de cemento de 25 kg por m³ (300 a 350 kg/m³), más arena, ripio y agua según dosificación IDIEM.'],
          ['¿Cómo calcular planchas de zinc 5V o acanalado para un techo?', 'Mide el largo de cumbrera y el ancho inclinado del faldón según pendiente, divide por el ancho útil de la plancha (0,80 a 0,85 m) y suma traslape longitudinal (15–20 cm) y 8% de merma.']
        ],
        appName: 'Cubicación Maestra 7-en-1 Chile',
        appCat: 'UtilitiesApplication'
      },
      '/p/tarifario': {
        h2: '¿Cuánto cobrar por m² en construcción en Chile? Tarifario 2027 + Excels gratis',
        intro: 'Consulta valores reales de referencia en pesos chilenos (CLP) por m² para pintura interior/exterior, instalación de cerámica y porcelanato, tabiquería Metalcon, radier, estuco y techumbre — diferenciando Solo Mano de Obra y Todo Costo según zona de Chile.',
        bullets: [
          'Ajuste automático por Zona Central, Norte Grande, Sur/Austral y nivel de terminación.',
          'Armador de presupuesto en vivo con imprevistos, boleta o IVA 19% listo para mandar por WhatsApp.',
          'Descarga gratis 2 planillas Excel (.xls) con fórmulas abiertas listas para tus obras.'
        ],
        faqs: [
          ['¿Cuánto cobrar por m² de pintura interior en Chile?', 'Solo mano de obra (sellado + 2 manos en muro en buen estado) fluctúa entre $4.000 y $8.000 CLP/m²; con empaste o preparación completa sube entre $6.500 y $11.500 CLP/m².'],
          ['¿Cuánto se cobra por instalar cerámica o porcelanato por m²?', 'Cerámica estándar promedia entre $10.000 y $25.000 CLP/m² solo mano de obra según formato y muro/piso, mientras que porcelanato gran formato con doble encolado se ubica entre $22.000 y $42.000 CLP/m².']
        ],
        appName: 'Tarifario Maestro 2027 Chile',
        appCat: 'BusinessApplication'
      },
      '/p/dimensionador': {
        h2: 'Optimizador de cortes de melamina 183×250 y terciado/OSB 122×244 gratis online',
        intro: 'Ordena tus cortes antes de llevar la lista a la barraca o Sodimac. El Dimensionador Maestro acomoda tus piezas en planchas chilenas reales, dibuja el plano 2D en SVG a escala, calcula el porcentaje de aprovechamiento/merma con sierra (kerf) y suma los metros exactos de tapacanto.',
        bullets: [
          'Formatos chilenos precargados: Melamina 183×250 cm, Terciado/OSB 122×244 cm, MDF y Yeso-Cartón 120×240 cm.',
          'Control de dirección de veta (rotación libre o fija) y descuento de espesor de sierra.',
          'Tapacanto por borde (L1, L2, A1, A2) con resumen listo para imprimir o PDF.'
        ],
        faqs: [
          ['¿Cuánto mide una plancha de melamina estándar en Chile?', 'El formato comercial más común en Chile (Arauco / Masisa) es 183×250 cm (4,575 m²), aunque también existen tableros de 183×244 cm y terciado/OSB de 122×244 cm.'],
          ['¿Cómo calcular metros de tapacanto para un mueble?', 'Suma el largo o ancho de cada borde visible que llevará cubrecanto (L1, L2, A1, A2) y agrega un 10% de holgura por despuntes.']
        ],
        appName: 'Dimensionador Maestro 2D',
        appCat: 'UtilitiesApplication'
      },
      '/p/glosario': {
        h2: 'Glosario técnico y 24 fichas de materiales de construcción en Chile (NCh)',
        intro: 'Aprende cómo pedir cada material en el mesón de la ferretería sin que te vendan otro espesor. Incluye formatos comerciales chilenos, normas NCh de referencia, rangos de precios 2026–2027 y alertas de errores típicos en obra.',
        bullets: [
          'Diferencia real entre Volcanita ST (gris), RH (verde humedad) y RF (rosada fuego).',
          'Cuándo usar Metalcon tabique 0,5 mm vs estructural 0,85 mm según norma.',
          'Precios orientativos en CLP y consejos prácticos para comprar justo lo necesario.'
        ],
        faqs: [
          ['¿Cuál es la diferencia entre Volcanita ST, RH y RF?', 'ST es estándar para muros secos; RH (verde) resiste humedad en baños y cocinas; RF (rosada) entrega resistencia al fuego en muros cortafuego y medianeros.'],
          ['¿Por qué el cemento en Chile viene en sacos de 25 kg?', 'La Ley 20.949 (Ley del Saco) fijó 25 kg como peso máximo de carga manual en Chile, reemplazando los antiguos sacos de 42,5 kg.']
        ],
        appName: 'Glosario y Fichas de Materiales Chile',
        appCat: 'UtilitiesApplication'
      },
      '/p/pal-sub': {
        h2: 'Subtitular videos gratis sin marca de agua para Reels, TikTok y Shorts',
        intro: 'Genera subtítulos palabra por palabra con estilos editoriales, arrastra libremente la altura sobre la zona segura de Instagram/TikTok y exporta en MP4 1080p, Overlay transparente para CapCut/Premiere o archivos SRT y ASS.',
        bullets: [
          '16 estilos visuales listos para redes sin marcas de agua ni suscripciones.',
          'Procesamiento 100% local en tu navegador: tus videos no se suben a servidores externos.'
        ],
        faqs: [
          ['¿Puedo exportar los subtítulos para editarlos en CapCut o Premiere?', 'Sí, puedes bajar el archivo SRT/ASS o exportar un Overlay limpio para montarlo sobre tu edición en CapCut, Premiere o DaVinci.']
        ],
        appName: 'Pa´l Sub · Subtítulos Gratis',
        appCat: 'MultimediaApplication'
      },
      '/p/meson-grafico': {
        h2: 'El Mesón Gráfico: láminas prensa, tarjetas Windows 95, stickers y quita fondos',
        intro: 'Estudio gráfico gratuito en tu navegador para creadores: arma tarjetas retro Win95/XP, titulares tipo prensa, stickers die-cut con borde blanco y recortes PNG sin fondo listos para tus videos o portadas.',
        bullets: [
          'Exportación en PNG 4K con fondo transparente o Chroma verde/azul para editores de video.',
          'Funciona gratis sin instalar Photoshop ni pagar suscripciones.'
        ],
        faqs: [
          ['¿Se pueden descargar los gráficos con fondo transparente?', 'Sí, activa el fondo Transparente y exporta directo en PNG de alta resolución listo para CapCut, Premiere o Canva.']
        ],
        appName: 'El Mesón Gráfico',
        appCat: 'DesignApplication'
      },
      '/p/pal-cuadro': {
        h2: 'Hacer pósters de películas, discos y placas Spotify en 300 DPI gratis',
        intro: 'Crea cuadros imprimibles en tamaño A5, A4 o A3 a 300 DPI de tu película, álbum, serie o foto de regalo, con paleta de colores automática, ficha técnica y código QR directo a Spotify o IMDb.',
        bullets: [
          'Incluye modo Póster, Placa Reproductor y Llaveros acrílicos doble cara con medidas exactas.',
          'Descarga gratis en PNG y PDF listos para imprenta sin marca de agua.'
        ],
        faqs: [
          ['¿Sirve para imprimir en alta calidad en imprenta?', 'Sí, todos los diseños se exportan a 300 DPI reales en formato A5, A4 o A3 (PNG o PDF).']
        ],
        appName: 'Pa´l Cuadro 300 DPI',
        appCat: 'DesignApplication'
      },
      '/p/ya-nomah': {
        h2: 'Convertir PDF, fotos, Word, Excel y OCR gratis sin subir archivos a la nube',
        intro: 'Ya Nomáh procesa tus documentos e imágenes 100% dentro de tu computador o celular: une y comprime PDFs, saca texto de escaneos con OCR, convierte fotos a WebP/PNG/JPG y empaqueta ZIPs con privacidad total.',
        bullets: [
          'Tus presupuestos, planos y fotos nunca salen de tu dispositivo.',
          'Sin límites diarios de archivos ni marcas de agua.'
        ],
        faqs: [
          ['¿Es seguro subir presupuestos o documentos confidenciales?', 'Tus archivos nunca se suben a ningún servidor: toda la conversión ocurre en la memoria local de tu navegador.']
        ],
        appName: 'Ya Nomáh · Conversor Local',
        appCat: 'UtilitiesApplication'
      },
      '/p/descargar-videos': {
        h2: 'Descargar videos de TikTok, Instagram Reels, YouTube y X gratis sin publicidad',
        intro: 'Pega el enlace del video y bájalo en MP4 HD o extrae solo el audio en MP3/WAV/M4A sin ventanas emergentes, anuncios falsos ni registros.',
        bullets: [
          'Compatible con TikTok, Instagram Reels, YouTube, X, Facebook y Vimeo.',
          'Ideal para respaldar tutoriales de obra, referencias técnicas o audios.'
        ],
        faqs: [
          ['¿Puedo bajar solo el audio en MP3 o WAV?', 'Sí, selecciona la pestaña Solo Audio antes de descargar y elige entre MP3, WAV o M4A.']
        ],
        appName: 'Descargador de Videos Pa´l Maestro',
        appCat: 'MultimediaApplication'
      },
      '/p/cachaiono': {
        h2: '¿Cachai o no? Quiz diario y ruleta de construcción y normativa chilena',
        intro: 'Pon a prueba tu oficio con la pregunta del día sincronizada con @pal_maestro y la ruleta de 120 preguntas reales de normativa NCh/OGUC, ferretería, estructura y terminaciones en Chile.',
        bullets: [
          'Explicación técnica inmediata en cada respuesta para aprender algo útil cada día.',
          'Sube de rango maestro y comparte tu puntaje con tu cuadrilla.'
        ],
        faqs: [
          ['¿Cada cuánto cambia la pregunta del día?', 'Todos los días a medianoche hora de Chile se activa una nueva pregunta sincronizada con los videos de @pal_maestro.']
        ],
        appName: '¿Cachai o no? · Pa´l Maestro',
        appCat: 'GameApplication'
      },
      '/p/la-ferre-de-julio': {
        h2: 'La Ferre de Julio: herramientas y accesorios recomendados de ferretería',
        intro: 'Encuentra al tiro las herramientas, fijaciones y gadgets de taller que Julio muestra en Instagram y TikTok buscando por la palabra clave del video.',
        bullets: [
          'Búsqueda instantánea por palabra clave del video o categoría.',
          'Enlaces directos a los productos revisados.'
        ],
        faqs: [
          ['¿Cómo encuentro una herramienta que vi en un Reel?', 'Escribe en el buscador la palabra clave que dijo Julio en el video y toca Ver los links.']
        ],
        appName: 'La Ferre de Julio',
        appCat: 'ShoppingApplication'
      }
    };

    const matchKey = Object.keys(SEO_PAGES).find((k) => path.includes(k));
    if (!matchKey) return;
    const data = SEO_PAGES[matchKey];

    // 1. Asegura meta description en el DOM si faltaba en el servidor
    if (!document.querySelector('meta[name="description"]')) {
      const m = document.createElement('meta');
      m.name = 'description';
      m.content = data.intro.slice(0, 158);
      document.head.appendChild(m);
    }

    // 2. Inyecta JSON-LD limpio (WebApplication + FAQPage + BreadcrumbList)
    if (!document.getElementById('pm-page-schema-ld')) {
      const ld = document.createElement('script');
      ld.id = 'pm-page-schema-ld';
      ld.type = 'application/ld+json';
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebApplication',
            name: data.appName,
            url: window.location.origin + window.location.pathname,
            description: data.intro,
            applicationCategory: data.appCat,
            operatingSystem: 'Web',
            inLanguage: 'es-CL',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'CLP' },
            publisher: { '@type': 'Organization', name: 'Pa´l Maestro', url: 'https://www.palmaestro.xyz/' }
          },
          {
            '@type': 'FAQPage',
            mainEntity: data.faqs.map(([q, a]) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a }
            }))
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://www.palmaestro.xyz/' },
              { '@type': 'ListItem', position: 2, name: data.appName, item: window.location.origin + window.location.pathname }
            ]
          }
        ]
      });
      document.head.appendChild(ld);
    }

    // 3. Inyecta bloque guía SEO visible debajo del iframe si la página Blogger aún no lo tiene pegado
    const articleWrap = document.querySelector('.pm-article-wrap');
    if (articleWrap && !articleWrap.querySelector('.pm-seo-guide')) {
      const sec = document.createElement('section');
      sec.className = 'pm-seo-guide';
      sec.setAttribute('aria-label', data.h2);
      sec.innerHTML = `
        <h2>${escapeHtml(data.h2)}</h2>
        <p>${escapeHtml(data.intro)}</p>
        <ul>${data.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
        <h3>Preguntas frecuentes</h3>
        <div class="pm-seo-faq">
          ${data.faqs.map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join('')}
        </div>
        <div class="pm-seo-links">
          <a href="https://www.palmaestro.xyz/p/cubicacion.html">Cubicación 7-en-1</a>
          <a href="https://www.palmaestro.xyz/p/tarifario.html">Tarifario 2027</a>
          <a href="https://www.palmaestro.xyz/p/dimensionador.html">Dimensionador 2D</a>
          <a href="https://www.palmaestro.xyz/p/glosario.html">Glosario NCh Chile</a>
          <a href="https://www.palmaestro.xyz/p/cachaiono.html">¿Cachai o no?</a>
        </div>
      `;
      articleWrap.appendChild(sec);
    }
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
    initPageSeoEnhancer();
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
