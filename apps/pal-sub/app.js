// Pa'l Sub · Subtitulador Automático Gratis con IA Local (Whisper + Mediabunny)
// Parte de palmaestro-web (https://github.com/shewinho/palmaestro-web)

const $ = (id) => document.getElementById(id);
const cv = $('cv');
const ctx = cv.getContext('2d', { alpha: true });

// ---------- 16 ESTILOS VISUALES (PA'L MAESTRO + INSPIRADOS EN VEED.IO) ----------
const PRESETS = [
  // PA'L MAESTRO
  { id:'palmaestro', cat:'palmaestro', name:"Pa'l Maestro", sample:'Pa´l Maestro',
    anim:'pill', font:'Allo', size:72, wpl:3, posY:74, posX:50, maxW:84, stroke:8, glow:0,
    colText:'#FFFFFF', colActive:'#FFD000', colStroke:'#1F2536', colBox:'#EF3B39',
    boxStyle:'pill_active', upper:true, italic:false, tilt:false, shadow:true },
  { id:'pm_ficha', cat:'palmaestro', name:"Pa'l Maestro Ficha", sample:'¿Cachai o no?',
    anim:'pop', font:'Allo', size:66, wpl:3, posY:76, posX:50, maxW:84, stroke:0, glow:0,
    colText:'#1F2536', colActive:'#EF3B39', colStroke:'#1F2536', colBox:'#FFF8EE',
    boxStyle:'white_card', upper:false, italic:false, tilt:false, shadow:true },

  // DYNAMIC (captura 1 de VEED)
  { id:'veed_red_glow', cat:'dynamic', name:'Bubble Red Glow', sample:'hola como',
    anim:'pulse', font:'Titan One', size:86, wpl:2, posY:52, posX:50, maxW:88, stroke:0, glow:26,
    colText:'#FF1E1E', colActive:'#FF3B30', colStroke:'#7F1D1D', colBox:'#FF1E1E',
    boxStyle:'none', upper:false, italic:false, tilt:false, shadow:false },
  { id:'veed_giant_gold', cat:'dynamic', name:'Giant Gold', sample:'THREE SECONDS',
    anim:'pop', font:'Anton', size:96, wpl:2, posY:55, posX:50, maxW:86, stroke:6, glow:12,
    colText:'#FACC15', colActive:'#FFFFFF', colStroke:'#111827', colBox:'#111827',
    boxStyle:'none', upper:true, italic:false, tilt:false, shadow:true },
  { id:'veed_lime', cat:'dynamic', name:'Lime Punch', sample:'DISCIPLINE',
    anim:'pulse', font:'Montserrat', size:78, wpl:3, posY:72, posX:50, maxW:86, stroke:8, glow:18,
    colText:'#FFFFFF', colActive:'#A3E635', colStroke:'#0F172A', colBox:'#A3E635',
    boxStyle:'none', upper:true, italic:false, tilt:false, shadow:true },
  { id:'veed_script', cat:'dynamic', name:'Script Brush', sample:'bought',
    anim:'glide', font:'Caveat', size:94, wpl:3, posY:74, posX:50, maxW:84, stroke:0, glow:10,
    colText:'#FFFFFF', colActive:'#FDE047', colStroke:'#000000', colBox:'#000000',
    boxStyle:'none', upper:false, italic:false, tilt:false, shadow:true },

  // SOCIAL (captura 2 de VEED)
  { id:'veed_pink_glow', cat:'social', name:'Pink Glow', sample:'Just like this',
    anim:'pulse', font:'Montserrat', size:68, wpl:3, posY:74, posX:50, maxW:84, stroke:6, glow:22,
    colText:'#FFFFFF', colActive:'#F472B6', colStroke:'#111827', colBox:'#F472B6',
    boxStyle:'none', upper:false, italic:false, tilt:false, shadow:true },
  { id:'veed_white_card', cat:'social', name:'White Card', sample:'Just like this',
    anim:'glide', font:'Inter', size:60, wpl:3, posY:76, posX:50, maxW:82, stroke:0, glow:0,
    colText:'#111827', colActive:'#EF3B39', colStroke:'#111827', colBox:'#FFFFFF',
    boxStyle:'white_card', upper:false, italic:false, tilt:false, shadow:false },
  { id:'veed_comic_blue', cat:'social', name:'Comic Blue', sample:'JUST LIKE THIS',
    anim:'pop', font:'Fredoka', size:74, wpl:3, posY:73, posX:50, maxW:86, stroke:10, glow:0,
    colText:'#FFFFFF', colActive:'#3B82F6', colStroke:'#000000', colBox:'#3B82F6',
    boxStyle:'none', upper:true, italic:true, tilt:true, shadow:true },
  { id:'veed_comic_mint', cat:'social', name:'Comic Mint', sample:'JUST LIKE THIS',
    anim:'pop', font:'Montserrat', size:72, wpl:3, posY:73, posX:50, maxW:86, stroke:10, glow:8,
    colText:'#FFFFFF', colActive:'#34D399', colStroke:'#000000', colBox:'#34D399',
    boxStyle:'none', upper:true, italic:false, tilt:true, shadow:true },
  { id:'veed_purple_pill', cat:'social', name:'Purple Pill', sample:'JUST LIKE THIS',
    anim:'pill', font:'Montserrat', size:66, wpl:3, posY:75, posX:50, maxW:84, stroke:0, glow:0,
    colText:'#FFFFFF', colActive:'#FFFFFF', colStroke:'#111827', colBox:'#7C3AED',
    boxStyle:'pill_active', upper:true, italic:false, tilt:false, shadow:true },
  { id:'veed_marker', cat:'social', name:'Highlighter', sample:'Just like this',
    anim:'karaoke', font:'Space Grotesk', size:68, wpl:3, posY:74, posX:50, maxW:84, stroke:5, glow:0,
    colText:'#FFFFFF', colActive:'#FFD000', colStroke:'#111827', colBox:'#FF5A1F',
    boxStyle:'marker', upper:false, italic:false, tilt:false, shadow:true },

  // BUSINESS (captura 2 de VEED)
  { id:'veed_charcoal', cat:'business', name:'Charcoal Box', sample:'Just like this',
    anim:'slide', font:'Inter', size:56, wpl:4, posY:82, posX:50, maxW:80, stroke:0, glow:0,
    colText:'#FFFFFF', colActive:'#FFD000', colStroke:'#000000', colBox:'#334155',
    boxStyle:'charcoal', upper:false, italic:false, tilt:false, shadow:false },
  { id:'veed_clean', cat:'business', name:'Soft Shadow', sample:'Just like this',
    anim:'glide', font:'Inter', size:58, wpl:4, posY:82, posX:50, maxW:80, stroke:0, glow:0,
    colText:'#FFFFFF', colActive:'#38BDF8', colStroke:'#000000', colBox:'#000000',
    boxStyle:'none', upper:false, italic:false, tilt:false, shadow:true },

  // RETRO (captura 2 de VEED)
  { id:'veed_retro_yellow', cat:'retro', name:'Retro VHS', sample:'Just like this',
    anim:'karaoke', font:'Montserrat', size:64, wpl:4, posY:80, posX:50, maxW:84, stroke:7, glow:0,
    colText:'#FDE047', colActive:'#FFFFFF', colStroke:'#000000', colBox:'#000000',
    boxStyle:'none', upper:false, italic:true, tilt:false, shadow:true },
  { id:'veed_black_bar', cat:'retro', name:'Cinema Bar', sample:'Just like this',
    anim:'karaoke', font:'Playfair Display', size:58, wpl:4, posY:82, posX:50, maxW:82, stroke:0, glow:0,
    colText:'#FFFFFF', colActive:'#FDE047', colStroke:'#000000', colBox:'#000000',
    boxStyle:'black_bar', upper:false, italic:true, tilt:false, shadow:false }
];
let activeCatTab = 'all';

