// Pa'l Fondo · Generador de Fondos Animados Gratis (MP4 Loop sin marca de agua)
// Parte de palmaestro-web (https://github.com/shewinho/palmaestro-web)

(function () {
  const $ = (id) => document.getElementById(id);
  const cv = $('cv');
  const ctx = cv.getContext('2d');

  // ---------- RUIDO 3D RAPIDO (VALUE NOISE SUAVE CON PERMUTACION) ----------
  let perm = new Uint8Array(512);
  function reseed(seedNum) {
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    let s = (seedNum | 0) || 1337;
    for (let i = 255; i > 0; i--) {
      s = (s * 1664525 + 1013904223) | 0;
      const j = ((s >>> 0) % (i + 1));
      const tmp = p[i]; p[i] = p[j]; p[j] = tmp;
    }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  }
  reseed(2026);

  function fade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function hash3(x, y, z) {
    const h = perm[(perm[(perm[x & 255] + (y & 255)) & 255] + (z & 255)) & 255];
    return h / 255;
  }
  function noise3(x, y, z) {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    const xf = x - X, yf = y - Y, zf = z - Z;
    const u = fade(xf), v = fade(yf), w = fade(zf);
    const n000 = hash3(X, Y, Z),     n100 = hash3(X + 1, Y, Z);
    const n010 = hash3(X, Y + 1, Z), n110 = hash3(X + 1, Y + 1, Z);
    const n001 = hash3(X, Y, Z + 1), n101 = hash3(X + 1, Y, Z + 1);
    const n011 = hash3(X, Y + 1, Z + 1), n111 = hash3(X + 1, Y + 1, Z + 1);
    const x00 = lerp(n000, n100, u), x10 = lerp(n010, n110, u);
    const x01 = lerp(n001, n101, u), x11 = lerp(n011, n111, u);
    return lerp(lerp(x00, x10, v), lerp(x01, x11, v), w);
  }
  function fbm3(x, y, z) {
    return 0.62 * noise3(x, y, z) + 0.28 * noise3(x * 2.02, y * 2.02, z * 2.02) + 0.10 * noise3(x * 4.03, y * 4.03, z * 4.03);
  }

  // ---------- TIPOS Y PRESETS ----------
  const TYPES = [
    { id: 'topo',      label: '🗺️ Topográfico' },
    { id: 'marble',    label: '🌊 Mármol Líquido' },
    { id: 'aurora',    label: '✨ Aurora Mesh' },
    { id: 'waves',     label: '⚡ Ondas 3D' },
    { id: 'blueprint', label: '📐 Plano Técnico' },
    { id: 'bokeh',     label: '🌌 Bokeh Luces' },
    { id: 'paper',     label: '🎞️ Papel Explainer' },
    { id: 'tunnel',    label: '🌀 Túnel Geométrico' },
    { id: 'hexgrid',   label: '🔷 Mosaico Pulso' },
    { id: 'rain',      label: '☄️ Speed Lines' }
  ];

  const PRESETS = [
    { id: 'topo_bw', name: 'Topográfico B/N', type: 'topo', bg: '#050608', main: '#FFFFFF', acc: '#94A3B8', speed: 0.9, scale: 1.0, density: 11, stroke: 2.8, alpha: 88, grain: 8, vig: 28 },
    { id: 'pm_obra', name: "Pa'l Maestro Topo", type: 'topo', bg: '#1F2536', main: '#FFD000', acc: '#EF3B39', speed: 1.0, scale: 1.05, density: 10, stroke: 3.0, alpha: 85, grain: 10, vig: 32 },
    { id: 'marble_gold', name: 'Mármol Crema & Oro', type: 'marble', bg: '#F6EFE2', main: '#D4AF37', acc: '#B45309', speed: 0.8, scale: 1.0, density: 9, stroke: 3.2, alpha: 78, grain: 12, vig: 16 },
    { id: 'aurora_neon', name: 'Aurora Neón', type: 'aurora', bg: '#0B1020', main: '#38BDF8', acc: '#EC4899', speed: 1.0, scale: 1.1, density: 8, stroke: 2.5, alpha: 85, grain: 10, vig: 25 },
    { id: 'plano_azul', name: 'Plano Arquitecto', type: 'blueprint', bg: '#0E2448', main: '#38BDF8', acc: '#FFFFFF', speed: 0.8, scale: 1.0, density: 12, stroke: 1.8, alpha: 70, grain: 6, vig: 35 },
    { id: 'papel_exp', name: 'Papel Explainer', type: 'paper', bg: '#F7EFE1', main: '#D6C7AE', acc: '#1F2536', speed: 1.0, scale: 1.0, density: 10, stroke: 2.0, alpha: 85, grain: 22, vig: 18 },
    { id: 'ondas_dark', name: 'Ondas Minimal', type: 'waves', bg: '#09090B', main: '#F5C518', acc: '#FF5A1F', speed: 1.1, scale: 1.0, density: 14, stroke: 2.4, alpha: 85, grain: 8, vig: 30 },
    { id: 'bokeh_warm', name: 'Bokeh Cálido', type: 'bokeh', bg: '#130F1E', main: '#F59E0B', acc: '#EF4444', speed: 0.9, scale: 1.1, density: 14, stroke: 2.0, alpha: 80, grain: 10, vig: 35 }
  ];

  const PALETTES = [
    ['#050608', '#FFFFFF', '#94A3B8'],
    ['#1F2536', '#FFD000', '#EF3B39'],
    ['#0E172A', '#38BDF8', '#A78BFA'],
    ['#062921', '#34D399', '#FDE047'],
    ['#2A0C0C', '#F97316', '#FDE68A'],
    ['#F6EFE2', '#1F2536', '#EF3B39'],
    ['#140B2E', '#F472B6', '#38BDF8'],
    ['#18181B', '#A3E635', '#22C55E']
  ];

  // Estado
  let W = 1080, H = 1920, durSec = 10, fps = 30;
  let playing = true, exporting = false, cancelExp = false;
  let rafId = 0, lastWall = performance.now(), simTime = 0;
  let activePreset = 'topo_bw';

  const cfg = {
    type: 'topo',
    bg: '#050608',
    main: '#FFFFFF',
    acc: '#94A3B8',
    speed: 0.9,
    scale: 1.0,
    density: 11,
    stroke: 2.8,
    alpha: 88,
    grain: 8,
    vig: 28,
    loop: true
  };

  // Patrón de grano pre-generado (rápido)
  const grainCv = document.createElement('canvas');
  grainCv.width = 256; grainCv.height = 256;
  const gCtx = grainCv.getContext('2d');
  function refreshGrain() {
    const img = gCtx.createImageData(256, 256);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const v = (Math.random() * 255) | 0;
      d[i] = v; d[i + 1] = v; d[i + 2] = v; d[i + 3] = 255;
    }
    gCtx.putImageData(img, 0, 0);
  }
  refreshGrain();

  // Helpers de color
  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function mixHex(h1, h2, t) {
    const [r1, g1, b1] = hexToRgb(h1), [r2, g2, b2] = hexToRgb(h2);
    return `rgb(${Math.round(lerp(r1, r2, t))},${Math.round(lerp(g1, g2, t))},${Math.round(lerp(b1, b2, t))})`;
  }

  // Fase temporal (loop perfecto circular o continuo)
  function getTimeCoords(t) {
    if (cfg.loop) {
      const u = ((t % durSec) + durSec) % durSec / durSec;
      const ang = u * Math.PI * 2;
      const rad = 0.55 * cfg.speed;
      return { u, ang, tx: Math.cos(ang) * rad, ty: Math.sin(ang) * rad, tz: Math.sin(ang) * rad + 2.5 };
    }
    const s = t * 0.25 * cfg.speed;
    return { u: (t % durSec) / durSec, ang: s * Math.PI * 2, tx: s, ty: s * 0.7, tz: s + 2.5 };
  }

  // ---------- 1. TOPOGRAFICO (MARCHING SQUARES REAL) ----------
  function drawTopo(tc) {
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);

    // Grilla adaptativa para suavidad y buena velocidad
    const cols = W > H ? 96 : 64;
    const rows = Math.round(cols * (H / W));
    const cellW = W / cols;
    const cellH = H / rows;
    const freq = 0.036 / cfg.scale;
    const field = new Float32Array((cols + 1) * (rows + 1));

    for (let j = 0; j <= rows; j++) {
      const ny = j * freq * (H / rows / (W / cols));
      for (let i = 0; i <= cols; i++) {
        const nx = i * freq;
        field[j * (cols + 1) + i] = fbm3(nx + tc.tx, ny + tc.ty, tc.tz);
      }
    }

    const levels = Math.max(3, Math.round(cfg.density));
    const baseAlpha = cfg.alpha / 100;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const scaleStroke = Math.min(W, H) / 1080;

    for (let lv = 1; lv < levels; lv++) {
      const iso = 0.20 + (lv / levels) * 0.62;
      const isAccent = (lv % 4 === 0);
      ctx.strokeStyle = isAccent ? cfg.acc : cfg.main;
      ctx.globalAlpha = baseAlpha * (isAccent ? 1.0 : 0.78);
      ctx.lineWidth = cfg.stroke * scaleStroke * (isAccent ? 1.35 : 0.95);
      ctx.beginPath();

      for (let j = 0; j < rows; j++) {
        const rowOff = j * (cols + 1);
        const nextOff = (j + 1) * (cols + 1);
        const y0 = j * cellH;
        const y1 = y0 + cellH;

        for (let i = 0; i < cols; i++) {
          const v0 = field[rowOff + i];
          const v1 = field[rowOff + i + 1];
          const v2 = field[nextOff + i + 1];
          const v3 = field[nextOff + i];

          const idx = (v0 > iso ? 8 : 0) | (v1 > iso ? 4 : 0) | (v2 > iso ? 2 : 0) | (v3 > iso ? 1 : 0);
          if (idx === 0 || idx === 15) continue;

          const x0 = i * cellW;
          const x1 = x0 + cellW;
          const top = [x0 + ((iso - v0) / (v1 - v0 || 1e-6)) * cellW, y0];
          const right = [x1, y0 + ((iso - v1) / (v2 - v1 || 1e-6)) * cellH];
          const bottom = [x0 + ((iso - v3) / (v2 - v3 || 1e-6)) * cellW, y1];
          const left = [x0, y0 + ((iso - v0) / (v3 - v0 || 1e-6)) * cellH];

          const seg = (a, b) => { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); };
          switch (idx) {
            case 1: case 14: seg(left, bottom); break;
            case 2: case 13: seg(bottom, right); break;
            case 3: case 12: seg(left, right); break;
            case 4: case 11: seg(top, right); break;
            case 5: seg(left, top); seg(bottom, right); break;
            case 6: case 9: seg(top, bottom); break;
            case 7: case 8: seg(left, top); break;
            case 10: seg(left, bottom); seg(top, right); break;
          }
        }
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // ---------- 2. MARMOL LIQUIDO ----------
  function drawMarble(tc) {
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);
    const maxD = Math.max(W, H);
    const a = tc.ang;
    const blobs = [
      { cx: 0.25 + 0.16 * Math.sin(a),       cy: 0.22 + 0.14 * Math.cos(a),       r: 0.58, col: cfg.main },
      { cx: 0.78 + 0.15 * Math.cos(a + 1.2), cy: 0.36 + 0.18 * Math.sin(a + 0.6), r: 0.62, col: cfg.acc },
      { cx: 0.34 + 0.18 * Math.sin(a + 2.4), cy: 0.76 + 0.14 * Math.cos(a + 1.1), r: 0.64, col: cfg.main },
      { cx: 0.74 + 0.14 * Math.cos(a + 3.6), cy: 0.80 + 0.12 * Math.sin(a + 2.0), r: 0.54, col: cfg.acc }
    ];
    ctx.save();
    blobs.forEach((b) => {
      const x = b.cx * W, y = b.cy * H, r = b.r * maxD * cfg.scale;
      const g = ctx.createRadialGradient(x, y, r * 0.04, x, y, r);
      g.addColorStop(0, b.col);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = (cfg.alpha / 100) * 0.55;
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    });

    const nVeins = Math.max(4, Math.round(cfg.density));
    const sc = Math.min(W, H) / 1080;
    for (let v = 0; v < nVeins; v++) {
      ctx.strokeStyle = v % 2 === 0 ? cfg.main : cfg.acc;
      ctx.globalAlpha = (cfg.alpha / 100) * 0.32;
      ctx.lineWidth = cfg.stroke * sc * (1.2 + (v % 3) * 0.6);
      ctx.beginPath();
      const baseY = (H / nVeins) * (v + 0.5);
      for (let x = 0; x <= W; x += 28) {
        const y = baseY
          + Math.sin((x / W) * 6 * cfg.scale + a + v * 1.3) * 95 * sc
          + Math.cos((x / W) * 11 * cfg.scale - a + v * 2.1) * 40 * sc;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- 3. AURORA MESH ----------
  function drawAurora(tc) {
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);
    const a = tc.ang;
    const count = Math.max(3, Math.min(10, Math.round(cfg.density * 0.5)));
    const maxD = Math.max(W, H);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < count; i++) {
      const ph = (i / count) * Math.PI * 2;
      const x = (0.5 + 0.36 * Math.sin(a + ph)) * W;
      const y = (0.5 + 0.36 * Math.cos(a * 1 + ph * 1.5)) * H;
      const r = (0.45 + 0.15 * Math.sin(a + i)) * maxD * cfg.scale;
      const col = mixHex(cfg.main, cfg.acc, i / Math.max(1, count - 1));
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, col);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = (cfg.alpha / 100) * 0.65;
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // ---------- 4. ONDAS 3D ----------
  function drawWaves(tc) {
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);
    const nLines = Math.max(6, Math.round(cfg.density * 2.2));
    const sc = Math.min(W, H) / 1080;
    const a = tc.ang;
    ctx.save();
    for (let i = 0; i < nLines; i++) {
      const frac = i / (nLines - 1);
      const baseY = H * (0.12 + frac * 0.76);
      ctx.strokeStyle = mixHex(cfg.main, cfg.acc, frac);
      ctx.globalAlpha = (cfg.alpha / 100) * (0.35 + 0.65 * Math.sin(frac * Math.PI));
      ctx.lineWidth = cfg.stroke * sc;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 20) {
        const nx = (x / W) * 4.5 * cfg.scale;
        const n = fbm3(nx, frac * 3.0, tc.tz);
        const wave = Math.sin(nx * 2 + a + frac * 5) * 45 * sc + (n - 0.5) * 160 * sc;
        const y = baseY + wave;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- 5. PLANO TECNICO (BLUEPRINT) ----------
  function drawBlueprint(tc) {
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);
    const sc = Math.min(W, H) / 1080;
    const step = Math.max(36, Math.round((120 / cfg.scale) * sc));
    const ox = (tc.u * step * 2) % step;
    const oy = (tc.u * step) % step;
    ctx.save();

    // Grilla fina
    ctx.strokeStyle = cfg.main;
    ctx.globalAlpha = (cfg.alpha / 100) * 0.22;
    ctx.lineWidth = Math.max(1, cfg.stroke * 0.5 * sc);
    ctx.beginPath();
    for (let x = -step + ox; x < W + step; x += step / 2) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
    for (let y = -step + oy; y < H + step; y += step / 2) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
    ctx.stroke();

    // Grilla principal
    ctx.globalAlpha = (cfg.alpha / 100) * 0.55;
    ctx.lineWidth = cfg.stroke * sc;
    ctx.beginPath();
    for (let x = -step + ox; x < W + step; x += step * 2) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
    for (let y = -step + oy; y < H + step; y += step * 2) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
    ctx.stroke();

    // Cruces de registro (+) animadas
    ctx.strokeStyle = cfg.acc;
    ctx.globalAlpha = (cfg.alpha / 100) * 0.85;
    ctx.lineWidth = cfg.stroke * 1.1 * sc;
    const cr = 10 * sc;
    ctx.beginPath();
    for (let x = -step + ox; x < W + step; x += step * 2) {
      for (let y = -step + oy; y < H + step; y += step * 2) {
        ctx.moveTo(x - cr, y); ctx.lineTo(x + cr, y);
        ctx.moveTo(x, y - cr); ctx.lineTo(x, y + cr);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  // ---------- 6. BOKEH & PARTICULAS ----------
  function drawBokeh(tc) {
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);
    const n = Math.max(10, Math.round(cfg.density * 2.5));
    const sc = Math.min(W, H) / 1080;
    const a = tc.ang;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < n; i++) {
      const px = hash3(i, 1, 2), py = hash3(i, 3, 4), pr = hash3(i, 5, 6);
      const rad = (24 + pr * 130) * cfg.scale * sc;
      const x = ((px + 0.08 * Math.sin(a + i * 1.7)) % 1 + 1) % 1 * W;
      const y = ((py - tc.u * (0.25 + pr * 0.5)) % 1 + 1) % 1 * H;
      const col = i % 2 === 0 ? cfg.main : cfg.acc;
      const g = ctx.createRadialGradient(x, y, rad * 0.1, x, y, rad);
      g.addColorStop(0, col);
      g.addColorStop(0.7, col);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = (cfg.alpha / 100) * (0.18 + 0.25 * Math.sin(a + i));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // ---------- 7. PAPEL EXPLAINER (STOP-MOTION) ----------
  function drawPaper(tc) {
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);
    // Stop-motion a 8 pasos por ciclo (clásico efecto papel arrugado YouTube)
    const stepIdx = Math.floor(tc.u * 12);
    const sc = Math.min(W, H) / 1080;
    ctx.save();
    // Fibras y manchas sutiles
    const nFibers = Math.round(cfg.density * 14);
    for (let i = 0; i < nFibers; i++) {
      const x = hash3(i, stepIdx, 1) * W;
      const y = hash3(i, stepIdx, 2) * H;
      const len = (12 + hash3(i, stepIdx, 3) * 42) * cfg.scale * sc;
      const ang = hash3(i, stepIdx, 4) * Math.PI * 2;
      ctx.strokeStyle = i % 3 === 0 ? cfg.acc : cfg.main;
      ctx.globalAlpha = (cfg.alpha / 100) * 0.24;
      ctx.lineWidth = cfg.stroke * 0.7 * sc;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.stroke();
    }
    // Pliegues suaves
    for (let k = 0; k < 5; k++) {
      const y0 = hash3(k, stepIdx, 9) * H;
      const y1 = hash3(k, stepIdx, 10) * H;
      const g = ctx.createLinearGradient(0, y0, W, y1);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.5, cfg.main);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = (cfg.alpha / 100) * 0.14;
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  }

  // ---------- 8. TUNEL GEOMETRICO ----------
  function drawTunnel(tc) {
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);
    const rings = Math.max(6, Math.round(cfg.density * 1.6));
    const maxR = Math.hypot(W, H) * 0.62;
    const sc = Math.min(W, H) / 1080;
    ctx.save();
    ctx.translate(W / 2, H / 2);
    for (let i = 0; i < rings; i++) {
      const u = ((i / rings) + tc.u) % 1;
      const r = Math.pow(u, 1.8) * maxR * cfg.scale;
      ctx.strokeStyle = mixHex(cfg.acc, cfg.main, u);
      ctx.globalAlpha = (cfg.alpha / 100) * Math.sin(u * Math.PI);
      ctx.lineWidth = (cfg.stroke * (0.4 + u * 2.0)) * sc;
      ctx.save();
      ctx.rotate(u * Math.PI * 0.35 + tc.ang * 0.25);
      ctx.beginPath();
      const sides = 6;
      for (let s = 0; s <= sides; s++) {
        const a = (s / sides) * Math.PI * 2;
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  // ---------- 9. MOSAICO PULSANTE ----------
  function drawHexGrid(tc) {
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);
    const sc = Math.min(W, H) / 1080;
    const size = Math.max(36, Math.round((95 / cfg.scale) * sc));
    ctx.save();
    for (let y = size / 2; y < H + size; y += size) {
      for (let x = size / 2; x < W + size; x += size) {
        const n = fbm3((x / W) * 3.5 + tc.tx, (y / H) * 3.5 + tc.ty, tc.tz);
        const r = size * 0.42 * (0.25 + n * 0.85);
        ctx.fillStyle = mixHex(cfg.main, cfg.acc, n);
        ctx.globalAlpha = (cfg.alpha / 100) * (0.15 + n * 0.75);
        ctx.beginPath();
        ctx.roundRect(x - r, y - r, r * 2, r * 2, r * 0.35);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // ---------- 10. SPEED LINES ----------
  function drawRain(tc) {
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);
    const count = Math.max(12, Math.round(cfg.density * 3.2));
    const sc = Math.min(W, H) / 1080;
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-0.32);
    const spanW = Math.hypot(W, H);
    const spanH = spanW;
    ctx.lineCap = 'round';
    for (let i = 0; i < count; i++) {
      const rx = hash3(i, 7, 1) - 0.5;
      const ry = hash3(i, 7, 2);
      const len = (90 + hash3(i, 7, 3) * 260) * cfg.scale * sc;
      const y = ((ry + tc.u * (1 + (i % 3))) % 1) * spanH - spanH / 2;
      const x = rx * spanW;
      ctx.strokeStyle = i % 3 === 0 ? cfg.acc : cfg.main;
      ctx.globalAlpha = (cfg.alpha / 100) * (0.25 + 0.65 * hash3(i, 7, 4));
      ctx.lineWidth = cfg.stroke * (0.7 + hash3(i, 7, 5) * 1.1) * sc;
      ctx.beginPath();
      ctx.moveTo(x, y - len / 2);
      ctx.lineTo(x, y + len / 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- POST-PROCESADO (GRAIN + VIÑETA) ----------
  function applyPost() {
    if (cfg.grain > 0) {
      ctx.save();
      ctx.globalAlpha = (cfg.grain / 100) * 0.45;
      ctx.globalCompositeOperation = 'overlay';
      const ox = -((Math.random() * 128) | 0);
      const oy = -((Math.random() * 128) | 0);
      const pat = ctx.createPattern(grainCv, 'repeat');
      ctx.translate(ox, oy);
      ctx.fillStyle = pat;
      ctx.fillRect(-ox, -oy, W + 256, H + 256);
      ctx.restore();
    }
    if (cfg.vig > 0) {
      const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.25, W / 2, H / 2, Math.max(W, H) * 0.78);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(1, `rgba(0,0,0,${(cfg.vig / 100) * 0.95})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
  }

  function renderFrame(t) {
    const tc = getTimeCoords(t);
    switch (cfg.type) {
      case 'topo': drawTopo(tc); break;
      case 'marble': drawMarble(tc); break;
      case 'aurora': drawAurora(tc); break;
      case 'waves': drawWaves(tc); break;
      case 'blueprint': drawBlueprint(tc); break;
      case 'bokeh': drawBokeh(tc); break;
      case 'paper': drawPaper(tc); break;
      case 'tunnel': drawTunnel(tc); break;
      case 'hexgrid': drawHexGrid(tc); break;
      case 'rain': drawRain(tc); break;
    }
    applyPost();
  }

  // ---------- LOOP DE PREVIEW ----------
  function tick(now) {
    const dt = Math.min(0.08, (now - lastWall) / 1000);
    lastWall = now;
    if (playing && !exporting) {
      simTime += dt;
      renderFrame(simTime);
    }
    rafId = requestAnimationFrame(tick);
  }

  // ---------- EXPORTACION MP4 (MEDIABUNNY) ----------
  const yieldUI = (() => {
    const mc = new MessageChannel();
    return () => new Promise((r) => { mc.port1.onmessage = () => r(); mc.port2.postMessage(0); });
  })();

  async function exportVideo() {
    if (exporting) return;
    if (!window.VideoEncoder) { alert('Tu navegador no soporta WebCodecs; usa Chrome o Edge actualizado.'); return; }

    exporting = true;
    cancelExp = false;
    $('btnExport').disabled = true;
    $('expProgWrap').hidden = false;
    $('expOut').innerHTML = '';
    $('expProgFill').style.width = '1%';
    $('expProgTxt').textContent = 'Inicializando codificador MP4...';

    try {
      const M = window.Mediabunny;
      const mp4 = await M.canEncodeVideo('avc', { width: W, height: H });
      const output = new M.Output({
        format: mp4 ? new M.Mp4OutputFormat() : new M.WebMOutputFormat(),
        target: new M.BufferTarget()
      });
      const vs = new M.CanvasSource(cv, { codec: mp4 ? 'avc' : 'vp9', bitrate: M.QUALITY_HIGH });
      output.addVideoTrack(vs, { frameRate: fps });
      await output.start();

      const N = Math.round(durSec * fps);
      for (let f = 0; f < N; f++) {
        if (cancelExp) throw new Error('Exportación cancelada.');
        const T = f / fps;
        renderFrame(T);
        await vs.add(T, 1 / fps);
        if (f % 4 === 0) {
          const pct = Math.round((f / N) * 100);
          $('expProgFill').style.width = `${pct}%`;
          $('expProgTxt').textContent = `Renderizando ${pct}% (${f}/${N} cuadros · ${W}×${H})...`;
          await yieldUI();
        }
      }
      vs.close();
      $('expProgTxt').textContent = 'Empaquetando video final...';
      await output.finalize();

      const ext = mp4 ? 'mp4' : 'webm';
      const mime = mp4 ? 'video/mp4' : 'video/webm';
      const fname = `palfondo_${cfg.type}_${W}x${H}_${durSec}s.${ext}`;
      const url = URL.createObjectURL(new Blob([output.target.buffer], { type: mime }));
      $('expOut').innerHTML = `
        <video controls loop playsinline autoplay muted src="${url}"></video>
        <a class="pf-dl-link" download="${fname}" href="${url}">⬇️ Descargar ${fname}</a>
      `;
      $('expProgFill').style.width = '100%';
      $('expProgTxt').textContent = `✅ ¡Listo! ${fname}`;
    } catch (err) {
      $('expProgTxt').textContent = `❌ ${err.message}`;
    } finally {
      exporting = false;
      $('btnExport').disabled = false;
    }
  }

  // ---------- UI Y CONTROLES ----------
  function renderTypes() {
    const g = $('typesGrid'); g.innerHTML = '';
    TYPES.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pf-type-btn' + (cfg.type === t.id ? ' active' : '');
      b.textContent = t.label;
      b.onclick = () => {
        cfg.type = t.id; activePreset = '';
        renderTypes(); renderPresets();
        if (!playing) renderFrame(simTime);
      };
      g.appendChild(b);
    });
  }

  function renderPresets() {
    const bar = $('presetBar'); bar.innerHTML = '';
    PRESETS.forEach((p) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pf-preset-pill' + (activePreset === p.id ? ' active' : '');
      b.innerHTML = `<span class="pf-swatch" style="background:${p.bg}"></span><span class="pf-swatch" style="background:${p.main}"></span>${p.name}`;
      b.onclick = () => {
        activePreset = p.id;
        Object.assign(cfg, {
          type: p.type, bg: p.bg, main: p.main, acc: p.acc,
          speed: p.speed, scale: p.scale, density: p.density,
          stroke: p.stroke, alpha: p.alpha, grain: p.grain, vig: p.vig
        });
        syncUI(); renderTypes(); renderPresets();
        if (!playing) renderFrame(simTime);
      };
      bar.appendChild(b);
    });
  }

  function syncUI() {
    $('colBg').value = cfg.bg;
    $('colMain').value = cfg.main;
    $('colAcc').value = cfg.acc;
    $('rngSpeed').value = cfg.speed; $('valSpeed').textContent = Number(cfg.speed).toFixed(1);
    $('rngScale').value = cfg.scale; $('valScale').textContent = Number(cfg.scale).toFixed(2);
    $('rngDensity').value = cfg.density; $('valDensity').textContent = cfg.density;
    $('rngStroke').value = cfg.stroke; $('valStroke').textContent = Number(cfg.stroke).toFixed(1);
    $('rngAlpha').value = cfg.alpha; $('valAlpha').textContent = cfg.alpha;
    $('rngGrain').value = cfg.grain; $('valGrain').textContent = cfg.grain;
    $('rngVig').value = cfg.vig; $('valVig').textContent = cfg.vig;
    $('chkLoop').checked = cfg.loop;
    $('stageMeta').textContent = `${W}×${H} · ${durSec}s · ${fps}fps`;
  }

  function bindRange(id, key, isFloat = false) {
    $(id).addEventListener('input', (e) => {
      cfg[key] = isFloat ? parseFloat(e.target.value) : parseInt(e.target.value, 10);
      syncUI();
      if (!playing) renderFrame(simTime);
    });
  }
  bindRange('rngSpeed', 'speed', true);
  bindRange('rngScale', 'scale', true);
  bindRange('rngDensity', 'density', false);
  bindRange('rngStroke', 'stroke', true);
  bindRange('rngAlpha', 'alpha', false);
  bindRange('rngGrain', 'grain', false);
  bindRange('rngVig', 'vig', false);

  ['colBg', 'colMain', 'colAcc'].forEach((id, idx) => {
    const k = ['bg', 'main', 'acc'][idx];
    $(id).addEventListener('input', (e) => { cfg[k] = e.target.value; if (!playing) renderFrame(simTime); });
  });
  $('chkLoop').onchange = (e) => { cfg.loop = e.target.checked; };

  $('selRes').onchange = (e) => {
    const [rw, rh] = e.target.value.split('x').map(Number);
    W = rw; H = rh; cv.width = W; cv.height = H;
    syncUI(); renderFrame(simTime);
  };
  $('selDur').onchange = (e) => { durSec = Number(e.target.value) || 10; syncUI(); };
  $('selFps').onchange = (e) => { fps = Number(e.target.value) || 30; syncUI(); };

  $('btnSwapColors').onclick = () => {
    const tmp = cfg.bg; cfg.bg = cfg.main; cfg.main = tmp;
    syncUI(); if (!playing) renderFrame(simTime);
  };
  $('btnRandColors').onclick = () => {
    const p = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    cfg.bg = p[0]; cfg.main = p[1]; cfg.acc = p[2];
    syncUI(); if (!playing) renderFrame(simTime);
  };
  $('btnRandLook').onclick = () => {
    const t = TYPES[Math.floor(Math.random() * TYPES.length)];
    const p = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    cfg.type = t.id; cfg.bg = p[0]; cfg.main = p[1]; cfg.acc = p[2];
    reseed(Math.floor(Math.random() * 999999));
    activePreset = '';
    syncUI(); renderTypes(); renderPresets();
    if (!playing) renderFrame(simTime);
  };
  $('btnNewSeed').onclick = () => {
    reseed(Math.floor(Math.random() * 999999));
    refreshGrain();
    renderFrame(simTime);
  };
  $('btnTogglePlay').onclick = () => {
    playing = !playing;
    $('btnTogglePlay').textContent = playing ? '⏸️ Pausar vista previa' : '▶️ Reanudar vista previa';
  };
  $('btnSnapPng').onclick = () => {
    renderFrame(simTime);
    const a = document.createElement('a');
    a.href = cv.toDataURL('image/png');
    a.download = `palfondo_${cfg.type}_${W}x${H}.png`;
    a.click();
  };
  $('btnExport').onclick = exportVideo;
  $('btnCancel').onclick = () => { cancelExp = true; };

  // Inicio + aviso de altura a Blogger iframe
  renderTypes();
  renderPresets();
  syncUI();
  renderFrame(0);
  rafId = requestAnimationFrame(tick);

  if (window.self !== window.top) {
    const postH = () => {
      try {
        window.parent.postMessage({ type: 'pm-palfondo-height', height: Math.max(860, document.documentElement.scrollHeight + 16) }, '*');
      } catch (_) {}
    };
    postH();
    if (window.ResizeObserver) new ResizeObserver(postH).observe(document.body);
    window.addEventListener('resize', postH);
  }
})();