const DEMO_WORDS = [
  { word: '¿Cachai', start: 0.10, end: 0.55 },
  { word: 'o', start: 0.55, end: 0.72 },
  { word: 'no?', start: 0.72, end: 1.15 },
  { word: 'Mira', start: 1.30, end: 1.62 },
  { word: 'estos', start: 1.62, end: 1.98 },
  { word: 'subtítulos', start: 1.98, end: 2.65 },
  { word: 'con', start: 2.65, end: 2.88 },
  { word: 'estilo', start: 2.88, end: 3.30 },
  { word: "Pa'l", start: 3.30, end: 3.68 },
  { word: 'Maestro.', start: 3.68, end: 4.30 },
  { word: 'Arrástralos', start: 4.55, end: 5.20 },
  { word: 'arriba', start: 5.20, end: 5.62 },
  { word: 'o', start: 5.62, end: 5.76 },
  { word: 'abajo,', start: 5.76, end: 6.28 },
  { word: 'y', start: 6.40, end: 6.55 },
  { word: 'expórtalos', start: 6.55, end: 7.25 },
  { word: 'transparentes', start: 7.25, end: 8.05 },
  { word: 'para', start: 8.05, end: 8.35 },
  { word: 'tu', start: 8.35, end: 8.55 },
  { word: 'editor', start: 8.55, end: 9.05 },
  { word: 'favorito.', start: 9.05, end: 9.80 }
];

// ---------- ESTADO ----------
let W = 1080, H = 1920;
let videoFile = null;
let videoEl = null;
let videoAudioBuf = null; // AudioBuffer original del video para exportar MP4 completo
let audioExtractPromise = null;
let duration = 10.0;
let curTime = 0;
let words = [];
let activePresetId = 'palmaestro';
let previewMode = 'full'; // 'full' | 'chroma' | 'alpha'
let playing = false;
let exporting = false;
let cancelExp = false;
let rafId = 0;
let playStartWall = 0;
let playStartVideo = 0;
let isDragging = false;
let cachedTranscriber = null;
let cachedModelId = null;

// Estado de diseño
const cfg = { ...PRESETS[0] };

// ---------- HELPERS ----------
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function easeOutBack(x) {
  const c1 = 1.70158, c3 = c1 + 1, u = clamp(x, 0, 1);
  return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
}
function easeOutCubic(x) { return 1 - Math.pow(1 - clamp(x, 0, 1), 3); }
function fmtTime(s) {
  const m = Math.floor(s / 60);
  const sec = (s % 60).toFixed(1).padStart(4, '0');
  return `${String(m).padStart(2, '0')}:${sec}`;
}
function fmtSrtTime(s) {
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = Math.floor(s % 60);
  const ms = Math.round((s - Math.floor(s)) * 1000);
  return `${String(hrs).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')},${String(ms).padStart(3,'0')}`;
}
function fmtAssTime(s) {
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = Math.floor(s % 60);
  const cs = Math.floor((s - Math.floor(s)) * 100);
  return `${hrs}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}.${String(cs).padStart(2,'0')}`;
}
function hexToAssBGR(hex) {
  const h = hex.replace('#', '');
  const r = h.slice(0, 2), g = h.slice(2, 4), b = h.slice(4, 6);
  return `&H00${b}${g}${r}`.toUpperCase();
}
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

// ---------- AGRUPACION EN BLOQUES ----------
function buildBlocks() {
  const wpl = Math.max(1, Number(cfg.wpl) || 3);
  const blocks = [];
  let cur = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (!w.word.trim()) continue;
    const prev = cur[cur.length - 1];
    const gap = prev ? (w.start - prev.end) : 0;
    const prevEndsSentence = prev && /[.!?]$/.test(prev.word.trim());
    if (cur.length >= wpl || gap > 0.75 || prevEndsSentence) {
      if (cur.length) blocks.push(cur);
      cur = [w];
    } else {
      cur.push(w);
    }
  }
  if (cur.length) blocks.push(cur);
  return blocks.map((ws) => ({
    words: ws,
    start: ws[0].start,
    end: ws[ws.length - 1].end
  }));
}

// ---------- RENDERIZADO DE SUBTITULOS EN CANVAS ----------
function getFontStr(sizePx) {
  const fam = cfg.font === 'Allo' ? "'Allo', sans-serif" : `'${cfg.font}', sans-serif`;
  const noBold = (cfg.font === 'Anton' || cfg.font === 'Bangers' || cfg.font === 'Titan One');
  const weight = noBold ? '400' : (cfg.font === 'Caveat' || cfg.font === 'Fredoka' ? '700' : '900');
  const style = cfg.italic ? 'italic ' : '';
  return `${style}${weight} ${Math.round(sizePx)}px ${fam}`;
}

function drawFrame(t, mode = previewMode) {
  ctx.clearRect(0, 0, W, H);

  // 1) Fondo según modo
  if (mode === 'chroma') {
    ctx.fillStyle = $('selChromaColor').value || '#00FF00';
    ctx.fillRect(0, 0, W, H);
  } else if (mode === 'full') {
    if (videoEl && videoEl.readyState >= 2) {
      ctx.drawImage(videoEl, 0, 0, W, H);
    } else {
      // Fondo demo elegante estilo Pa'l Maestro
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#1F2536');
      g.addColorStop(1, '#0F172A');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(255,208,0,0.08)';
      ctx.lineWidth = 2;
      for (let x = 0; x < W; x += 72) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 72) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.font = "800 34px 'Allo', sans-serif";
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Sube un video o arrastra los subtítulos aquí', W / 2, H * 0.36);
    }
  }
  // mode === 'alpha': queda 100% transparente

  // Guías de centrado mientras se arrastra
  if (isDragging) {
    ctx.save();
    ctx.setLineDash([12, 10]);
    ctx.lineWidth = 3;
    if (Math.abs(cfg.posX - 50) <= 1.5) {
      ctx.strokeStyle = '#FFD000';
      ctx.beginPath(); ctx.moveTo(W / 2, 0); ctx.lineTo(W / 2, H); ctx.stroke();
    }
    if (Math.abs(cfg.posY - 50) <= 1.5) {
      ctx.strokeStyle = '#FFD000';
      ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke();
    }
    ctx.restore();
  }

  // 2) Buscar bloque activo
  const blocks = buildBlocks();
  const blkIdx = blocks.findIndex((b) => t >= b.start - 0.04 && t <= b.end + 0.08);
  if (blkIdx < 0) return;
  const blk = blocks[blkIdx];

  const scaleFactor = Math.min(W, H) / 1080;
  const baseSize = cfg.size * scaleFactor;
  const font = getFontStr(baseSize);
  ctx.font = font;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  const maxLineW = W * (cfg.maxW / 100);
  const spaceW = ctx.measureText(' ').width * 1.12;

  const visWords = cfg.anim === 'typewriter'
    ? blk.words.filter((w) => t >= w.start - 0.02)
    : blk.words;
  if (!visWords.length) return;

  const lines = [];
  let curLine = [];
  let curW = 0;
  visWords.forEach((w) => {
    const label = cfg.upper ? w.word.toUpperCase() : w.word;
    const tw = ctx.measureText(label).width;
    if (curLine.length && curW + spaceW + tw > maxLineW) {
      lines.push({ items: curLine, width: curW });
      curLine = [{ w, label, tw }];
      curW = tw;
    } else {
      curW += (curLine.length ? spaceW : 0) + tw;
      curLine.push({ w, label, tw });
    }
  });
  if (curLine.length) lines.push({ items: curLine, width: curW });

  const lineH = baseSize * 1.26;
  const totalH = lines.length * lineH;
  const anchorX = W * (cfg.posX / 100);
  const anchorY = H * (cfg.posY / 100);

  let blockOffsetY = 0;
  let blockAlpha = 1;
  if (cfg.anim === 'slide' || cfg.anim === 'glide') {
    const u = easeOutCubic((t - blk.start) / 0.24);
    blockOffsetY = (1 - u) * (cfg.anim === 'glide' ? 22 : 34) * scaleFactor;
    blockAlpha = clamp((t - blk.start) / 0.14, 0, 1);
  }

  ctx.save();
  ctx.globalAlpha = blockAlpha;
  ctx.translate(anchorX, anchorY + blockOffsetY);
  if (cfg.tilt) {
    const deg = (blkIdx % 2 === 0 ? -2.4 : 2.4) * (Math.PI / 180);
    ctx.rotate(deg);
  }

  // Cajas de fondo de bloque completo (White Card, Black Bar, Charcoal)
  const maxWFound = Math.max(...lines.map((l) => l.width));
  if (cfg.boxStyle === 'white_card' || cfg.boxStyle === 'charcoal' || cfg.boxStyle === 'black_bar') {
    const padX = 28 * scaleFactor;
    const padY = 16 * scaleFactor;
    const rad = cfg.boxStyle === 'black_bar' ? 8 * scaleFactor : 18 * scaleFactor;
    rr(-maxWFound / 2 - padX, -totalH / 2 - padY, maxWFound + padX * 2, totalH + padY * 2, rad);
    ctx.fillStyle = cfg.boxStyle === 'white_card'
      ? (cfg.colBox || '#FFFFFF')
      : cfg.boxStyle === 'black_bar'
        ? 'rgba(0,0,0,0.92)'
        : 'rgba(30,41,59,0.88)';
    if (cfg.shadow) {
      ctx.shadowColor = 'rgba(0,0,0,0.35)';
      ctx.shadowBlur = 16 * scaleFactor;
      ctx.shadowOffsetY = 6 * scaleFactor;
    }
    ctx.fill();
    ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    if (cfg.boxStyle === 'white_card') {
      ctx.strokeStyle = 'rgba(17,24,39,0.18)';
      ctx.lineWidth = 3 * scaleFactor;
      ctx.stroke();
    }
  }

  // Dibujar línea por línea y palabra por palabra
  lines.forEach((ln, li) => {
    const y = -totalH / 2 + lineH * (li + 0.5);
    let x = -ln.width / 2;

    ln.items.forEach(({ w, label, tw }) => {
      const isActive = t >= w.start - 0.03 && t <= w.end + 0.05;
      const isHighlight = isActive || !!w.star;
      const wordProg = clamp((t - w.start) / 0.18, 0, 1);
      let sc = w.star ? 1.08 : 1;
      let wordDy = 0;

      if (isActive) {
        if (cfg.anim === 'pop') sc = 0.84 + 0.30 * easeOutBack(wordProg);
        else if (cfg.anim === 'pulse') sc = 1 + 0.14 * Math.sin(wordProg * Math.PI);
        else if (cfg.anim === 'karaoke' || cfg.anim === 'pill') sc = 1 + 0.09 * Math.sin(wordProg * Math.PI);
        else if (cfg.anim === 'glide') wordDy = -(1 - easeOutCubic(wordProg)) * 12 * scaleFactor;
      }

      const cx = x + tw / 2;
      ctx.save();
      ctx.translate(cx, y + wordDy);
      ctx.scale(sc, sc);

      // Pastilla / Pill solo en la palabra activa
      if ((cfg.boxStyle === 'pill_active' || cfg.anim === 'pill') && isActive) {
        const px = 16 * scaleFactor, py = 10 * scaleFactor;
        rr(-tw / 2 - px, -baseSize * 0.54 - py / 2, tw + px * 2, baseSize * 1.08 + py, 16 * scaleFactor);
        ctx.fillStyle = cfg.colBox;
        if (cfg.shadow) {
          ctx.shadowColor = 'rgba(0,0,0,0.45)';
          ctx.shadowOffsetX = 4 * scaleFactor;
          ctx.shadowOffsetY = 4 * scaleFactor;
        }
        ctx.fill();
        ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
        if (cfg.stroke > 0) {
          ctx.strokeStyle = cfg.colStroke;
          ctx.lineWidth = Math.max(2, cfg.stroke * 0.42 * scaleFactor);
          ctx.stroke();
        }
      }

      // Destacador / Marker debajo de la palabra activa
      if (cfg.boxStyle === 'marker' && isHighlight) {
        const mh = baseSize * 0.32;
        rr(-tw / 2 - 8 * scaleFactor, baseSize * 0.14, tw + 16 * scaleFactor, mh, 6 * scaleFactor);
        ctx.fillStyle = cfg.colBox;
        ctx.fill();
      }

      ctx.font = font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round';

      // Resplandor Glow real (estilo VEED Bubble Red Glow / Pink Glow / Lime)
      if (cfg.glow > 0) {
        ctx.save();
        ctx.shadowColor = isHighlight ? cfg.colActive : cfg.colText;
        ctx.shadowBlur = cfg.glow * scaleFactor * (isActive ? 1.35 : 0.85);
        ctx.fillStyle = isHighlight ? cfg.colActive : cfg.colText;
        ctx.fillText(label, 0, 0);
        ctx.restore();
      }

      if (cfg.shadow && cfg.glow === 0) {
        ctx.shadowColor = 'rgba(0,0,0,0.65)';
        ctx.shadowBlur = (cfg.anim === 'karaoke' || cfg.anim === 'glide') ? 14 * scaleFactor : 0;
        ctx.shadowOffsetX = 4 * scaleFactor;
        ctx.shadowOffsetY = 5 * scaleFactor;
      }

      if (cfg.stroke > 0) {
        ctx.strokeStyle = cfg.colStroke;
        ctx.lineWidth = cfg.stroke * scaleFactor * 1.6;
        ctx.strokeText(label, 0, 0);
      }

      ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
      ctx.fillStyle = isHighlight ? cfg.colActive : cfg.colText;
      ctx.fillText(label, 0, 0);

      ctx.restore();
      x += tw + spaceW;
    });
  });

  ctx.restore();
}

// ---------- INTERACCION: ARRASTRAR SUBTITULOS EN EL CANVAS ----------
function pointerToPercent(e) {
  const rect = cv.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  const px = clamp(((clientX - rect.left) / rect.width) * 100, 15, 85);
  const py = clamp(((clientY - rect.top) / rect.height) * 100, 10, 92);
  return { px: Math.round(px), py: Math.round(py) };
}

function onDragStart(e) {
  isDragging = true;
  const { px, py } = pointerToPercent(e);
  cfg.posX = Math.abs(px - 50) <= 2 ? 50 : px;
  cfg.posY = py;
  syncControlsFromCfg();
  drawFrame(curTime);
}
function onDragMove(e) {
  if (!isDragging) return;
  e.preventDefault();
  const { px, py } = pointerToPercent(e);
  cfg.posX = Math.abs(px - 50) <= 2 ? 50 : px;
  cfg.posY = py;
  syncControlsFromCfg();
  drawFrame(curTime);
}
function onDragEnd() {
  if (!isDragging) return;
  isDragging = false;
  drawFrame(curTime);
}

cv.addEventListener('mousedown', onDragStart);
window.addEventListener('mousemove', onDragMove);
window.addEventListener('mouseup', onDragEnd);
cv.addEventListener('touchstart', onDragStart, { passive: false });
window.addEventListener('touchmove', onDragMove, { passive: false });
window.addEventListener('touchend', onDragEnd);

// ---------- CARGA DE VIDEO Y EXTRACCION DE AUDIO ----------
async function extractAudioViaMediabunny(file) {
  const M = window.Mediabunny;
  if (!M || !M.Input || !M.BlobSource || !M.AudioBufferSink) return null;
  const input = new M.Input({ formats: M.ALL_FORMATS, source: new M.BlobSource(file) });
  const audioTrack = await input.getPrimaryAudioTrack();
  if (!audioTrack) return null;
  const sink = new M.AudioBufferSink(audioTrack);
  const buffers = [];
  let totalFrames = 0;
  let sr = 48000;
  let ch = 1;
  for await (const wrapped of sink.buffers()) {
    const b = wrapped.buffer;
    if (!b) continue;
    sr = b.sampleRate;
    ch = b.numberOfChannels;
    buffers.push(b);
    totalFrames += b.length;
  }
  if (!totalFrames) return null;
  const ac = new (window.AudioContext || window.webkitAudioContext)();
  const merged = ac.createBuffer(ch, totalFrames, sr);
  let offset = 0;
  for (const b of buffers) {
    for (let c = 0; c < ch; c++) {
      merged.getChannelData(c).set(b.getChannelData(Math.min(c, b.numberOfChannels - 1)), offset);
    }
    offset += b.length;
  }
  await ac.close();
  return merged;
}

async function extractVideoAudio(file) {
  const isLargeOrMov = file.size > 80 * 1024 * 1024 || /\.mov$/i.test(file.name);

  // Para archivos grandes (>80 MB) o .MOV: usar Mediabunny primero (lee por bloques sin cargar 2 GB a RAM)
  if (isLargeOrMov) {
    try {
      const mbBuf = await extractAudioViaMediabunny(file);
      if (mbBuf && mbBuf.length > 0) return mbBuf;
    } catch (err) {
      console.warn('Mediabunny streaming falló:', err);
    }
    if (file.size > 400 * 1024 * 1024) {
      // Evitar colgar la pestaña cargando >400 MB completos a RAM con arrayBuffer()
      return null;
    }
  }

  // Archivos livianos o solo audio: Web Audio API directo
  try {
    const ab = await file.arrayBuffer();
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const decoded = await ac.decodeAudioData(ab);
    await ac.close();
    if (decoded && decoded.length > 0) return decoded;
  } catch (err) {
    console.warn('decodeAudioData falló, intentando Mediabunny...', err);
  }

  if (!isLargeOrMov) {
    try {
      const mbBuf = await extractAudioViaMediabunny(file);
      if (mbBuf && mbBuf.length > 0) return mbBuf;
    } catch (err) {
      console.warn('Extractor Mediabunny falló:', err);
    }
  }
  return null;
}

async function handleVideoFile(file) {
  if (!file) return;
  videoFile = file;
  videoEl = null;
  videoAudioBuf = null;
  $('dzTitle').textContent = `✅ ${file.name}`;
  $('vidMeta').textContent = '⏳ Analizando archivo y audio...';

  // 1) Iniciar extracción de audio INMEDIATAMENTE (independiente de si Chrome puede reproducir el códec de video del .MOV)
  audioExtractPromise = extractVideoAudio(file);

  // 2) Intentar cargar vista previa de video si el navegador soporta el códec
  const isAudioOnly = (file.type || '').startsWith('audio/') || /\.(mp3|wav|m4a|ogg|flac)$/i.test(file.name);
  let videoLoaded = false;
  if (!isAudioOnly) {
    const url = URL.createObjectURL(file);
    const v = document.createElement('video');
    v.src = url;
    v.playsInline = true;
    v.preload = 'auto';

    videoLoaded = await new Promise((res) => {
      const done = (ok) => { v.onloadedmetadata = null; v.onerror = null; res(ok); };
      v.onloadedmetadata = () => done(true);
      v.onerror = () => done(false);
      setTimeout(() => done(false), 5000);
    });

    if (videoLoaded && v.videoWidth > 0) {
      videoEl = v;
      W = v.videoWidth || 1080;
      H = v.videoHeight || 1920;
      cv.width = W;
      cv.height = H;
      duration = isFinite(v.duration) && v.duration > 0 ? v.duration : 10;
      $('rngSeek').max = duration.toFixed(2);
      curTime = 0;
      v.currentTime = 0;
      v.onseeked = () => drawFrame(curTime);
      drawFrame(0);
      updateTimeUI();
    }
  }

  // 3) Esperar extracción de audio y actualizar estado
  const buf = await audioExtractPromise;
  videoAudioBuf = buf;
  if (buf) {
    if (!videoLoaded) {
      duration = buf.duration || 10;
      $('rngSeek').max = duration.toFixed(2);
      curTime = 0;
      drawFrame(0);
      updateTimeUI();
      $('vidMeta').textContent = `Audio listo (${duration.toFixed(1)}s · vista previa .MOV no soportada por Chrome, sí puedes transcribir y exportar Overlays/SRT)`;
    } else {
      $('vidMeta').textContent = `${W}×${H} · ${duration.toFixed(1)}s · Audio listo`;
    }
  } else {
    $('vidMeta').textContent = videoLoaded
      ? `${W}×${H} · ${duration.toFixed(1)}s · Sin pista de audio`
      : `Códec no soportado por el navegador (prueba MP4 H.264/AAC o audio MP3/WAV)`;
  }
}

async function resampleTo16kMono(audioBuf) {
  const targetSr = 16000;
  const frames = Math.ceil(audioBuf.duration * targetSr);
  const oc = new OfflineAudioContext(1, frames, targetSr);
  const src = oc.createBufferSource();
  src.buffer = audioBuf;
  src.connect(oc.destination);
  src.start(0);
  const rendered = await oc.startRendering();
  return rendered.getChannelData(0);
}

// ---------- TRANSCRIPCION IA EN EL NAVEGADOR (WHISPER / TRANSFORMERS.JS v3) ----------
async function runWhisperTranscription() {
  if (!videoFile) {
    alert('Primero sube un video (MP4, MOV o WebM).');
    return;
  }
  const btn = $('btnTranscribe');
  btn.disabled = true;
  $('aiProgWrap').hidden = false;
  $('aiProgFill').style.width = '4%';
  if (!videoAudioBuf && audioExtractPromise) {
    $('aiProgTxt').textContent = 'Extrayendo pista de audio del video...';
    await audioExtractPromise;
  }
  if (!videoAudioBuf) {
    $('aiProgTxt').textContent = 'Este archivo no tiene una pista de audio legible (prueba convertirlo a MP4 con audio AAC).';
    btn.disabled = false;
    return;
  }
  const modelId = $('selModel').value;
  const lang = $('selLang').value;
  $('aiProgFill').style.width = '8%';
  $('aiProgTxt').textContent = 'Cargando motor de transcripción local...';

  try {
    const { env, pipeline } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3');
    env.allowLocalModels = false;

    if (!cachedTranscriber || cachedModelId !== modelId) {
      $('aiProgTxt').textContent = `Descargando modelo de voz (se guarda en caché para futuras veces)...`;
      const device = navigator.gpu ? 'webgpu' : 'wasm';
      cachedTranscriber = await pipeline('automatic-speech-recognition', modelId, {
        device,
        progress_callback: (p) => {
          if (p && typeof p.progress === 'number') {
            $('aiProgFill').style.width = `${Math.round(p.progress)}%`;
            $('aiProgTxt').textContent = `Cargando motor (${p.file || 'modelo'}): ${Math.round(p.progress)}%`;
          }
        }
      });
      cachedModelId = modelId;
    }

    $('aiProgFill').style.width = '92%';
    $('aiProgTxt').textContent = 'Preparando audio a 16 kHz y transcribiendo palabra por palabra...';
    const pcm16k = await resampleTo16kMono(videoAudioBuf);

    const out = await cachedTranscriber(pcm16k, {
      language: lang,
      task: 'transcribe',
      return_timestamps: 'word',
      chunk_length_s: 30,
      stride_length_s: 5
    });

    const parsed = [];
    if (Array.isArray(out.chunks) && out.chunks.length) {
      out.chunks.forEach((ch, idx) => {
        const txt = (ch.text || '').trim();
        if (!txt) return;
        const st = Number(ch.timestamp?.[0] ?? 0);
        const en = Number(ch.timestamp?.[1] ?? (st + 0.35));
        parsed.push({ word: txt, start: Math.max(0, st), end: Math.max(st + 0.12, en) });
      });
    } else if (out.text) {
      // Fallback si el modelo devolvió texto sin chunks
      const toks = out.text.trim().split(/\s+/);
      const step = duration / Math.max(1, toks.length);
      toks.forEach((tok, i) => parsed.push({ word: tok, start: i * step, end: (i + 1) * step }));
    }

    if (!parsed.length) throw new Error('No se detectaron palabras habladas en el audio.');
    words = parsed;
    renderWordsEditor();
    curTime = words[0].start;
    if (videoEl) videoEl.currentTime = curTime;
    drawFrame(curTime);
    updateTimeUI();

    $('aiProgFill').style.width = '100%';
    $('aiProgTxt').textContent = `✅ ¡Listo! ${words.length} palabras transcritas con tiempos exactos.`;
  } catch (err) {
    console.error(err);
    $('aiProgTxt').textContent = `❌ Error: ${err.message}`;
  } finally {
    btn.disabled = false;
  }
}

// ---------- IMPORTAR / EXPORTAR SRT Y ASS ----------
function parseSrtTime(ts) {
  const m = ts.trim().replace(',', '.').match(/(\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!m) return 0;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
}

function importSrtText(raw) {
  const blocks = raw.replace(/\r/g, '').split(/\n\n+/);
  const out = [];
  blocks.forEach((b) => {
    const lines = b.split('\n').map((x) => x.trim()).filter(Boolean);
    const ti = lines.findIndex((l) => l.includes('-->'));
    if (ti < 0) return;
    const [a, c] = lines[ti].split('-->');
    const st = parseSrtTime(a), en = parseSrtTime(c);
    const txt = lines.slice(ti + 1).join(' ').replace(/<[^>]+>/g, '').trim();
    const toks = txt.split(/\s+/).filter(Boolean);
    if (!toks.length) return;
    const step = Math.max(0.1, en - st) / toks.length;
    toks.forEach((tok, i) => out.push({ word: tok, start: st + i * step, end: st + (i + 1) * step }));
  });
  if (!out.length) { alert('No pude leer subtítulos de ese archivo.'); return; }
  words = out;
  if (!videoEl) {
    duration = Math.max(10, words[words.length - 1].end + 0.5);
    $('rngSeek').max = duration.toFixed(2);
  }
  renderWordsEditor();
  drawFrame(curTime);
}

function downloadText(content, filename, mime = 'text/plain;charset=utf-8') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], { type: mime }));
  a.download = filename;
  a.click();
}

function exportSrt() {
  const blocks = buildBlocks();
  if (!blocks.length) { alert('No hay subtítulos para exportar.'); return; }
  const out = blocks.map((b, i) => {
    const txt = b.words.map((w) => cfg.upper ? w.word.toUpperCase() : w.word).join(' ');
    return `${i + 1}\n${fmtSrtTime(b.start)} --> ${fmtSrtTime(b.end)}\n${txt}\n`;
  }).join('\n');
  downloadText(out, 'subtitulos_palmaestro.srt');
}

function exportAss() {
  const blocks = buildBlocks();
  if (!blocks.length) { alert('No hay subtítulos para exportar.'); return; }
  const marginV = Math.round(H * (1 - cfg.posY / 100));
  const prim = hexToAssBGR(cfg.colActive);
  const sec = hexToAssBGR(cfg.colText);
  const outl = hexToAssBGR(cfg.colStroke);
  const header = `[Script Info]
Title: Pa'l Sub - Pa'l Maestro
ScriptType: v4.00+
PlayResX: ${W}
PlayResY: ${H}

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: PalMaestro,${cfg.font},${cfg.size},${prim},${sec},${outl},&H80000000,-1,0,0,0,100,100,0,0,1,${cfg.stroke},${cfg.shadow ? 3 : 0},2,40,40,${marginV},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
`;
  const events = blocks.map((b) => {
    const kLine = b.words.map((w) => {
      const cs = Math.max(5, Math.round((w.end - w.start) * 100));
      const lbl = cfg.upper ? w.word.toUpperCase() : w.word;
      return `{\\kf${cs}}${lbl}`;
    }).join(' ');
    return `Dialogue: 0,${fmtAssTime(b.start)},${fmtAssTime(b.end)},PalMaestro,,0,0,0,,${kLine}`;
  }).join('\n');
  downloadText(header + events + '\n', 'subtitulos_palmaestro.ass');
}

// ---------- EXPORTACION DE VIDEO (CHROMA MP4, TRANSPARENTE WEBM ALFA, FULL MP4) ----------
const yieldUI = (() => {
  const mc = new MessageChannel();
  return () => new Promise((r) => { mc.port1.onmessage = () => r(); mc.port2.postMessage(0); });
})();

function seekVideo(v, t) {
  return new Promise((r) => {
    if (!v || !isFinite(v.duration)) { r(); return; }
    const tgt = clamp(t, 0, Math.max(0, v.duration - 0.03));
    if (Math.abs(v.currentTime - tgt) < 0.006) { r(); return; }
    const h = () => { v.removeEventListener('seeked', h); r(); };
    v.addEventListener('seeked', h);
    v.currentTime = tgt;
    setTimeout(r, 900);
  });
}

async function exportWithMediabunny(mode) {
  if (exporting) return;
  if (!words.length) { alert('Primero transcribe un video o carga la demo / un .SRT.'); return; }
  if (mode === 'full' && !videoEl) { alert('Sube un video para exportar el MP4 completo (o exporta Overlay Chroma/Transparente).'); return; }
  if (!window.VideoEncoder) { alert('Tu navegador no soporta WebCodecs; usa Chrome o Edge actualizado.'); return; }

  stopPlay();
  exporting = true;
  cancelExp = false;
  $('expProgWrap').hidden = false;
  $('expOut').innerHTML = '';
  $('expProgFill').style.width = '2%';
  $('expProgTxt').textContent = 'Inicializando codificador MP4...';

  try {
    const M = window.Mediabunny;
    const mp4 = await M.canEncodeVideo('avc', { width: W, height: H }) && await M.canEncodeAudio('aac');
    const output = new M.Output({
      format: mp4 ? new M.Mp4OutputFormat() : new M.WebMOutputFormat(),
      target: new M.BufferTarget()
    });
    const vs = new M.CanvasSource(cv, { codec: mp4 ? 'avc' : 'vp9', bitrate: M.QUALITY_HIGH });
    output.addVideoTrack(vs, { frameRate: 30 });

    let as = null;
    if (mode === 'full' && videoAudioBuf) {
      as = new M.AudioBufferSource({ codec: mp4 ? 'aac' : 'opus', bitrate: M.QUALITY_HIGH });
      output.addAudioTrack(as);
    }

    await output.start();
    const totalDur = videoEl ? duration : Math.max(1, words[words.length - 1].end + 0.5);
    const N = Math.round(totalDur * 30);

    for (let f = 0; f < N; f++) {
      if (cancelExp) throw new Error('Exportación cancelada.');
      const T = f / 30;
      if (mode === 'full' && videoEl) await seekVideo(videoEl, T);
      drawFrame(T, mode);
      await vs.add(T, 1 / 30);
      if (f % 8 === 0) {
        const pct = Math.round((f / N) * 100);
        $('expProgFill').style.width = `${pct}%`;
        $('expProgTxt').textContent = `Renderizando ${pct}% (${f}/${N} cuadros)...`;
        await yieldUI();
      }
    }

    vs.close();
    if (as && videoAudioBuf) { await as.add(videoAudioBuf); as.close(); }
    $('expProgTxt').textContent = 'Empaquetando archivo final...';
    await output.finalize();

    const ext = mp4 ? 'mp4' : 'webm';
    const mime = mp4 ? 'video/mp4' : 'video/webm';
    const tag = mode === 'chroma' ? 'overlay_chroma' : 'con_subtitulos';
    const fname = `palsub_${tag}_${W}x${H}.${ext}`;
    const url = URL.createObjectURL(new Blob([output.target.buffer], { type: mime }));

    $('expOut').innerHTML = `
      <video controls playsinline src="${url}"></video>
      <a class="ps-dl-link" download="${fname}" href="${url}">⬇️ Descargar ${fname}</a>
    `;
    $('expProgFill').style.width = '100%';
    $('expProgTxt').textContent = `✅ ¡Listo! ${fname}`;
  } catch (err) {
    $('expProgTxt').textContent = `❌ ${err.message}`;
  } finally {
    exporting = false;
    drawFrame(curTime);
  }
}

// Exportación WebM VP9 con canal ALFA real (transparencia nativa para CapCut Desktop / Premiere / DaVinci)
async function exportTransparentWebm() {
  if (exporting) return;
  if (!words.length) { alert('Primero transcribe un video o carga la demo / un .SRT.'); return; }
  const mime = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find((m) => MediaRecorder.isTypeSupported(m));
  if (!mime) { alert('Tu navegador no soporta grabación WebM con canal alfa. Usa Chrome o Edge, o exporta Overlay Chroma Verde (MP4).'); return; }

  stopPlay();
  exporting = true;
  cancelExp = false;
  $('expProgWrap').hidden = false;
  $('expOut').innerHTML = '';
  $('expProgFill').style.width = '0%';
  $('expProgTxt').textContent = 'Grabando overlay transparente (VP9 Alfa)...';

  const totalDur = videoEl ? duration : Math.max(1, words[words.length - 1].end + 0.5);
  const stream = cv.captureStream(30);
  const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8_000_000 });
  const chunks = [];
  rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };

  const done = new Promise((resolve) => { rec.onstop = resolve; });
  rec.start();
  const t0 = performance.now();

  try {
    await new Promise((resolve, reject) => {
      function step() {
        if (cancelExp) { rec.stop(); reject(new Error('Cancelado.')); return; }
        const elapsed = (performance.now() - t0) / 1000;
        if (elapsed >= totalDur) {
          drawFrame(totalDur, 'alpha');
          rec.stop();
          resolve();
          return;
        }
        drawFrame(elapsed, 'alpha');
        const pct = Math.min(99, Math.round((elapsed / totalDur) * 100));
        $('expProgFill').style.width = `${pct}%`;
        $('expProgTxt').textContent = `Grabando transparente (VP9 Alfa): ${pct}% (${elapsed.toFixed(1)}s / ${totalDur.toFixed(1)}s)`;
        requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
    await done;
    const blob = new Blob(chunks, { type: 'video/webm' });
    const url = URL.createObjectURL(blob);
    const fname = `palsub_overlay_transparente_${W}x${H}.webm`;
    $('expOut').innerHTML = `
      <a class="ps-dl-link" download="${fname}" href="${url}">⬇️ Descargar ${fname} (Fondo Transparente)</a>
      <small class="ps-hint">Arrastra este archivo .WebM directamente sobre tu video en CapCut Desktop, Premiere Pro, DaVinci Resolve u OBS.</small>
    `;
    $('expProgFill').style.width = '100%';
    $('expProgTxt').textContent = `✅ Overlay transparente listo (${fname}).`;
  } catch (err) {
    $('expProgTxt').textContent = `❌ ${err.message}`;
  } finally {
    exporting = false;
    drawFrame(curTime);
  }
}

// ---------- REPRODUCCION EN VIVO ----------
function updateTimeUI() {
  $('timeDisplay').textContent = `${fmtTime(curTime)} / ${fmtTime(duration)}`;
  $('rngSeek').value = curTime.toFixed(2);
}

function stopPlay() {
  playing = false;
  cancelAnimationFrame(rafId);
  if (videoEl) videoEl.pause();
  $('btnPlay').textContent = 'Reproducir';
}

function togglePlay() {
  if (exporting) return;
  if (playing) { stopPlay(); return; }
  if (curTime >= duration - 0.05) curTime = 0;
  playing = true;
  $('btnPlay').textContent = 'Pausar';
  if (videoEl) {
    videoEl.currentTime = curTime;
    videoEl.play().catch(() => {});
  } else {
    playStartWall = performance.now();
    playStartVideo = curTime;
  }

  const loop = () => {
    if (!playing) return;
    if (videoEl) {
      curTime = videoEl.currentTime;
      if (videoEl.ended || curTime >= duration) { stopPlay(); return; }
    } else {
      curTime = playStartVideo + (performance.now() - playStartWall) / 1000;
      if (curTime >= duration) { curTime = duration; drawFrame(curTime); updateTimeUI(); stopPlay(); return; }
    }
    drawFrame(curTime);
    updateTimeUI();
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);
}

// ---------- UI PRESETS VISUALES TIPO VEED, CONTROLES Y EDITOR DE PALABRAS ----------
function renderPresetBar() {
  const bar = $('presetBar');
  bar.innerHTML = '';
  const list = activeCatTab === 'all' ? PRESETS : PRESETS.filter((p) => p.cat === activeCatTab);
  list.forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ps-preset-card' + (p.id === activePresetId ? ' active' : '');

    // Mini-preview real con la tipografía, color, glow y caja del estilo
    const bgCss = p.boxStyle === 'white_card' ? p.colBox
      : p.boxStyle === 'black_bar' ? '#000'
      : p.boxStyle === 'charcoal' ? '#334155'
      : 'transparent';
    const glowCss = p.glow > 0 ? `0 0 10px ${p.colActive}` : (p.shadow ? '2px 2px 0 rgba(0,0,0,0.8)' : 'none');
    const strokeCss = p.stroke > 0 ? `-webkit-text-stroke: 0.8px ${p.colStroke};` : '';
    const sampleStyle = `
      font-family:'${p.font}',sans-serif;
      font-style:${p.italic ? 'italic' : 'normal'};
      font-weight:${(p.font === 'Anton' || p.font === 'Bangers' || p.font === 'Titan One') ? 400 : 900};
      text-transform:${p.upper ? 'uppercase' : 'none'};
      color:${p.colText};
      background:${bgCss};
      text-shadow:${glowCss};
      ${strokeCss}
    `;
    const parts = p.sample.split(' ');
    const last = parts.pop();
    const rest = parts.join(' ');
    const activePill = p.boxStyle === 'pill_active'
      ? `background:${p.colBox};color:${p.colActive};padding:1px 5px;border-radius:5px;`
      : `color:${p.colActive};`;

    b.innerHTML = `
      <span class="ps-preset-sample" style="${sampleStyle}">${rest ? rest + ' ' : ''}<span style="${activePill}">${last}</span></span>
      <span class="ps-preset-name">${p.name}</span>
    `;
    b.onclick = () => {
      activePresetId = p.id;
      Object.assign(cfg, p);
      syncControlsFromCfg();
      renderPresetBar();
      drawFrame(curTime);
    };
    bar.appendChild(b);
  });
}

document.querySelectorAll('#presetTabs .ps-cat-tab').forEach((tab) => {
  tab.onclick = () => {
    activeCatTab = tab.dataset.cat;
    document.querySelectorAll('#presetTabs .ps-cat-tab').forEach((t) => t.classList.toggle('active', t === tab));
    renderPresetBar();
  };
});

function syncControlsFromCfg() {
  $('selAnim').value = cfg.anim;
  $('selFont').value = cfg.font;
  $('selBoxStyle').value = cfg.boxStyle || 'none';
  $('rngGlow').value = cfg.glow || 0; $('valGlow').textContent = cfg.glow || 0;
  $('rngPosY').value = cfg.posY; $('valPosY').textContent = cfg.posY;
  $('rngPosX').value = cfg.posX; $('valPosX').textContent = cfg.posX;
  $('rngSize').value = cfg.size; $('valSize').textContent = cfg.size;
  $('rngWpl').value = cfg.wpl;   $('valWpl').textContent = cfg.wpl;
  $('rngMaxW').value = cfg.maxW; $('valMaxW').textContent = cfg.maxW;
  $('rngStroke').value = cfg.stroke; $('valStroke').textContent = cfg.stroke;
  $('colText').value = cfg.colText;
  $('colActive').value = cfg.colActive;
  $('colStroke').value = cfg.colStroke;
  $('colBox').value = cfg.colBox;
  $('chkUpper').checked = !!cfg.upper;
  $('chkItalic').checked = !!cfg.italic;
  $('chkTilt').checked = !!cfg.tilt;
  $('chkShadow').checked = !!cfg.shadow;
}

function renderWordsEditor() {
  const box = $('wordsList');
  box.innerHTML = '';
  $('wordCount').textContent = `${words.length} palabras`;
  words.forEach((w, idx) => {
    const row = document.createElement('div');
    row.className = 'ps-word-row';
    row.innerHTML = `
      <button type="button" class="ps-word-star ${w.star ? 'on' : ''}" title="Destacar esta palabra" aria-label="Destacar esta palabra"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></button>
      <input type="text" value="${w.word.replace(/"/g, '&quot;')}" title="Palabra" />
      <input type="number" step="0.05" min="0" value="${w.start.toFixed(2)}" title="Inicio (s)" />
      <input type="number" step="0.05" min="0" value="${w.end.toFixed(2)}" title="Fin (s)" />
      <button type="button" class="ps-word-del" title="Eliminar">✕</button>
    `;
    const btnStar = row.querySelector('.ps-word-star');
    btnStar.onclick = () => {
      w.star = !w.star;
      btnStar.classList.toggle('on', w.star);
      drawFrame(curTime);
    };
    const [inpW, inpS, inpE] = row.querySelectorAll('input');
    inpW.oninput = () => { w.word = inpW.value; drawFrame(curTime); };
    inpS.onchange = () => { w.start = Math.max(0, Number(inpS.value) || 0); drawFrame(curTime); };
    inpE.onchange = () => { w.end = Math.max(w.start + 0.05, Number(inpE.value) || 0); drawFrame(curTime); };
    inpW.onfocus = () => {
      curTime = w.start + 0.02;
      if (videoEl) videoEl.currentTime = curTime;
      drawFrame(curTime);
      updateTimeUI();
    };
    row.querySelector('.ps-word-del').onclick = () => {
      words.splice(idx, 1);
      renderWordsEditor();
      drawFrame(curTime);
    };
    box.appendChild(row);
  });
}

// ---------- EVENTOS ----------
$('inpVideo').onchange = (e) => handleVideoFile(e.target.files[0]);
const dz = $('dropzone');
dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('over'); });
dz.addEventListener('dragleave', () => dz.classList.remove('over'));
dz.addEventListener('drop', (e) => {
  e.preventDefault(); dz.classList.remove('over');
  if (e.dataTransfer.files[0]) handleVideoFile(e.dataTransfer.files[0]);
});

$('btnTranscribe').onclick = runWhisperTranscription;
$('btnDemo').onclick = () => {
  words = DEMO_WORDS.map((w) => ({ ...w }));
  if (!videoEl) { duration = 10.0; $('rngSeek').max = '10'; }
  curTime = 2.15;
  renderWordsEditor();
  drawFrame(curTime);
  updateTimeUI();
};
$('btnImportSrt').onclick = () => $('inpSrt').click();
$('inpSrt').onchange = async (e) => {
  const f = e.target.files[0]; if (!f) return;
  importSrtText(await f.text());
  e.target.value = '';
};

$('btnAddWord').onclick = () => {
  const lastEnd = words.length ? words[words.length - 1].end : 0;
  words.push({ word: 'nueva', start: lastEnd + 0.1, end: lastEnd + 0.6 });
  renderWordsEditor();
  drawFrame(curTime);
};

$('btnPlay').onclick = togglePlay;
$('btnPreviewMode').onclick = () => {
  const order = ['full', 'chroma', 'alpha'];
  const labels = { full: 'Vista: Video + Subs', chroma: 'Vista: Chroma Verde', alpha: 'Vista: Transparente' };
  previewMode = order[(order.indexOf(previewMode) + 1) % order.length];
  $('btnPreviewMode').textContent = labels[previewMode];
  drawFrame(curTime);
};

$('rngSeek').oninput = (e) => {
  curTime = Number(e.target.value) || 0;
  if (videoEl) videoEl.currentTime = curTime;
  drawFrame(curTime);
  updateTimeUI();
};

$('btnCenterPos').onclick = () => {
  cfg.posX = 50; cfg.posY = 74;
  syncControlsFromCfg(); drawFrame(curTime);
};

// Bind de controles de diseño
const bind = (id, key, isNum = false, isBool = false) => {
  $(id).addEventListener(isBool ? 'change' : 'input', (e) => {
    cfg[key] = isBool ? e.target.checked : (isNum ? Number(e.target.value) : e.target.value);
    syncControlsFromCfg();
    drawFrame(curTime);
  });
};
bind('selAnim', 'anim');
bind('selFont', 'font');
bind('selBoxStyle', 'boxStyle');
bind('rngGlow', 'glow', true);
bind('rngPosY', 'posY', true);
bind('rngPosX', 'posX', true);
bind('rngSize', 'size', true);
bind('rngWpl', 'wpl', true);
bind('rngMaxW', 'maxW', true);
bind('rngStroke', 'stroke', true);
bind('colText', 'colText');
bind('colActive', 'colActive');
bind('colStroke', 'colStroke');
bind('colBox', 'colBox');
bind('chkUpper', 'upper', false, true);
bind('chkItalic', 'italic', false, true);
bind('chkTilt', 'tilt', false, true);
bind('chkShadow', 'shadow', false, true);
$('selChromaColor').onchange = () => drawFrame(curTime);

// Botones exportación
$('btnExpChroma').onclick = () => exportWithMediabunny('chroma');
$('btnExpAlpha').onclick = exportTransparentWebm;
$('btnExpFull').onclick = () => exportWithMediabunny('full');
$('btnExpSrt').onclick = exportSrt;
$('btnExpAss').onclick = exportAss;
$('btnCancelExp').onclick = () => { cancelExp = true; };

// Inicio: cargar demo inicial lista para probar de inmediato
(async () => {
  if (document.fonts) await document.fonts.ready;
  renderPresetBar();
  syncControlsFromCfg();
  words = DEMO_WORDS.map((w) => ({ ...w }));
  curTime = 2.15;
  renderWordsEditor();
  drawFrame(curTime);
  updateTimeUI();

  if (window.self !== window.top) {
    const postH = () => {
      try {
        window.parent.postMessage({ type: 'pm-palsub-height', height: Math.max(860, document.documentElement.scrollHeight + 16) }, '*');
      } catch (_) {}
    };
    postH();
    if (window.ResizeObserver) new ResizeObserver(postH).observe(document.body);
    window.addEventListener('resize', postH);
  }
})();
