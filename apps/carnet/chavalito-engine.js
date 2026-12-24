import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export const JERSEY_DB = [
  { id: 'none', name: 'Liso (color de cuerpo)', cat: 'obra' },
  // Fútbol Chile (10)
  { id: 'colocolo', name: 'Colo-Colo', cat: 'futbol', bg: '#FFFFFF', sec: '#111827', acc: '#D4AF37', pat: 'classic_trim', vNeck: true, tag: 'CC', numCol: '#111827', numStr: '#FFFFFF' },
  { id: 'uchile', name: 'Universidad de Chile', cat: 'futbol', bg: '#1D4ED8', sec: '#DC2626', acc: '#FFFFFF', pat: 'classic_trim', vNeck: false, tag: 'U', numCol: '#FFFFFF', numStr: '#0F172A' },
  { id: 'ucatolica', name: 'Universidad Católica', cat: 'futbol', bg: '#FFFFFF', sec: '#1D4ED8', acc: '#1D4ED8', pat: 'hoop', vNeck: true, tag: 'UC', numCol: '#1D4ED8', numStr: '#FFFFFF' },
  { id: 'wanderers', name: 'Santiago Wanderers', cat: 'futbol', bg: '#15803D', sec: '#FFFFFF', acc: '#FACC15', pat: 'classic_trim', vNeck: false, tag: 'SW', numCol: '#FFFFFF', numStr: '#052E16' },
  { id: 'cobreloa', name: 'Cobreloa', cat: 'futbol', bg: '#F97316', sec: '#FFFFFF', acc: '#111827', pat: 'classic_trim', vNeck: true, tag: 'CL', numCol: '#111827', numStr: '#FFFFFF' },
  { id: 'concepcion', name: 'Deportes Concepción', cat: 'futbol', bg: '#7E22CE', sec: '#FFFFFF', acc: '#C084FC', pat: 'classic_trim', vNeck: false, tag: 'DC', numCol: '#FFFFFF', numStr: '#3B0764' },
  { id: 'everton', name: 'Everton', cat: 'futbol', bg: '#1E3A8A', sec: '#FACC15', acc: '#FACC15', pat: 'hoop', vNeck: true, tag: 'EV', numCol: '#FACC15', numStr: '#0F172A' },
  { id: 'coquimbo', name: 'Coquimbo Unido', cat: 'futbol', bg: '#FACC15', sec: '#111827', acc: '#111827', pat: 'sash', vNeck: true, tag: 'CQ', numCol: '#111827', numStr: '#FFFFFF' },
  { id: 'ohiggins', name: "O'Higgins", cat: 'futbol', bg: '#38BDF8', sec: '#FFFFFF', acc: '#0284C7', pat: 'classic_trim', vNeck: false, tag: 'OH', numCol: '#FFFFFF', numStr: '#0C4A6E' },
  { id: 'unionespanola', name: 'Unión Española', cat: 'futbol', bg: '#B91C1C', sec: '#FACC15', acc: '#FACC15', pat: 'classic_trim', vNeck: true, tag: 'UE', numCol: '#FACC15', numStr: '#450A0A' },
  // NBA (5)
  { id: 'lakers', name: 'Los Angeles Lakers', cat: 'nba', bg: '#FDB927', sec: '#552583', acc: '#FFFFFF', pat: 'nba', tag: 'LAL', numCol: '#552583', numStr: '#FFFFFF' },
  { id: 'warriors', name: 'Golden State Warriors', cat: 'nba', bg: '#1D428A', sec: '#FFC72C', acc: '#FFFFFF', pat: 'nba_ring', tag: 'GSW', numCol: '#FFC72C', numStr: '#0F172A' },
  { id: 'bulls', name: 'Chicago Bulls', cat: 'nba', bg: '#CE1141', sec: '#111827', acc: '#FFFFFF', pat: 'nba', tag: 'CHI', numCol: '#111827', numStr: '#FFFFFF' },
  { id: 'celtics', name: 'Boston Celtics', cat: 'nba', bg: '#007A33', sec: '#FFFFFF', acc: '#BA9653', pat: 'nba', tag: 'BOS', numCol: '#FFFFFF', numStr: '#052E16' },
  { id: 'spurs', name: 'San Antonio Spurs', cat: 'nba', bg: '#111827', sec: '#C4CED4', acc: '#FFFFFF', pat: 'nba_band', tag: 'SAS', numCol: '#FFFFFF', numStr: '#475569' },
  // Esports LATAM (6)
  { id: 'leviatan', name: 'Leviatán', cat: 'esports_latam', bg: '#0A192F', sec: '#38BDF8', acc: '#FFFFFF', pat: 'esports_v', tag: 'LEV', numCol: '#38BDF8', numStr: '#0A192F' },
  { id: 'kru', name: 'KRÜ Esports', cat: 'esports_latam', bg: '#0F1115', sec: '#EC4899', acc: '#F472B6', pat: 'esports_diag', tag: 'KRÜ', numCol: '#EC4899', numStr: '#FFFFFF' },
  { id: 'allknights', name: 'All Knights', cat: 'esports_latam', bg: '#111827', sec: '#EAB308', acc: '#FFFFFF', pat: 'esports_v', tag: 'AK', numCol: '#FACC15', numStr: '#111827' },
  { id: 'klg', name: 'Kaos Latin Gamers', cat: 'esports_latam', bg: '#991B1B', sec: '#111827', acc: '#FFFFFF', pat: 'esports_v', tag: 'KLG', numCol: '#FFFFFF', numStr: '#111827' },
  { id: 'rebirth', name: 'Rebirth Esports', cat: 'esports_latam', bg: '#111827', sec: '#EF4444', acc: '#3B82F6', pat: 'esports_diag', tag: 'RBT', numCol: '#FFFFFF', numStr: '#111827' },
  { id: 'optix', name: 'Movistar Optix', cat: 'esports_latam', bg: '#0B1D3A', sec: '#06B6D4', acc: '#84CC16', pat: 'esports_diag', tag: 'OPX', numCol: '#FFFFFF', numStr: '#0B1D3A' },
  // Esports Mundo (14)
  { id: 't1', name: 'T1', cat: 'esports_world', bg: '#111111', sec: '#E4002B', acc: '#D4AF37', pat: 'esports_v', tag: 'T1', numCol: '#FFFFFF', numStr: '#E4002B' },
  { id: 'furia', name: 'FURIA', cat: 'esports_world', bg: '#0E0E10', sec: '#FFFFFF', acc: '#6B7280', pat: 'esports_slash', tag: 'FUR', numCol: '#FFFFFF', numStr: '#0E0E10' },
  { id: 'spirit', name: 'Team Spirit', cat: 'esports_world', bg: '#111827', sec: '#F8FAFC', acc: '#22C55E', pat: 'esports_v', tag: 'TS', numCol: '#FFFFFF', numStr: '#111827' },
  { id: 'geng', name: 'Gen.G', cat: 'esports_world', bg: '#111111', sec: '#AA8A00', acc: '#FDE047', pat: 'esports_slash', tag: 'GEN', numCol: '#FDE047', numStr: '#111111' },
  { id: 'falcons', name: 'Team Falcons', cat: 'esports_world', bg: '#064E3B', sec: '#D4AF37', acc: '#FFFFFF', pat: 'esports_v', tag: 'FLC', numCol: '#FDE047', numStr: '#064E3B' },
  { id: 'navi', name: 'Natus Vincere (NAVI)', cat: 'esports_world', bg: '#FFF200', sec: '#111111', acc: '#111111', pat: 'sash', vNeck: true, tag: 'NAVI', numCol: '#111111', numStr: '#FFF200' },
  { id: 'vitality', name: 'Team Vitality', cat: 'esports_world', bg: '#111111', sec: '#FACC15', acc: '#FFFFFF', pat: 'esports_diag', tag: 'VIT', numCol: '#FACC15', numStr: '#111111' },
  { id: 'g2', name: 'G2 Esports', cat: 'esports_world', bg: '#111111', sec: '#DC2626', acc: '#FFFFFF', pat: 'esports_slash', tag: 'G2', numCol: '#FFFFFF', numStr: '#DC2626' },
  { id: 'fnatic', name: 'Fnatic', cat: 'esports_world', bg: '#141414', sec: '#FF5900', acc: '#FFFFFF', pat: 'esports_v', tag: 'FNC', numCol: '#FF5900', numStr: '#141414' },
  { id: 'sentinels', name: 'Sentinels', cat: 'esports_world', bg: '#CE0037', sec: '#111111', acc: '#FFFFFF', pat: 'esports_v', tag: 'SEN', numCol: '#FFFFFF', numStr: '#111111' },
  { id: 'loud', name: 'LOUD', cat: 'esports_world', bg: '#0B0F0C', sec: '#00FF3B', acc: '#FFFFFF', pat: 'esports_diag', tag: 'LOUD', numCol: '#00FF3B', numStr: '#0B0F0C' },
  { id: 'liquid', name: 'Team Liquid', cat: 'esports_world', bg: '#0C2340', sec: '#FFFFFF', acc: '#38BDF8', pat: 'esports_v', tag: 'TL', numCol: '#FFFFFF', numStr: '#0C2340' },
  { id: 'cloud9', name: 'Cloud9', cat: 'esports_world', bg: '#FFFFFF', sec: '#00AEEF', acc: '#0369A1', pat: 'esports_diag', tag: 'C9', numCol: '#00AEEF', numStr: '#0C4A6E' },
  { id: 'faze', name: 'FaZe Clan', cat: 'esports_world', bg: '#E43D30', sec: '#111111', acc: '#FACC15', pat: 'esports_slash', tag: 'FAZE', numCol: '#FFFFFF', numStr: '#111111' },
  // Obra Pa'l Maestro (2)
  { id: 'vest', name: 'Chaleco Reflectante Obra', cat: 'obra', pat: 'vest', numCol: '#1F2536', numStr: '#FFFFFF' },
  { id: 'overalls', name: 'Overol de Maestro', cat: 'obra', pat: 'overalls', numCol: '#FFFFFF', numStr: '#1E3A8A' },
];

export const JERSEY_MAP = Object.fromEntries(JERSEY_DB.map((x) => [x.id, x]));

export const STUDIO_BACKGROUNDS = [
  { id: 'cream', name: 'Papel Crema', hex: '#FFF8EE' },
  { id: 'blueprint', name: 'Plano Azul', hex: '#1C2754' },
  { id: 'yellow', name: 'Amarillo Obra', hex: '#FFD000' },
  { id: 'sky', name: 'Celeste Taller', hex: '#E0F7FF' },
  { id: 'mint', name: 'Menta Mesón', hex: '#DCFCE7' },
  { id: 'red', name: 'Rojo Pa´l Maestro', hex: '#C92325' },
  { id: 'dark', name: 'Pizarra Oscura', hex: '#111827' },
  { id: 'chroma', name: 'Chroma Verde', hex: '#00FF00' },
];

export const MOOD_OPTIONS = [
  { id: 'normal', label: 'Normal' },
  { id: 'happy', label: 'Entusiasmado' },
  { id: 'cool', label: 'Bacán' },
  { id: 'silly', label: 'Pícaro' },
  { id: 'starry', label: 'Estrellado' },
  { id: 'skeptic', label: '¿En serio?' },
  { id: 'shock', label: 'Impactado' },
  { id: 'angry', label: 'Gruñón' },
  { id: 'nervous', label: 'Nervioso' },
  { id: 'sleepy', label: 'Con sueño' },
];

export const POSE_OPTIONS = [
  { id: 'idle', label: 'Natural' },
  { id: 'wave', label: 'Saludar' },
  { id: 'thumbsup', label: 'Pulgar arriba' },
  { id: 'point', label: 'Apuntar' },
  { id: 'cheer', label: 'Celebrar' },
  { id: 'think', label: 'Pensar' },
  { id: 'hop', label: 'Saltitos' },
];

export const DANCE_OPTIONS = [
  { id: 'dance_floss', label: 'Floss (Hilo Dental)' },
  { id: 'dance_groove', label: 'Default Dance' },
  { id: 'dance_hype', label: 'Hype (Saltitos Pro)' },
  { id: 'dance_robot', label: 'Robot' },
  { id: 'dance_victory', label: 'Victoria (L)' },
];

export const EYE_STYLE_OPTIONS = [
  { id: 'auto', label: 'Automático (según mueca)' },
  { id: 'oval', label: 'Óvalos rayados (boceto)' },
  { id: 'domes', label: 'Arcos rellenos (tierno)' },
  { id: 'squint', label: 'Apretados > <' },
  { id: 'deadpan', label: 'Rectos aburridos' },
  { id: 'wide', label: 'Gigantes impactado' },
  { id: 'quirky', label: 'Guiño loco (asimétrico)' },
  { id: 'chill', label: 'Relajados semi-cerrados' },
  { id: 'angry_wedges', label: 'Enojados en V' },
];

export const HAIR_OPTIONS = [
  { id: 'none', label: 'Sin pelo' },
  { id: 'tuft', label: 'Jopo' },
  { id: 'messy', label: 'Despeinado' },
  { id: 'bob', label: 'Melena corta' },
  { id: 'long', label: 'Pelo largo liso' },
  { id: 'ponytail', label: 'Cola de caballo' },
  { id: 'pigtails', label: 'Dos colitas' },
  { id: 'curly', label: 'Rulos / Afro' },
  { id: 'bun', label: 'Moño alto' },
];

export const HAT_OPTIONS = [
  { id: 'none', label: 'Sin gorro' },
  { id: 'santa', label: 'Gorro Viejito Pascuero' },
  { id: 'cap', label: 'Gorra clásica' },
  { id: 'cap_back', label: 'Gorra hacia atrás' },
  { id: 'helmet', label: 'Casco de obra' },
  { id: 'beanie', label: 'Gorro lana' },
  { id: 'bucket', label: 'Sombrero pescador' },
];

export const HAT_PRESETS = {
  santa: { base: '#C92325', sec: '#FFFFFF', acc: '#FFFFFF' },
  cap: { base: '#C92325', sec: '#1F2536', acc: '#FFD000' },
  cap_back: { base: '#1C2754', sec: '#C92325', acc: '#FFD000' },
  helmet: { base: '#FFD000', sec: '#EAB308', acc: '#C92325' },
  beanie: { base: '#2563EB', sec: '#1E3A8A', acc: '#FFFFFF' },
  bucket: { base: '#16A34A', sec: '#1F2536', acc: '#FFD000' },
};

export const GLASSES_OPTIONS = [
  { id: 'square', label: 'Cuadrados' },
  { id: 'round', label: 'Redondos' },
  { id: 'rect', label: 'Rectangulares' },
  { id: 'shades', label: 'Lentes de sol' },
  { id: 'goggles', label: 'Antiparras obra' },
  { id: 'none', label: 'Sin lentes' },
];

export const BEARD_OPTIONS = [
  { id: 'none', label: 'Sin barba' },
  { id: 'mustache', label: 'Bigote' },
  { id: 'goatee', label: 'Candado' },
  { id: 'beard', label: 'Barba corta' },
];

export const EXTRA_OPTIONS = [
  { id: 'none', label: 'Ninguno' },
  { id: 'headphones', label: 'Audífonos Pro' },
  { id: 'headphones_mic', label: 'Audífonos + Mic' },
  { id: 'pencil', label: 'Lápiz en oreja' },
];

export const STICKER_OPTIONS = [
  { id: 'hammer', label: 'Martillo Obra' },
  { id: 'mate', label: 'Mate Chileno' },
  { id: 'chile', label: 'Bandera Chile' },
  { id: 'star', label: 'Estrella' },
  { id: 'bolt', label: 'Rayo' },
  { id: 'fire', label: 'Fuego' },
  { id: 'gamepad', label: 'Control Gamer' },
  { id: 'ball', label: 'Pelota Fútbol' },
  { id: 'heart', label: 'Corazón' },
  { id: 'smile', label: 'Carita Feliz' },
];

export const DEFAULT_AVATAR_CONFIG = {
  v: 2,
  mood: 'normal',
  pose: 'idle',
  glassesStyle: 'square',
  glassesCol: '#111827',
  hairStyle: 'none',
  hairColor: '#2B211E',
  hatStyle: 'none',
  hatColor: '#C92325',
  hatSecColor: '#1F2536',
  hatAccColor: '#FFD000',
  beardStyle: 'none',
  extraStyle: 'none',
  hpBandColor: '#1F2536',
  hpPadColor: '#C92325',
  blush: false,
  skin: '#FFFFFF',
  body: '#FFFFFF',
  ink: '#111827',
  outlineWidth: 0.036,
  wiggleScale: 2.6,
  wiggleFps: 7,
  mateEnabled: true,
  mateAuto: true,
  mateHand: 'left',
  mateColor: '#8F5729',
  mateEvery: 11,
  jersey: 'none',
  jerseyNum: '10',
  jerseyName: 'MAESTRO',
  stickers: [],
  bgHex: '#FFF8EE',
  // Proporciones y ojos irregulares dibujados
  charHeight: 1.0,
  headScale: 1.0,
  bodyScale: 1.0,
  handScale: 1.0,
  eyeStyle: 'auto',
  eyeScale: 1.15,
  headYawDeg: 0,
  headTiltDeg: 0,
};

export function makeDemoSigStrokes() {
  const s1 = [];
  const s2 = [];
  for (let i = 0; i <= 28; i++) {
    const u = i / 28;
    s1.push({ x: 0.14 + u * 0.28 + Math.sin(u * Math.PI * 3) * 0.045, y: 0.65 - Math.sin(u * Math.PI * 2) * 0.28 - u * 0.10 });
  }
  for (let i = 0; i <= 24; i++) {
    const u = i / 24;
    s2.push({ x: 0.44 + u * 0.40, y: 0.54 + Math.sin(u * Math.PI * 4) * 0.16 - Math.sin(u * Math.PI) * 0.12 });
  }
  return [s1, s2];
}

export function normalizeSignatureStrokes(strokes, srcW = 1, srcH = 1) {
  if (!Array.isArray(strokes)) return [];
  return strokes
    .filter((st) => Array.isArray(st) && st.length >= 2)
    .map((st) =>
      st.map((pt) => {
        const nx = srcW > 1 ? pt.x / srcW : pt.x;
        const ny = srcH > 1 ? pt.y / srcH : pt.y;
        return {
          x: Math.round(Math.max(0, Math.min(1, nx)) * 1000) / 1000,
          y: Math.round(Math.max(0, Math.min(1, ny)) * 1000) / 1000,
        };
      })
    );
}

export function computeSigCode(strokes) {
  const clean = Array.isArray(strokes) ? strokes.filter((s) => Array.isArray(s) && s.length >= 2) : [];
  if (!clean.length) return '#PM-0000';
  let h = 2166136261;
  clean.forEach((st) => {
    st.forEach((p) => {
      h ^= Math.round(p.x * 900) & 0xff;
      h = Math.imul(h, 16777619);
      h ^= Math.round(p.y * 900) & 0xff;
      h = Math.imul(h, 16777619);
    });
  });
  return '#PM-' + (h >>> 0).toString(36).toUpperCase().slice(0, 4).padStart(4, '0');
}

export function drawSignatureOnCtx(ctx, strokes, x, y, w, h, color = '#1F2536', lineWidth = 4) {
  const clean = Array.isArray(strokes) ? strokes.filter((s) => Array.isArray(s) && s.length >= 2) : [];
  if (!clean.length) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  clean.forEach((st) => {
    ctx.beginPath();
    st.forEach((pt, idx) => {
      const px = x + pt.x * w;
      const py = y + pt.y * h;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
  });
  ctx.restore();
}

const STENCIL = {
  HEAD: 1,
  BODY: 2,
  HAND_L: 3,
  HAND_R: 4,
  MATE_PORONGO: 5,
  MATE_VIROLA: 6,
  MATE_YERBA: 7,
  MATE_BOMBILLA: 8,
  ACC: 9,
  HAIR: 10,
  HAT: 11,
  HP_BAND: 12,
  HP_PADS: 13,
  PENCIL: 14,
  MIC: 15,
  MARKER: 16,
  HAIR_FRONT: 17,
  HAT_SEC: 18,
  HAT_ACC: 19,
  HAT_TRIM: 20,
  HP_METAL: 21,
  HP_RINGS: 22,
  HP_COJIN: 23,
};

const WIGGLE_GLSL = `
  uniform float uWiggleStep;
  uniform float uWiggleAmp;
  vec3 applyWiggle(vec3 p) {
    if (uWiggleAmp <= 0.00001) return p;
    float s = uWiggleStep * 1.73;
    vec3 off = vec3(
      sin(p.y * 12.0 + p.z * 8.5 + s),
      cos(p.x * 11.0 + p.z * 7.5 - s * 1.3),
      sin(p.x * 9.0 - p.y * 11.5 + s * 0.9)
    );
    return p + off * uWiggleAmp;
  }
`;

function applyStencilWrite(mat, stencilRef) {
  if (stencilRef > 0) {
    mat.stencilWrite = true;
    mat.stencilRef = stencilRef;
    mat.stencilFunc = THREE.AlwaysStencilFunc;
    mat.stencilFail = THREE.KeepStencilOp;
    mat.stencilZFail = THREE.KeepStencilOp;
    mat.stencilZPass = THREE.ReplaceStencilOp;
  }
}

function buildSmoothOutlineGeo(srcGeo) {
  const geo = srcGeo.clone();
  const pos = geo.attributes.position;
  if (!geo.attributes.normal) geo.computeVertexNormals();
  const normAttr = geo.attributes.normal;
  const accum = new Map();
  for (let i = 0; i < pos.count; i++) {
    const key = `${Math.round(pos.getX(i) * 1000)},${Math.round(pos.getY(i) * 1000)},${Math.round(pos.getZ(i) * 1000)}`;
    let a = accum.get(key);
    if (!a) {
      a = [0, 0, 0];
      accum.set(key, a);
    }
    a[0] += normAttr.getX(i);
    a[1] += normAttr.getY(i);
    a[2] += normAttr.getZ(i);
  }
  const outNrm = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const key = `${Math.round(pos.getX(i) * 1000)},${Math.round(pos.getY(i) * 1000)},${Math.round(pos.getZ(i) * 1000)}`;
    const a = accum.get(key);
    const len = Math.hypot(a[0], a[1], a[2]) || 1;
    outNrm[i * 3] = a[0] / len;
    outNrm[i * 3 + 1] = a[1] / len;
    outNrm[i * 3 + 2] = a[2] / len;
  }
  geo.setAttribute('normal', new THREE.BufferAttribute(outNrm, 3));
  return geo;
}

function mirrorGeometryX(srcGeo) {
  const geo = srcGeo.clone();
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setX(i, -pos.getX(i));
  pos.needsUpdate = true;
  if (geo.index) {
    const idx = geo.index.array;
    for (let i = 0; i < idx.length; i += 3) {
      const tmp = idx[i + 1];
      idx[i + 1] = idx[i + 2];
      idx[i + 2] = tmp;
    }
    geo.index.needsUpdate = true;
  } else {
    for (let i = 0; i < pos.count; i += 3) {
      const x1 = pos.getX(i + 1);
      const y1 = pos.getY(i + 1);
      const z1 = pos.getZ(i + 1);
      pos.setXYZ(i + 1, pos.getX(i + 2), pos.getY(i + 2), pos.getZ(i + 2));
      pos.setXYZ(i + 2, x1, y1, z1);
    }
    pos.needsUpdate = true;
  }
  geo.computeVertexNormals();
  return geo;
}

function makeOrganicSquircle(rx, ry, rz, power = 3.2, quirk = 0.035, segs = 36) {
  const geo = new THREE.SphereGeometry(1, segs, Math.round(segs * 0.75));
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  const sgnPow = (val, p) => Math.sign(val) * Math.pow(Math.abs(val), p);

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const exp = 2.0 / power;
    let x = sgnPow(v.x, exp) * rx;
    let y = sgnPow(v.y, exp) * ry;
    let z = sgnPow(v.z, exp) * rz;

    x *= 1.0 - y * 0.08;
    const wob =
      Math.sin(v.x * 3.1 + 0.4) * Math.cos(v.y * 2.7 - 0.3) * quirk +
      Math.sin(v.z * 2.5 + v.y * 1.9) * (quirk * 0.6);
    x += wob * rx;
    y += Math.cos(v.x * 2.4 + 0.8) * (quirk * 0.5) * ry;
    z += Math.sin(v.y * 2.9 - 0.5) * (quirk * 0.4) * rz;
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function makeOrganicLensLoop(w, h, tiltZ = 0, tubeR = 0.025) {
  const pts = [];
  const hw = w / 2;
  const hh = h / 2;
  const corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
  for (let s = 0; s < 4; s++) {
    const a = corners[s];
    const b = corners[(s + 1) % 4];
    for (let k = 0; k < 6; k++) {
      const u = k / 6;
      let x = a[0] + (b[0] - a[0]) * u;
      let y = a[1] + (b[1] - a[1]) * u;
      const bulge = Math.sin(u * Math.PI) * 0.02;
      if (s === 0) y -= bulge;
      if (s === 1) x += bulge;
      if (s === 2) y += bulge;
      if (s === 3) x -= bulge;
      pts.push(new THREE.Vector3(x, y, 0));
    }
  }
  const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.4);
  const geo = new THREE.TubeGeometry(curve, 64, tubeR, 12, true);
  geo.rotateZ(tiltZ);
  return geo;
}

function makeRoundLensLoop(r, tubeR = 0.024) {
  const pts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const wob = 1 + Math.sin(a * 3 + 0.4) * 0.025;
    pts.push(new THREE.Vector3(Math.cos(a) * r * wob, Math.sin(a) * r * wob, 0));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.4);
  return new THREE.TubeGeometry(curve, 56, tubeR, 12, true);
}

function makeRectBodyGeo(rx = 0.34, h = 0.86, rz = 0.22, cornerR = 0.105) {
  const halfW = rx - cornerR;
  const halfD = rz - cornerR;
  const rawPts = [];
  const addArc = (cx, cz, a0, a1, steps) => {
    for (let i = 0; i <= steps; i++) {
      const a = a0 + (a1 - a0) * (i / steps);
      rawPts.push([cx + Math.cos(a) * cornerR, cz + Math.sin(a) * cornerR]);
    }
  };
  rawPts.push([-rx, 0]);
  addArc(-halfW, halfD, Math.PI, Math.PI * 0.5, 10);
  addArc(halfW, halfD, Math.PI * 0.5, 0, 10);
  addArc(halfW, -halfD, 0, -Math.PI * 0.5, 10);
  addArc(-halfW, -halfD, -Math.PI * 0.5, -Math.PI, 10);
  rawPts.push([-rx, 0]);

  const cumLen = [0];
  for (let i = 1; i < rawPts.length; i++) {
    cumLen.push(cumLen[i - 1] + Math.hypot(rawPts[i][0] - rawPts[i - 1][0], rawPts[i][1] - rawPts[i - 1][1]));
  }
  const totalLen = cumLen[cumLen.length - 1];

  const radialSegs = 64;
  const ring = [];
  for (let i = 0; i <= radialSegs; i++) {
    const target = (i / radialSegs) * totalLen;
    let idx = 1;
    while (idx < cumLen.length - 1 && cumLen[idx] < target) idx++;
    const segLen = Math.max(1e-6, cumLen[idx] - cumLen[idx - 1]);
    const frac = (target - cumLen[idx - 1]) / segLen;
    ring.push([
      rawPts[idx - 1][0] + (rawPts[idx][0] - rawPts[idx - 1][0]) * frac,
      rawPts[idx - 1][1] + (rawPts[idx][1] - rawPts[idx - 1][1]) * frac,
    ]);
  }

  const heightSegs = 24;
  const positions = [];
  const uvs = [];
  const indices = [];
  const rows = [];

  rows.push({ y: 0.015, scale: 0.001, v: 0.0 });
  rows.push({ y: 0.018, scale: 0.65, v: 0.0 });
  rows.push({ y: 0.032, scale: 0.93, v: 0.02 });
  for (let j = 0; j <= heightSegs; j++) {
    const frac = j / heightSegs;
    let sc = 1.0;
    if (frac < 0.06) sc = 0.96 + 0.04 * (frac / 0.06);
    else if (frac > 0.94) sc = 0.96 + 0.04 * ((1 - frac) / 0.06);
    rows.push({ y: 0.045 + frac * (h - 0.075), scale: sc, v: frac });
  }
  rows.push({ y: 0.015 + h - 0.012, scale: 0.92, v: 0.98 });
  rows.push({ y: 0.015 + h, scale: 0.65, v: 1.0 });
  rows.push({ y: 0.015 + h + 0.004, scale: 0.001, v: 1.0 });

  const stride = radialSegs + 1;
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    for (let i = 0; i <= radialSegs; i++) {
      positions.push(ring[i][0] * row.scale, row.y, ring[i][1] * row.scale);
      uvs.push(i / radialSegs, row.v);
    }
  }
  for (let r = 0; r < rows.length - 1; r++) {
    for (let i = 0; i < radialSegs; i++) {
      const a = r * stride + i;
      const b = a + 1;
      const c = (r + 1) * stride + i;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function drawStickerIcon(ctx, kind, size) {
  const r = size * 0.5;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const drawBadge = (bg) => {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = Math.max(4, size * 0.08);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.98, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (bg) {
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.80, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  if (kind === 'hammer') {
    drawBadge('#FFD000');
    ctx.rotate(-0.55);
    ctx.fillStyle = '#8F5729';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = size * 0.06;
    ctx.fillRect(-r * 0.12, -r * 0.05, r * 0.24, r * 0.68);
    ctx.strokeRect(-r * 0.12, -r * 0.05, r * 0.24, r * 0.68);
    ctx.fillStyle = '#475569';
    ctx.fillRect(-r * 0.45, -r * 0.44, r * 0.90, r * 0.34);
    ctx.strokeRect(-r * 0.45, -r * 0.44, r * 0.90, r * 0.34);
  } else if (kind === 'mate') {
    drawBadge('#FFF8EE');
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = size * 0.06;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.15);
    ctx.lineTo(r * 0.28, -r * 0.65);
    ctx.stroke();
    ctx.fillStyle = '#8F5729';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.18, r * 0.42, r * 0.38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D1D5DB';
    ctx.fillRect(-r * 0.32, -r * 0.20, r * 0.64, r * 0.16);
    ctx.strokeRect(-r * 0.32, -r * 0.20, r * 0.64, r * 0.16);
  } else if (kind === 'chile') {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = size * 0.07;
    ctx.fillRect(-r * 0.92, -r * 0.62, r * 1.84, r * 1.24);
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(-r * 0.82, 0, r * 1.64, r * 0.54);
    ctx.fillStyle = '#1D4ED8';
    ctx.fillRect(-r * 0.82, -r * 0.54, r * 0.66, r * 0.54);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r * 0.20 : r * 0.085;
      const px = -r * 0.49 + Math.cos(a) * rad;
      const py = -r * 0.27 + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeRect(-r * 0.92, -r * 0.62, r * 1.84, r * 1.24);
  } else if (kind === 'star') {
    ctx.fillStyle = '#FFD000';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = size * 0.08;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r * 0.92 : r * 0.42;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'bolt') {
    drawBadge('#1F2536');
    ctx.fillStyle = '#FFD000';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = size * 0.05;
    ctx.beginPath();
    ctx.moveTo(r * 0.12, -r * 0.68);
    ctx.lineTo(-r * 0.42, r * 0.05);
    ctx.lineTo(-r * 0.02, r * 0.05);
    ctx.lineTo(-r * 0.18, r * 0.68);
    ctx.lineTo(r * 0.44, -r * 0.08);
    ctx.lineTo(r * 0.04, -r * 0.08);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'fire') {
    drawBadge('#1F2536');
    ctx.fillStyle = '#F97316';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = size * 0.05;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.68);
    ctx.quadraticCurveTo(r * 0.62, -r * 0.08, r * 0.38, r * 0.48);
    ctx.quadraticCurveTo(0, r * 0.72, -r * 0.38, r * 0.48);
    ctx.quadraticCurveTo(-r * 0.62, -r * 0.08, 0, -r * 0.68);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(0, r * 0.22, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'gamepad') {
    drawBadge('#38BDF8');
    ctx.fillStyle = '#1F2536';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = size * 0.05;
    ctx.beginPath();
    ctx.roundRect(-r * 0.62, -r * 0.32, r * 1.24, r * 0.64, r * 0.28);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFD000';
    ctx.fillRect(-r * 0.42, -r * 0.06, r * 0.28, r * 0.12);
    ctx.fillRect(-r * 0.34, -r * 0.14, r * 0.12, r * 0.28);
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(r * 0.36, -r * 0.06, r * 0.09, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#22C55E';
    ctx.beginPath();
    ctx.arc(r * 0.20, r * 0.10, r * 0.09, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'ball') {
    drawBadge('#FFFFFF');
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const px = Math.cos(a) * r * 0.34;
      const py = Math.sin(a) * r * 0.34;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = size * 0.05;
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 0.32, Math.sin(a) * r * 0.32);
      ctx.lineTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78);
      ctx.stroke();
    }
  } else if (kind === 'heart') {
    ctx.fillStyle = '#EF4444';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = size * 0.08;
    ctx.beginPath();
    ctx.moveTo(0, r * 0.72);
    ctx.bezierCurveTo(-r * 1.05, r * 0.05, -r * 0.85, -r * 0.82, 0, -r * 0.26);
    ctx.bezierCurveTo(r * 0.85, -r * 0.82, r * 1.05, r * 0.05, 0, r * 0.72);
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'smile') {
    drawBadge('#FFD000');
    ctx.fillStyle = '#111827';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = size * 0.07;
    ctx.beginPath();
    ctx.arc(-r * 0.26, -r * 0.14, r * 0.10, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(r * 0.26, -r * 0.14, r * 0.10, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, r * 0.04, r * 0.38, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

export class ChavalitoEngine {
  constructor(container, opts = {}) {
    this.container = container;
    this.assetsBase = (opts.assetsBase || './assets/').replace(/\/?$/, '/');
    this.interactive = opts.interactive !== false;
    this.followMouse = opts.autoFollowMouse !== false;
    this.spontaneous = opts.spontaneous !== false;
    this.disposed = false;

    const merged = {
      ...DEFAULT_AVATAR_CONFIG,
      ...(opts.initialConfig && typeof opts.initialConfig === 'object' ? opts.initialConfig : {}),
    };
    merged.stickers = Array.isArray(merged.stickers) ? merged.stickers.map((s) => ({ ...s })) : [];
    this.state = {
      ...merged,
      handLMode: 'auto',
      handRMode: 'auto',
      mouseX: 0,
      mouseY: 0,
    };

    const w = Math.max(200, container.clientWidth || 420);
    const h = Math.max(200, container.clientHeight || 420);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(this.state.bgHex || '#FFF8EE');

    this.camera = new THREE.PerspectiveCamera(32, w / h, 0.1, 50);
    this.camera.position.set(0.24, 1.28, 5.15);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      stencil: true,
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.setSize(w, h);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;
    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.enablePan = false;
    this.controls.minDistance = 3.2;
    this.controls.maxDistance = 7.2;
    this.controls.target.set(0, 1.12, 0);
    this.controls.enabled = this.interactive;

    this._initUniforms();
    this._buildCharacter();
    this._loadBaseAssets();
    this._bindEvents();

    this.clock = new THREE.Clock();
    this.lastWigStep = -1;
    this.nextGestureAt = 3.2;
    this.activeGesture = null;
    this.nextMateSipAt = 5.5;
    this.mateSipStart = -999;
    this.MATE_SIP_DUR = 3.5;
    this.signAnim = null;
    this.showingBack = false;
    this.customHairBaseScale = 1;
    this.customHairBaseY = 0.24;
    this.customHairScalePct = 100;
    this.customHairOffsetY = 0;

    this.cur = {
      hx: 0, hy: 0, hz: 0,
      lx: -0.58, ly: 0.44, lz: 0.14, lrx: 0, lry: 0, lrz: 0.08,
      rx: 0.58, ry: 0.44, rz: 0.14, rrx: 0, rry: 0, rrz: -0.08,
      by: 0, brz: 0, bsx: 1, bsy: 1, bsz: 1,
    };

    this._syncAllVisuals();
    this._animate = this._animate.bind(this);
    this._rafId = requestAnimationFrame(this._animate);
  }

  _initUniforms() {
    this.sharedSkinColor = { value: new THREE.Color(this.state.skin) };
    this.sharedBodyColor = { value: new THREE.Color(this.state.body) };
    this.sharedHairColor = { value: new THREE.Color(this.state.hairColor) };
    this.sharedHatColor = { value: new THREE.Color(this.state.hatColor) };
    this.sharedHatSecColor = { value: new THREE.Color(this.state.hatSecColor) };
    this.sharedHatAccColor = { value: new THREE.Color(this.state.hatAccColor || '#FFD000') };
    this.sharedHpBandColor = { value: new THREE.Color(this.state.hpBandColor) };
    this.sharedHpPadColor = { value: new THREE.Color(this.state.hpPadColor) };
    this.sharedLightDir = { value: new THREE.Vector3(0.45, 0.78, 0.85).normalize() };
    this.sharedWiggleStep = { value: 0.0 };
    this.sharedWiggleAmp = { value: (this.state.wiggleScale || 0) * 0.0022 };
    this.outlineUniforms = {
      uColor: { value: new THREE.Color(this.state.ink) },
      uThickness: { value: this.state.outlineWidth },
    };
  }

  _createCartoonMat(hexOrUniform, stencilRef = 0) {
    const colorUniform =
      hexOrUniform && hexOrUniform.isColor
        ? { value: hexOrUniform }
        : hexOrUniform && hexOrUniform.value
          ? hexOrUniform
          : { value: new THREE.Color(hexOrUniform) };

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: colorUniform,
        uLightDir: this.sharedLightDir,
        uWiggleStep: this.sharedWiggleStep,
        uWiggleAmp: this.sharedWiggleAmp,
      },
      vertexShader: `
        ${WIGGLE_GLSL}
        varying vec3 vNormalW;
        void main() {
          vNormalW = normalize(mat3(modelMatrix) * normal);
          vec3 p = applyWiggle(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform vec3 uLightDir;
        varying vec3 vNormalW;
        void main() {
          float ndl = dot(normalize(vNormalW), uLightDir);
          float shade = ndl > -0.22 ? 1.0 : 0.91;
          gl_FragColor = vec4(uColor * shade, 1.0);
        }
      `,
    });
    applyStencilWrite(mat, stencilRef);
    return mat;
  }

  _createTexturedCartoonMat(mapTex, stencilRef = 0) {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: mapTex },
        uLightDir: this.sharedLightDir,
        uWiggleStep: this.sharedWiggleStep,
        uWiggleAmp: this.sharedWiggleAmp,
      },
      vertexShader: `
        ${WIGGLE_GLSL}
        varying vec3 vNormalW;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vNormalW = normalize(mat3(modelMatrix) * normal);
          vec3 p = applyWiggle(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform vec3 uLightDir;
        varying vec3 vNormalW;
        varying vec2 vUv;
        void main() {
          vec3 col = texture2D(uMap, vUv).rgb;
          float ndl = dot(normalize(vNormalW), uLightDir);
          float shade = ndl > -0.22 ? 1.0 : 0.92;
          gl_FragColor = vec4(col * shade, 1.0);
        }
      `,
    });
    applyStencilWrite(mat, stencilRef);
    return mat;
  }

  _createHairCartoonMat(colorUniform, stencilRef) {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: colorUniform,
        uLightDir: this.sharedLightDir,
        uWiggleStep: this.sharedWiggleStep,
        uWiggleAmp: this.sharedWiggleAmp,
      },
      vertexShader: `
        ${WIGGLE_GLSL}
        varying vec3 vNormalW;
        void main() {
          vNormalW = normalize(mat3(modelMatrix) * normal);
          vec3 p = applyWiggle(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform vec3 uLightDir;
        varying vec3 vNormalW;
        void main() {
          vec3 n = normalize(vNormalW);
          float ndl = dot(n, uLightDir);
          vec3 col = uColor;
          if (ndl < -0.15) {
            col = uColor * 0.72;
          } else if (ndl > 0.72 && n.y > 0.25) {
            col = min(vec3(1.0), uColor * 1.28 + vec3(0.11, 0.10, 0.09));
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    applyStencilWrite(mat, stencilRef);
    return mat;
  }

  _addSmoothOutline(mesh, mult = 1.0, useAveragedNormals = false, stencilRef = 0) {
    mesh.renderOrder = 10;
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {
        uColor: this.outlineUniforms.uColor,
        uThickness: { value: this.state.outlineWidth * mult },
        uWiggleStep: this.sharedWiggleStep,
        uWiggleAmp: this.sharedWiggleAmp,
      },
      vertexShader: `
        ${WIGGLE_GLSL}
        uniform float uThickness;
        void main() {
          vec3 p = applyWiggle(position) + normalize(normal) * uThickness;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        void main() { gl_FragColor = vec4(uColor, 1.0); }
      `,
    });
    if (stencilRef > 0) {
      m.stencilWrite = true;
      m.stencilWriteMask = 0x00;
      m.stencilRef = stencilRef;
      m.stencilFunc = THREE.NotEqualStencilFunc;
      m.stencilFuncMask = 0xff;
    }
    const outGeo = useAveragedNormals ? buildSmoothOutlineGeo(mesh.geometry) : mesh.geometry;
    const out = new THREE.Mesh(outGeo, m);
    out.renderOrder = 20;
    out.userData.outMult = mult;
    mesh.add(out);
    return out;
  }

  _buildCharacter() {
    this.headSkinMat = this._createCartoonMat(this.sharedSkinColor, STENCIL.HEAD);
    this.handLSkinMat = this._createCartoonMat(this.sharedSkinColor, STENCIL.HAND_L);
    this.handRSkinMat = this._createCartoonMat(this.sharedSkinColor, STENCIL.HAND_R);
    this.hairMat = this._createHairCartoonMat(this.sharedHairColor, STENCIL.HAIR);
    this.hairFrontMat = this._createHairCartoonMat(this.sharedHairColor, STENCIL.HAIR_FRONT);
    this.hatMat = this._createCartoonMat(this.sharedHatColor, STENCIL.HAT);
    this.hatSecMat = this._createCartoonMat(this.sharedHatSecColor, STENCIL.HAT_SEC);
    this.hatAccMat = this._createCartoonMat(this.sharedHatAccColor, STENCIL.HAT_ACC);
    this.hatTrimMat = this._createCartoonMat('#E2E8F0', STENCIL.HAT_TRIM);
    this.hpBandMat = this._createCartoonMat(this.sharedHpBandColor, STENCIL.HP_BAND);
    this.hpPadMat = this._createCartoonMat(this.sharedHpPadColor, STENCIL.HP_PADS);
    this.hpMetalMat = this._createCartoonMat('#D1D5DB', STENCIL.HP_METAL);
    this.hpRingsMat = this._createCartoonMat(this.sharedHpPadColor, STENCIL.HP_RINGS);
    this.hpCojinMat = this._createCartoonMat(this.sharedHpPadColor, STENCIL.HP_COJIN);
    this.glassesMat = new THREE.MeshBasicMaterial({ color: this.state.glassesCol });

    this.root = new THREE.Group();
    this.scene.add(this.root);
    this.bodyPivot = new THREE.Group();
    this.root.add(this.bodyPivot);

    // Body texture canvas
    this.bodyCv = document.createElement('canvas');
    this.bodyCv.width = 1024;
    this.bodyCv.height = 512;
    this.bctx = this.bodyCv.getContext('2d');
    this.bodyTex = new THREE.CanvasTexture(this.bodyCv);
    this.bodyTex.colorSpace = THREE.SRGBColorSpace;
    this.bodyTexturedMat = this._createTexturedCartoonMat(this.bodyTex, STENCIL.BODY);

    this.bodyMesh = new THREE.Mesh(makeRectBodyGeo(0.34, 0.86, 0.22), this.bodyTexturedMat);
    this._addSmoothOutline(this.bodyMesh, 0.96, true, STENCIL.BODY);
    this.bodyPivot.add(this.bodyMesh);

    // Head
    this.headPivot = new THREE.Group();
    this.headPivot.position.set(0, 0.84, 0);
    this.bodyPivot.add(this.headPivot);

    const headCenterOffset = 0.56;
    const headMesh = new THREE.Mesh(makeOrganicSquircle(0.82, 0.64, 0.56, 3.3, 0.038, 42), this.headSkinMat);
    headMesh.position.set(0, headCenterOffset, 0);
    this._addSmoothOutline(headMesh, 1.0, false, STENCIL.HEAD);
    this.headPivot.add(headMesh);

    this.headAccessoryAnchor = new THREE.Group();
    this.headAccessoryAnchor.position.set(0, headCenterOffset, 0);
    this.headPivot.add(this.headAccessoryAnchor);

    // Face canvas
    this.faceCv = document.createElement('canvas');
    this.faceCv.width = 512;
    this.faceCv.height = 400;
    this.fctx = this.faceCv.getContext('2d');
    this.faceTex = new THREE.CanvasTexture(this.faceCv);
    this.faceTex.colorSpace = THREE.SRGBColorSpace;
    const facePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.36, 1.06),
      new THREE.MeshBasicMaterial({ map: this.faceTex, transparent: true, depthWrite: false })
    );
    facePlane.position.set(0, headCenterOffset - 0.02, 0.576);
    facePlane.renderOrder = 30;
    this.headPivot.add(facePlane);

    // Plano dedicado de CEJAS estilo cartoon (flotan encima del flequillo con halo claro para diferenciarse del pelo oscuro!)
    this.browCv = document.createElement('canvas');
    this.browCv.width = 512;
    this.browCv.height = 400;
    this.brctx = this.browCv.getContext('2d');
    this.browTex = new THREE.CanvasTexture(this.browCv);
    this.browTex.colorSpace = THREE.SRGBColorSpace;
    this.browPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.36, 1.06),
      new THREE.MeshBasicMaterial({ map: this.browTex, transparent: true, depthTest: false, depthWrite: false })
    );
    this.browPlane.position.set(0, headCenterOffset - 0.02, 0.61);
    this.browPlane.renderOrder = 60;
    this.headPivot.add(this.browPlane);

    this.mouthAnchor = new THREE.Object3D();
    this.mouthAnchor.position.set(0, headCenterOffset - 0.237, 0.588);
    this.headPivot.add(this.mouthAnchor);

    // 5 Glasses variants
    this.glassesGroup = new THREE.Group();
    this.glassesGroup.position.set(0, headCenterOffset + 0.08, 0.598);
    this.headPivot.add(this.glassesGroup);
    this.glassesVariants = {};

    const makeBridge = (x1, x2, y0, archY, tubeR = 0.021) => {
      const c = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(x1, y0, 0),
        new THREE.Vector3((x1 + x2) * 0.5, archY, 0.012),
        new THREE.Vector3(x2, y0 + 0.004, 0)
      );
      const m = new THREE.Mesh(new THREE.TubeGeometry(c, 16, tubeR, 8, false), this.glassesMat);
      m.renderOrder = 25;
      return m;
    };

    // square
    {
      const g = new THREE.Group();
      const lL = new THREE.Mesh(makeOrganicLensLoop(0.54, 0.45, 0.025, 0.025), this.glassesMat);
      lL.position.set(-0.35, -0.005, 0);
      lL.renderOrder = 25;
      const lR = new THREE.Mesh(makeOrganicLensLoop(0.58, 0.49, -0.02, 0.025), this.glassesMat);
      lR.position.set(0.35, 0.015, 0.006);
      lR.renderOrder = 25;
      g.add(lL, lR, makeBridge(-0.072, 0.055, 0.05, 0.125));
      this.glassesVariants.square = g;
      this.glassesGroup.add(g);
    }
    // round
    {
      const g = new THREE.Group();
      const lL = new THREE.Mesh(makeRoundLensLoop(0.255, 0.024), this.glassesMat);
      lL.position.set(-0.34, 0, 0);
      lL.renderOrder = 25;
      const lR = new THREE.Mesh(makeRoundLensLoop(0.265, 0.024), this.glassesMat);
      lR.position.set(0.34, 0.008, 0.004);
      lR.renderOrder = 25;
      g.add(lL, lR, makeBridge(-0.088, 0.078, 0.03, 0.10));
      this.glassesVariants.round = g;
      this.glassesGroup.add(g);
    }
    // rect
    {
      const g = new THREE.Group();
      const lL = new THREE.Mesh(makeOrganicLensLoop(0.52, 0.27, 0.015, 0.021), this.glassesMat);
      lL.position.set(-0.35, 0, 0);
      lL.renderOrder = 25;
      const lR = new THREE.Mesh(makeOrganicLensLoop(0.52, 0.27, -0.015, 0.021), this.glassesMat);
      lR.position.set(0.35, 0, 0.004);
      lR.renderOrder = 25;
      g.add(lL, lR, makeBridge(-0.085, 0.085, 0.02, 0.075, 0.019));
      this.glassesVariants.rect = g;
      this.glassesGroup.add(g);
    }
    // shades
    {
      const g = new THREE.Group();
      const tintMat = new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.90 });
      const glareMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.78 });
      const addSide = (sx, w, h, tilt) => {
        const frame = new THREE.Mesh(makeOrganicLensLoop(w, h, tilt, 0.029), this.glassesMat);
        frame.position.set(sx, 0, 0.008);
        frame.renderOrder = 27;
        const pane = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.02, h - 0.02), tintMat);
        pane.position.set(sx, 0, -0.002);
        pane.rotation.z = tilt;
        pane.renderOrder = 26;
        const glint1 = new THREE.Mesh(new THREE.PlaneGeometry(0.055, h * 0.65), glareMat);
        glint1.position.set(sx - 0.08, 0.01, 0.005);
        glint1.rotation.z = -0.42;
        glint1.renderOrder = 27;
        const glint2 = new THREE.Mesh(new THREE.PlaneGeometry(0.024, h * 0.55), glareMat);
        glint2.position.set(sx + 0.01, -0.01, 0.005);
        glint2.rotation.z = -0.42;
        glint2.renderOrder = 27;
        g.add(frame, pane, glint1, glint2);
      };
      addSide(-0.35, 0.55, 0.38, 0.03);
      addSide(0.35, 0.55, 0.38, -0.03);
      const topBar = makeBridge(-0.56, 0.56, 0.18, 0.21, 0.025);
      topBar.renderOrder = 28;
      g.add(topBar);
      this.glassesVariants.shades = g;
      this.glassesGroup.add(g);
    }
    // goggles
    {
      const g = new THREE.Group();
      const visorFrame = new THREE.Mesh(makeOrganicLensLoop(1.24, 0.46, 0, 0.032), this.glassesMat);
      visorFrame.position.set(0, 0.01, 0.016);
      visorFrame.renderOrder = 27;
      const visorGlass = new THREE.Mesh(
        new THREE.PlaneGeometry(1.18, 0.41),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22, depthWrite: false })
      );
      visorGlass.position.set(0, 0.01, 0.006);
      visorGlass.renderOrder = 26;
      const glare = new THREE.Mesh(
        new THREE.PlaneGeometry(0.09, 0.32),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.52, depthWrite: false })
      );
      glare.position.set(-0.36, 0.01, 0.012);
      glare.rotation.z = -0.35;
      glare.renderOrder = 27;
      g.add(visorFrame, visorGlass, glare);
      this.glassesVariants.goggles = g;
      this.glassesGroup.add(g);
    }

    // Hands
    const makeFallbackHand = (sign) => {
      const mat = sign < 0 ? this.handLSkinMat : this.handRSkinMat;
      const ref = sign < 0 ? STENCIL.HAND_L : STENCIL.HAND_R;
      const g = new THREE.Group();
      const palm = new THREE.Mesh(makeOrganicSquircle(0.138, 0.132, 0.092, 2.7, 0.03, 22), mat);
      this._addSmoothOutline(palm, 0.85, false, ref);
      const thumb = new THREE.Mesh(makeOrganicSquircle(0.056, 0.072, 0.06, 2.4, 0.02, 16), mat);
      thumb.position.set(sign * -0.078, 0.105, 0.02);
      thumb.rotation.z = sign * 0.25;
      this._addSmoothOutline(thumb, 0.8, false, ref);
      g.add(palm, thumb);
      return g;
    };

    this.handLPivot = new THREE.Group();
    this.handLPivot.position.set(-0.56, 0.44, 0.14);
    this.handLFallback = makeFallbackHand(-1);
    this.handLPivot.add(this.handLFallback);
    this.bodyPivot.add(this.handLPivot);

    this.handRPivot = new THREE.Group();
    this.handRPivot.position.set(0.56, 0.44, 0.14);
    this.handRFallback = makeFallbackHand(1);
    this.handRPivot.add(this.handRFallback);
    this.bodyPivot.add(this.handRPivot);

    this.handMeshesL = {};
    this.handMeshesR = {};

    // Mate
    this.mateHolderL = new THREE.Group();
    this.mateHolderL.position.set(0.012, -0.108, 0.112);
    this.handLPivot.add(this.mateHolderL);

    this.mateHolderR = new THREE.Group();
    this.mateHolderR.position.set(-0.012, -0.108, 0.112);
    this.handRPivot.add(this.mateHolderR);

    this.mateGroup = new THREE.Group();
    this.bombillaTip = new THREE.Object3D();
    this.bombillaTip.position.set(0.030, 0.405, 0.125);
    this.mateGroup.add(this.bombillaTip);

    this.matePorongoMat = null;
    this.steamPuffs = [];
    const steamGeo = new THREE.SphereGeometry(0.022, 10, 8);
    for (let i = 0; i < 3; i++) {
      const sm = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false });
      const puff = new THREE.Mesh(steamGeo, sm);
      puff.renderOrder = 35;
      puff.userData.phase = i * 0.33;
      this.mateGroup.add(puff);
      this.steamPuffs.push(puff);
    }

    // 3D Marker + Floating signature board
    // Orientado en mano derecha para que la punta roja apunte hacia adentro (-Z), abajo (-Y) e izquierda (-X) sobre el tablero!
    this.markerHolderR = new THREE.Group();
    this.markerHolderR.position.set(-0.02, -0.02, 0.08);
    this.markerHolderR.rotation.set(0.42, -2.52, 0.0);
    this.markerHolderR.visible = false;
    this.handRPivot.add(this.markerHolderR);

    this.markerTip = new THREE.Object3D();
    this.markerTip.position.set(0, 0, 0.31);
    this.markerHolderR.add(this.markerTip);

    this.sig3DCv = document.createElement('canvas');
    this.sig3DCv.width = 512;
    this.sig3DCv.height = 192;
    this.sig3DCtx = this.sig3DCv.getContext('2d');
    this.sig3DTex = new THREE.CanvasTexture(this.sig3DCv);
    this.sig3DTex.colorSpace = THREE.SRGBColorSpace;
    this.sigBoard3D = new THREE.Mesh(
      new THREE.PlaneGeometry(1.36, 0.50),
      new THREE.MeshBasicMaterial({ map: this.sig3DTex, transparent: true, depthWrite: true })
    );
    this.sigBoard3D.position.set(0, 0.46, 0.64);
    this.sigBoard3D.rotation.x = -0.18;
    this.sigBoard3D.renderOrder = 8;
    this.sigBoard3D.visible = false;
    this.scene.add(this.sigBoard3D);

    // Ground shadow
    this.shadowMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 32),
      new THREE.MeshBasicMaterial({ color: 0x1f2536, transparent: true, opacity: 0.11 })
    );
    this.shadowMesh.rotation.x = -Math.PI / 2;
    this.shadowMesh.position.y = 0.004;
    this.scene.add(this.shadowMesh);

    // Lazy asset groups
    this.hairGroups = {};
    this.hatGroups = {};
    this.extraGroups = {};
    this.headphonesMicBoom = null;
  }

  _loadBaseAssets() {
    this.gltfLoader = new GLTFLoader();

    // Marker
    this.gltfLoader.load(`${this.assetsBase}acc_marker.glb`, (gltf) => {
      if (this.disposed) return;
      gltf.scene.traverse((child) => {
        if (child.isMesh) {
          const n = (child.name || child.material?.name || '').toLowerCase();
          let col = '#FFD000';
          if (n.includes('tapa') || n.includes('cono')) col = '#1F2536';
          else if (n.includes('punta')) col = '#C92325';
          const mat = this._createCartoonMat(col, STENCIL.MARKER);
          const geo = child.geometry.clone();
          geo.computeVertexNormals();
          const mesh = new THREE.Mesh(geo, mat);
          mesh.position.copy(child.position);
          mesh.rotation.copy(child.rotation);
          mesh.scale.copy(child.scale);
          this._addSmoothOutline(mesh, 0.50, true, STENCIL.MARKER);
          this.markerHolderR.add(mesh);
        }
      });
    });

    // 5 Hand poses
    ['relaxed', 'grip', 'point', 'open', 'thumbsup'].forEach((poseKey) => {
      this.gltfLoader.load(`${this.assetsBase}hand_${poseKey}.glb`, (gltf) => {
        if (this.disposed) return;
        const gR = new THREE.Group();
        const gL = new THREE.Group();
        gltf.scene.traverse((child) => {
          if (child.isMesh) {
            const geoR = child.geometry.clone();
            geoR.computeVertexNormals();
            const mR = new THREE.Mesh(geoR, this.handRSkinMat);
            this._addSmoothOutline(mR, 0.80, true, STENCIL.HAND_R);
            gR.add(mR);

            const geoL = mirrorGeometryX(geoR);
            const mL = new THREE.Mesh(geoL, this.handLSkinMat);
            this._addSmoothOutline(mL, 0.80, true, STENCIL.HAND_L);
            gL.add(mL);
          }
        });
        gR.visible = false;
        gL.visible = false;
        this.handRPivot.add(gR);
        this.handLPivot.add(gL);
        this.handMeshesR[poseKey] = gR;
        this.handMeshesL[poseKey] = gL;
        if (poseKey === 'relaxed') {
          this._setHandVisual('R', 'relaxed');
          this._setHandVisual('L', 'relaxed');
        }
      });
    });

    // Mate
    this.gltfLoader.load(`${this.assetsBase}mate_palmaestro.glb`, (gltf) => {
      if (this.disposed) return;
      gltf.scene.traverse((child) => {
        if (child.isMesh) {
          const n = (child.name || child.material?.name || '').toLowerCase();
          let col = this.state.mateColor;
          let outMult = 0.68;
          let stRef = STENCIL.MATE_PORONGO;
          if (n.includes('virola')) { col = '#D8DDE6'; outMult = 0.50; stRef = STENCIL.MATE_VIROLA; }
          else if (n.includes('yerba')) { col = '#558B2F'; outMult = 0.42; stRef = STENCIL.MATE_YERBA; }
          else if (n.includes('bombilla')) { col = '#E5E9F0'; outMult = 0.38; stRef = STENCIL.MATE_BOMBILLA; }
          const mat = this._createCartoonMat(col, stRef);
          if (stRef === STENCIL.MATE_PORONGO) this.matePorongoMat = mat;
          const geo = child.geometry.clone();
          geo.computeVertexNormals();
          const mesh = new THREE.Mesh(geo, mat);
          mesh.position.copy(child.position);
          mesh.rotation.copy(child.rotation);
          mesh.scale.copy(child.scale);
          this._addSmoothOutline(mesh, outMult, true, stRef);
          this.mateGroup.add(mesh);
        }
      });
    });
  }

  _setHandVisual(side, poseName) {
    const map = side === 'L' ? this.handMeshesL : this.handMeshesR;
    const fb = side === 'L' ? this.handLFallback : this.handRFallback;
    const targetKey = map[poseKeyOr(poseName)] ? poseName : (map.relaxed ? 'relaxed' : null);
    if (targetKey) {
      fb.visible = false;
      Object.keys(map).forEach((k) => { map[k].visible = k === targetKey; });
    }
    function poseKeyOr(p) { return p || 'relaxed'; }
  }

  _loadSingleMeshPart(url, mat, stRef, outMult, parentMap, key, onDone) {
    if (parentMap[key]) {
      onDone?.(parentMap[key]);
      return;
    }
    const holder = new THREE.Group();
    holder.visible = false;
    this.headAccessoryAnchor.add(holder);
    parentMap[key] = holder;
    this.gltfLoader.load(url, (gltf) => {
      if (this.disposed) return;
      gltf.scene.traverse((child) => {
        if (child.isMesh) {
          const n = (child.name || child.material?.name || '').toLowerCase();
          let useMat = mat;
          let useRef = stRef;
          let useOut = outMult;

          if (stRef === STENCIL.HAIR) {
            if (n.includes('frente') || n.includes('front')) {
              useMat = this.hairFrontMat;
              useRef = STENCIL.HAIR_FRONT;
              useOut = outMult * 0.78;
            }
          } else if (stRef === STENCIL.HAT) {
            if (n.includes('visera') || n.includes('borde') || n.includes('boton') || n.includes('broche') || n.includes('doblez') || n.includes('cinta')) {
              useMat = this.hatSecMat;
              useRef = STENCIL.HAT_SEC;
              useOut = outMult * 0.72;
            } else if (n.includes('parche') || n.includes('placa') || n.includes('etiqueta') || n.includes('pompon')) {
              useMat = this.hatAccMat;
              useRef = STENCIL.HAT_ACC;
              useOut = outMult * 0.62;
            } else if (n.includes('banda')) {
              useMat = this.hatTrimMat;
              useRef = STENCIL.HAT_TRIM;
              useOut = outMult * 0.55;
            } else if (n.includes('cresta') || n.includes('ala')) {
              useMat = this.hatMat;
              useRef = STENCIL.HAT_SEC;
              useOut = outMult * 0.75;
            }
          }

          const geo = child.geometry.clone();
          geo.computeVertexNormals();
          const mesh = new THREE.Mesh(geo, useMat);
          mesh.position.copy(child.position);
          mesh.rotation.copy(child.rotation);
          mesh.scale.copy(child.scale);
          this._addSmoothOutline(mesh, useOut, true, useRef);
          holder.add(mesh);
        }
      });
      onDone?.(holder);
    });
  }

  _syncGlasses() {
    this.glassesGroup.visible = this.state.glassesStyle !== 'none';
    Object.keys(this.glassesVariants).forEach((k) => {
      this.glassesVariants[k].visible = k === this.state.glassesStyle;
    });
    this.glassesMat.color.set(this.state.glassesCol || '#111827');
  }

  _syncMateMount() {
    this.mateGroup.visible = !!this.state.mateEnabled;
    if (this.mateGroup.parent) this.mateGroup.parent.remove(this.mateGroup);
    if (this.state.mateHand === 'right') {
      this.mateHolderR.add(this.mateGroup);
      this.mateGroup.rotation.set(0.05, -2.40, 0.05);
    } else {
      this.mateHolderL.add(this.mateGroup);
      this.mateGroup.rotation.set(0.05, 2.40, -0.05);
    }
    if (this.matePorongoMat) {
      this.matePorongoMat.uniforms.uColor.value.set(this.state.mateColor || '#8F5729');
    }
  }

  _syncHair() {
    const rawK = this.state.hairStyle || 'none';
    const k = rawK === 'curtains' ? 'none' : rawK;
    const hasHat = ['santa', 'helmet', 'beanie', 'bucket', 'cap', 'cap_back'].includes(this.state.hatStyle);
    const effective = hasHat && (k === 'tuft' || k === 'bun') ? 'none' : k;

    Object.keys(this.hairGroups).forEach((name) => {
      this.hairGroups[name].visible = false;
    });
    if (effective === 'none') return;
    if (this.hairGroups[effective]) {
      const grp = this.hairGroups[effective];
      grp.visible = true;
      if (effective === 'custom') {
        this._applyCustomHairTransform();
      } else if (hasHat) {
        grp.scale.set(0.96, 0.74, 0.94);
        grp.position.set(0, -0.06, 0);
      } else {
        grp.scale.set(1, 1, 1);
        grp.position.set(0, 0, 0);
      }
    } else if (effective !== 'custom') {
      this._loadSingleMeshPart(`${this.assetsBase}hair_${effective}.glb`, this.hairMat, STENCIL.HAIR, 0.90, this.hairGroups, effective, () => {
        this._syncHair();
      });
    }
  }

  _syncHat() {
    const k = this.state.hatStyle || 'none';
    Object.keys(this.hatGroups).forEach((name) => {
      this.hatGroups[name].visible = false;
    });
    this._syncHair();
    if (k === 'none') return;

    const fileKey = k === 'cap_back' ? 'cap' : k;
    const applyHat = (grp) => {
      grp.visible = true;
      grp.rotation.y = k === 'cap_back' ? Math.PI : 0;
      grp.position.set(0, 0, 0);
    };
    if (this.hatGroups[fileKey]) {
      applyHat(this.hatGroups[fileKey]);
    } else {
      this._loadSingleMeshPart(`${this.assetsBase}hat_${fileKey}.glb`, this.hatMat, STENCIL.HAT, 0.90, this.hatGroups, fileKey, () => {
        this._syncHat();
      });
    }
  }

  _syncExtra() {
    const k = this.state.extraStyle || 'none';
    Object.keys(this.extraGroups).forEach((name) => {
      this.extraGroups[name].visible = false;
    });
    if (k === 'none') return;

    if (k === 'headphones' || k === 'headphones_mic') {
      if (this.extraGroups.headphones) {
        this.extraGroups.headphones.visible = true;
        if (this.headphonesMicBoom) this.headphonesMicBoom.visible = k === 'headphones_mic';
      } else {
        const holder = new THREE.Group();
        holder.visible = false;
        this.headAccessoryAnchor.add(holder);
        this.extraGroups.headphones = holder;

        const micGroup = new THREE.Group();
        const boomCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.88, -0.05, 0.08),
          new THREE.Vector3(-0.74, -0.22, 0.42),
          new THREE.Vector3(-0.34, -0.26, 0.68),
        ]);
        const boomMesh = new THREE.Mesh(new THREE.TubeGeometry(boomCurve, 18, 0.024, 10, false), this.hpBandMat);
        this._addSmoothOutline(boomMesh, 0.45, false, STENCIL.MIC);
        const micTip = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 10), this.hpPadMat);
        micTip.scale.set(1.25, 0.9, 0.9);
        micTip.position.set(-0.32, -0.26, 0.69);
        this._addSmoothOutline(micTip, 0.50, false, STENCIL.MIC);
        micGroup.add(boomMesh, micTip);
        micGroup.visible = k === 'headphones_mic';
        this.headphonesMicBoom = micGroup;
        holder.add(micGroup);

        this.gltfLoader.load(`${this.assetsBase}acc_headphones.glb`, (gltf) => {
          if (this.disposed) return;
          gltf.scene.traverse((child) => {
            if (child.isMesh) {
              const n = (child.name || child.material?.name || '').toLowerCase();
              let mat = this.hpBandMat;
              let stRef = STENCIL.HP_BAND;
              let outM = 0.78;
              if (n.includes('pad')) { mat = this.hpPadMat; stRef = STENCIL.HP_PADS; outM = 0.62; }
              else if (n.includes('anillo') || n.includes('ring')) { mat = this.hpRingsMat; stRef = STENCIL.HP_RINGS; outM = 0.48; }
              else if (n.includes('cojin')) { mat = this.hpCojinMat; stRef = STENCIL.HP_COJIN; outM = 0.55; }
              else if (n.includes('brazo') || n.includes('metal')) { mat = this.hpMetalMat; stRef = STENCIL.HP_METAL; outM = 0.48; }
              const geo = child.geometry.clone();
              geo.computeVertexNormals();
              const mesh = new THREE.Mesh(geo, mat);
              mesh.position.copy(child.position);
              mesh.rotation.copy(child.rotation);
              mesh.scale.copy(child.scale);
              this._addSmoothOutline(mesh, outM, true, stRef);
              holder.add(mesh);
            }
          });
          this._syncExtra();
        });
      }
    } else if (k === 'pencil') {
      if (this.extraGroups.pencil) {
        this.extraGroups.pencil.visible = true;
      } else {
        const holder = new THREE.Group();
        holder.visible = false;
        this.headAccessoryAnchor.add(holder);
        this.extraGroups.pencil = holder;
        this.gltfLoader.load(`${this.assetsBase}acc_pencil.glb`, (gltf) => {
          if (this.disposed) return;
          gltf.scene.traverse((child) => {
            if (child.isMesh) {
              const n = (child.name || child.material?.name || '').toLowerCase();
              let col = '#FFD000';
              if (n.includes('goma')) col = '#F472B6';
              else if (n.includes('punta')) col = '#E6B98A';
              const mat = this._createCartoonMat(col, STENCIL.PENCIL);
              const geo = child.geometry.clone();
              geo.computeVertexNormals();
              const mesh = new THREE.Mesh(geo, mat);
              mesh.position.copy(child.position);
              mesh.rotation.copy(child.rotation);
              mesh.scale.copy(child.scale);
              this._addSmoothOutline(mesh, 0.55, true, STENCIL.PENCIL);
              holder.add(mesh);
            }
          });
          this._syncExtra();
        });
      }
    }
  }

  renderBodyTexture() {
    const bctx = this.bctx;
    const W = this.bodyCv.width;
    const H = this.bodyCv.height;
    const cfg = JERSEY_MAP[this.state.jersey] || JERSEY_MAP.none;

    bctx.clearRect(0, 0, W, H);
    bctx.fillStyle = this.state.body || '#FFFFFF';
    bctx.fillRect(0, 0, W, H);

    const frontX = W * 0.25;
    const backX = W * 0.75;
    const numColor = cfg.numCol || '#111827';
    const numStroke = cfg.numStr || '#FFFFFF';
    let showFrontNum = false;

    const drawCollar = (col, vNeck = false, trimCol = null) => {
      bctx.lineCap = 'round';
      bctx.lineJoin = 'round';
      if (trimCol) {
        bctx.strokeStyle = trimCol;
        bctx.lineWidth = 30;
        bctx.beginPath();
        if (vNeck) { bctx.moveTo(frontX - 74, 30); bctx.lineTo(frontX, 114); bctx.lineTo(frontX + 74, 30); }
        else bctx.arc(frontX, 30, 68, 0.10 * Math.PI, 0.90 * Math.PI);
        bctx.stroke();
      }
      bctx.strokeStyle = col;
      bctx.lineWidth = 18;
      bctx.beginPath();
      if (vNeck) { bctx.moveTo(frontX - 74, 30); bctx.lineTo(frontX, 114); bctx.lineTo(frontX + 74, 30); }
      else bctx.arc(frontX, 30, 68, 0.10 * Math.PI, 0.90 * Math.PI);
      bctx.stroke();
    };

    const drawTagBadge = (text, bgCol, txtCol, x = frontX + 76, y = 160) => {
      if (!text) return;
      bctx.save();
      bctx.translate(x, y);
      bctx.scale(0.88, 1.0);
      bctx.fillStyle = bgCol;
      bctx.strokeStyle = '#111827';
      bctx.lineWidth = 5;
      bctx.beginPath();
      bctx.roundRect(-34, -22, 68, 44, 12);
      bctx.fill();
      bctx.stroke();
      bctx.fillStyle = txtCol;
      bctx.font = text.length >= 4 ? '900 18px "Arial Black", sans-serif' : '900 22px "Arial Black", sans-serif';
      bctx.textAlign = 'center';
      bctx.textBaseline = 'middle';
      bctx.fillText(text, 0, 1);
      bctx.restore();
    };

    if (cfg.id !== 'none') {
      if (cfg.pat === 'vest') {
        bctx.fillStyle = '#BEF264'; bctx.fillRect(0, 0, W, H);
        bctx.fillStyle = '#E2E8F0';
        bctx.fillRect(0, 265, W, 44);
        bctx.fillRect(0, 355, W, 44);
        bctx.fillRect(frontX - 115, 0, 38, 280);
        bctx.fillRect(frontX + 77, 0, 38, 280);
        bctx.fillRect(backX - 115, 0, 38, 280);
        bctx.fillRect(backX + 77, 0, 38, 280);
        bctx.fillStyle = '#1F2536'; bctx.fillRect(frontX - 6, 40, 12, H - 40);
      } else if (cfg.pat === 'overalls') {
        bctx.fillStyle = '#FFFFFF'; bctx.fillRect(0, 0, W, H);
        bctx.fillStyle = '#2563EB';
        bctx.fillRect(0, 220, W, H - 220);
        bctx.fillRect(frontX - 135, 110, 270, 130);
        bctx.fillRect(frontX - 118, 0, 44, 130);
        bctx.fillRect(frontX + 74, 0, 44, 130);
        bctx.fillRect(backX - 118, 0, 44, 240);
        bctx.fillRect(backX + 74, 0, 44, 240);
        bctx.fillStyle = '#FFD000';
        bctx.beginPath(); bctx.arc(frontX - 96, 132, 14, 0, Math.PI * 2); bctx.fill();
        bctx.beginPath(); bctx.arc(frontX + 96, 132, 14, 0, Math.PI * 2); bctx.fill();
        bctx.strokeStyle = '#1E3A8A'; bctx.lineWidth = 8;
        bctx.strokeRect(frontX - 68, 152, 136, 78);
      } else {
        bctx.fillStyle = cfg.bg;
        bctx.fillRect(0, 0, W, H);
        if (cfg.pat === 'classic_trim') {
          bctx.fillStyle = cfg.sec; bctx.fillRect(0, H - 34, W, 34);
          bctx.fillStyle = cfg.acc; bctx.fillRect(0, H - 44, W, 10);
          bctx.fillStyle = cfg.sec;
          bctx.fillRect(0, 0, 26, H); bctx.fillRect(W - 26, 0, 26, H); bctx.fillRect(W * 0.5 - 24, 0, 48, H);
          drawCollar(cfg.sec, cfg.vNeck, cfg.acc);
          drawTagBadge(cfg.tag, cfg.sec, cfg.bg === '#FFFFFF' ? '#FFFFFF' : (cfg.sec === '#FFFFFF' ? '#111827' : '#FFFFFF'));
        } else if (cfg.pat === 'hoop') {
          bctx.fillStyle = cfg.sec; bctx.fillRect(0, 178, W, 114);
          bctx.fillRect(0, H - 28, W, 28);
          drawCollar(cfg.sec, cfg.vNeck);
          drawTagBadge(cfg.tag, cfg.bg, cfg.sec, frontX, 235);
        } else if (cfg.pat === 'sash') {
          bctx.fillStyle = cfg.sec;
          bctx.beginPath();
          bctx.moveTo(frontX - 165, 0); bctx.lineTo(frontX - 65, 0);
          bctx.lineTo(frontX + 165, H); bctx.lineTo(frontX + 65, H);
          bctx.closePath(); bctx.fill();
          bctx.fillRect(0, H - 28, W, 28);
          drawCollar(cfg.sec, true);
          drawTagBadge(cfg.tag, cfg.sec, cfg.bg);
        } else if (cfg.pat === 'nba' || cfg.pat === 'nba_ring' || cfg.pat === 'nba_band') {
          showFrontNum = true;
          bctx.fillStyle = cfg.sec;
          bctx.fillRect(0, 0, 32, H); bctx.fillRect(W - 32, 0, 32, H); bctx.fillRect(W * 0.5 - 30, 0, 60, H);
          bctx.fillRect(0, H - 30, W, 30);
          bctx.fillStyle = cfg.acc; bctx.fillRect(0, H - 38, W, 8);
          drawCollar(cfg.sec, false, cfg.acc);
          if (cfg.pat === 'nba_ring') {
            bctx.strokeStyle = cfg.sec; bctx.lineWidth = 14;
            bctx.beginPath(); bctx.ellipse(frontX, 260, 108, 108, 0, 0, Math.PI * 2); bctx.stroke();
          } else if (cfg.pat === 'nba_band') {
            bctx.fillStyle = cfg.sec; bctx.fillRect(0, 185, W, 130);
            bctx.fillStyle = cfg.acc; bctx.fillRect(0, 177, W, 8); bctx.fillRect(0, 315, W, 8);
          }
          bctx.save();
          bctx.translate(frontX, 152); bctx.scale(0.88, 1.0);
          bctx.font = '900 42px "Arial Black", sans-serif';
          bctx.textAlign = 'center'; bctx.textBaseline = 'middle';
          bctx.lineWidth = 8; bctx.strokeStyle = numStroke; bctx.fillStyle = numColor;
          bctx.strokeText(cfg.tag, 0, 0); bctx.fillText(cfg.tag, 0, 0);
          bctx.restore();
        } else if (cfg.pat === 'esports_v') {
          bctx.fillStyle = cfg.sec;
          bctx.beginPath();
          bctx.moveTo(frontX - 180, 145); bctx.lineTo(frontX, 265); bctx.lineTo(frontX + 180, 145);
          bctx.lineTo(frontX + 180, 200); bctx.lineTo(frontX, 320); bctx.lineTo(frontX - 180, 200);
          bctx.closePath(); bctx.fill();
          bctx.fillStyle = cfg.acc;
          bctx.beginPath();
          bctx.moveTo(frontX - 180, 208); bctx.lineTo(frontX, 328); bctx.lineTo(frontX + 180, 208);
          bctx.lineTo(frontX + 180, 224); bctx.lineTo(frontX, 344); bctx.lineTo(frontX - 180, 224);
          bctx.closePath(); bctx.fill();
          bctx.fillStyle = cfg.sec; bctx.fillRect(0, H - 28, W, 28);
          drawCollar(cfg.sec, true, cfg.acc);
          const darkTxt = ['#FFFFFF', '#F8FAFC', '#EAB308', '#D4AF37', '#38BDF8'].includes(cfg.sec);
          drawTagBadge(cfg.tag, cfg.sec, cfg.bg === '#FFFFFF' ? '#FFFFFF' : (darkTxt ? '#111827' : '#FFFFFF'), frontX, 178);
        } else if (cfg.pat === 'esports_diag') {
          bctx.fillStyle = cfg.sec;
          bctx.beginPath(); bctx.moveTo(0, 325); bctx.lineTo(W, 205); bctx.lineTo(W, 255); bctx.lineTo(0, 375); bctx.fill();
          bctx.fillStyle = cfg.acc;
          bctx.beginPath(); bctx.moveTo(0, 385); bctx.lineTo(W, 265); bctx.lineTo(W, 290); bctx.lineTo(0, 410); bctx.fill();
          drawCollar(cfg.sec, true);
          const darkTxt = ['#00FF3B', '#FACC15', '#06B6D4', '#00AEEF'].includes(cfg.sec);
          drawTagBadge(cfg.tag, cfg.sec, darkTxt ? '#111827' : '#FFFFFF', frontX, 185);
        } else if (cfg.pat === 'esports_slash') {
          bctx.fillStyle = cfg.sec;
          for (let k = 0; k < 3; k++) {
            const ox = frontX - 140 + k * 95;
            bctx.beginPath();
            bctx.moveTo(ox, 150); bctx.lineTo(ox + 42, 150);
            bctx.lineTo(ox - 28, 390); bctx.lineTo(ox - 70, 390);
            bctx.closePath(); bctx.fill();
          }
          bctx.fillStyle = cfg.acc; bctx.fillRect(0, H - 24, W, 24);
          drawCollar(cfg.sec, true, cfg.acc);
          drawTagBadge(cfg.tag, cfg.bg, cfg.sec, frontX, 185);
        }
      }

      // Dorsal y apodo
      const num = String(this.state.jerseyNum || '').trim().slice(0, 3);
      const nom = String(this.state.jerseyName || '').trim().toUpperCase().slice(0, 12);
      bctx.textAlign = 'center';
      bctx.textBaseline = 'middle';
      if (nom) {
        bctx.save();
        bctx.translate(backX, 134); bctx.scale(0.88, 1.0);
        bctx.font = '900 42px "Arial Black", sans-serif';
        bctx.lineWidth = 9; bctx.strokeStyle = numStroke; bctx.fillStyle = numColor;
        bctx.strokeText(nom, 0, 0); bctx.fillText(nom, 0, 0);
        bctx.restore();
      }
      if (num) {
        bctx.save();
        bctx.translate(backX, 290); bctx.scale(0.88, 1.0);
        bctx.font = '900 154px "Arial Black", sans-serif';
        bctx.lineWidth = 13; bctx.strokeStyle = numStroke; bctx.fillStyle = numColor;
        bctx.strokeText(num, 0, 0); bctx.fillText(num, 0, 0);
        bctx.restore();
        if (showFrontNum) {
          bctx.save();
          bctx.translate(frontX, 286); bctx.scale(0.88, 1.0);
          bctx.font = '900 128px "Arial Black", sans-serif';
          bctx.lineWidth = 12; bctx.strokeStyle = numStroke; bctx.fillStyle = numColor;
          bctx.strokeText(num, 0, 0); bctx.fillText(num, 0, 0);
          bctx.restore();
        }
      }
    }

    // Stickers
    (this.state.stickers || []).forEach((st) => {
      const cx = (st.side === 'back' ? backX : frontX) + ((st.x || 0) / 100) * 145;
      const cy = 265 - ((st.y || 0) / 100) * 185;
      const sz = 108 * ((st.scale || 100) / 100);
      bctx.save();
      bctx.translate(cx, cy);
      bctx.scale(0.88, 1.0);
      drawStickerIcon(bctx, st.kind, sz);
      bctx.restore();
    });

    this.bodyTex.needsUpdate = true;
  }

  _drawFace(blink, mouthOpen, lookX, lookY, t, sipMode = 0) {
    const fctx = this.fctx;
    fctx.clearRect(0, 0, 512, 400);
    const m = this.state.mood || 'normal';
    const ox = lookX * 16;
    const oy = -lookY * 12;

    if (this.state.blush || m === 'happy' || m === 'starry' || m === 'silly' || sipMode > 0) {
      fctx.fillStyle = 'rgba(255, 125, 150, 0.44)';
      fctx.beginPath(); fctx.ellipse(106, 232, 34, 17, 0, 0, Math.PI * 2); fctx.fill();
      fctx.beginPath(); fctx.ellipse(406, 232, 34, 17, 0, 0, Math.PI * 2); fctx.fill();
    }

    if (m === 'nervous') {
      const sy = 96 + (t * 18) % 24;
      fctx.fillStyle = '#38BDF8';
      fctx.strokeStyle = this.state.ink;
      fctx.lineWidth = 6;
      fctx.beginPath();
      fctx.moveTo(432, sy - 20);
      fctx.quadraticCurveTo(450, sy + 6, 432, sy + 18);
      fctx.quadraticCurveTo(414, sy + 6, 432, sy - 20);
      fctx.fill(); fctx.stroke();
    }

    fctx.strokeStyle = this.state.ink;
    fctx.fillStyle = this.state.ink;
    fctx.lineCap = 'round';
    fctx.lineJoin = 'round';

    const lx = 142;
    const rx = 370;
    const ey = 166;
    const eyeSc = Math.max(0.65, Math.min(1.75, Number(this.state.eyeScale) || 1.15));
    const boilSeed = this.state.wiggleFps > 0 ? Math.floor(t * Math.min(8, this.state.wiggleFps)) : 0;
    const jit = (idx) => {
      const x = Math.sin(idx * 127.1 + boilSeed * 311.7) * 43758.5453;
      return (x - Math.floor(x)) * 2 - 1;
    };

    // Resolver estilo de ojo irregular dibujado (del boceto a mano del usuario!)
    const resolveEyeKind = () => {
      const es = this.state.eyeStyle || 'auto';
      if (es !== 'auto') return es;
      if (m === 'happy') return 'domes';
      if (m === 'silly') return 'squint';
      if (m === 'skeptic') return 'deadpan';
      if (m === 'shock' || m === 'nervous') return 'wide';
      if (m === 'cool') return 'quirky';
      if (m === 'sleepy') return 'chill';
      if (m === 'angry') return 'angry_wedges';
      if (m === 'starry') return 'starry';
      return 'oval';
    };
    const eyeKind = resolveEyeKind();

    // CEJAS CARTOON EN CAPA DEDICADA (siempre visibles sobre cualquier pelo/flequillo + halo claro diferenciador!)
    const bctx = this.brctx;
    bctx.clearRect(0, 0, 512, 400);
    bctx.lineCap = 'round';
    bctx.lineJoin = 'round';

    const browY = ey - Math.round(52 * Math.min(1.22, Math.max(0.92, eyeSc * 0.92)));
    const drawBrowPair = (drawPaths) => {
      // 1) Borde / halo claro grueso (separa visualmente las cejas del pelo negro u oscuro!)
      bctx.strokeStyle = this.state.skin || '#FFFFFF';
      bctx.lineWidth = 22;
      bctx.beginPath();
      drawPaths(bctx);
      bctx.stroke();
      // 2) Trazo de ceja principal en tinta
      bctx.strokeStyle = this.state.ink;
      bctx.lineWidth = 10.5;
      bctx.beginPath();
      drawPaths(bctx);
      bctx.stroke();
    };

    if (sipMode === 0) {
      if (m === 'angry') {
        drawBrowPair((c) => {
          c.moveTo(lx - 32, browY - 12); c.lineTo(lx + 34, browY + 12);
          c.moveTo(rx + 32, browY - 12); c.lineTo(rx - 34, browY + 12);
        });
      } else if (m === 'skeptic') {
        drawBrowPair((c) => {
          c.moveTo(lx - 30, browY + 4); c.lineTo(lx + 30, browY + 2);
          c.moveTo(rx - 28, browY - 8); c.quadraticCurveTo(rx, browY - 28, rx + 30, browY - 6);
        });
      } else if (m === 'shock') {
        drawBrowPair((c) => {
          c.moveTo(lx - 28, browY - 2); c.quadraticCurveTo(lx, browY - 28, lx + 28, browY - 2);
          c.moveTo(rx - 28, browY - 2); c.quadraticCurveTo(rx, browY - 28, rx + 28, browY - 2);
        });
      } else if (m === 'nervous') {
        drawBrowPair((c) => {
          c.moveTo(lx - 30, browY + 10); c.lineTo(lx + 26, browY - 12);
          c.moveTo(rx + 30, browY + 10); c.lineTo(rx - 26, browY - 12);
        });
      } else if (m === 'cool') {
        drawBrowPair((c) => {
          c.moveTo(lx - 30, browY - 4); c.lineTo(lx + 28, browY + 4);
          c.moveTo(rx - 28, browY - 10); c.quadraticCurveTo(rx + 2, browY - 22, rx + 32, browY - 10);
        });
      } else if (m === 'happy' || m === 'starry') {
        drawBrowPair((c) => {
          c.moveTo(lx - 26, browY + 2); c.quadraticCurveTo(lx, browY - 18, lx + 26, browY + 2);
          c.moveTo(rx - 26, browY + 2); c.quadraticCurveTo(rx, browY - 18, rx + 26, browY + 2);
        });
      } else if (m === 'silly') {
        drawBrowPair((c) => {
          c.moveTo(lx - 28, browY - 8); c.quadraticCurveTo(lx, browY - 24, lx + 26, browY - 2);
          c.moveTo(rx - 26, browY + 6); c.lineTo(rx + 28, browY - 6);
        });
      } else if (m === 'sleepy') {
        drawBrowPair((c) => {
          c.moveTo(lx - 28, browY + 6); c.quadraticCurveTo(lx, browY + 14, lx + 28, browY + 6);
          c.moveTo(rx - 28, browY + 6); c.quadraticCurveTo(rx, browY + 14, rx + 28, browY + 6);
        });
      } else {
        // Normal: cejitas expresivas cartoon ligeramente arqueadas y asimétricas
        drawBrowPair((c) => {
          c.moveTo(lx - 24, browY + 4); c.quadraticCurveTo(lx, browY - 10, lx + 24, browY + 2);
          c.moveTo(rx - 24, browY + 2); c.quadraticCurveTo(rx + 2, browY - 12, rx + 26, browY + 4);
        });
      }
    }
    this.browTex.needsUpdate = true;

    // Helper: trazo rayado / relleno tipo lápiz Paint hecho a mano (irregular y vivo!)
    const scribbleFill = (cx, cy, rw, rh, seedBase) => {
      fctx.save();
      fctx.lineWidth = 6.5;
      fctx.strokeStyle = this.state.ink;
      fctx.beginPath();
      const lines = 6;
      for (let i = 0; i < lines; i++) {
        const u = (i + 0.5) / lines - 0.5;
        const x1 = cx - rw * 0.78 + jit(seedBase + i * 3) * 3;
        const y1 = cy + u * rh * 1.45 + jit(seedBase + i * 3 + 1) * 3;
        const x2 = cx + rw * 0.78 + jit(seedBase + i * 3 + 2) * 3;
        const y2 = cy + u * rh * 1.35 + jit(seedBase + i * 5) * 3;
        if (i === 0) fctx.moveTo(x1, y1);
        else fctx.lineTo(x1, y1);
        fctx.lineTo(x2, y2);
      }
      fctx.stroke();
      fctx.restore();
    };

    const drawSketchyOval = (cx, cy, rw, rh, rot, sBase, fillDark = true) => {
      fctx.save();
      fctx.translate(cx, cy);
      fctx.rotate(rot);
      // 2 vueltas orgánicas desfasadas como dibujo a mano alzada
      for (let pass = 0; pass < 2; pass++) {
        fctx.beginPath();
        const segs = 16;
        for (let i = 0; i <= segs; i++) {
          const a = (i / segs) * Math.PI * 2;
          const wob = 1 + Math.sin(a * 3 + pass * 1.9 + sBase) * 0.08 + jit(sBase + i + pass * 20) * 0.04;
          const px = Math.cos(a) * rw * wob + (pass === 1 ? jit(sBase + 40) * 2.5 : 0);
          const py = Math.sin(a) * rh * wob + (pass === 1 ? jit(sBase + 41) * 2.5 : 0);
          if (i === 0) fctx.moveTo(px, py);
          else fctx.lineTo(px, py);
        }
        fctx.closePath();
        if (pass === 0) {
          fctx.fillStyle = fillDark ? this.state.ink : '#FFFFFF';
          fctx.fill();
        }
        fctx.strokeStyle = this.state.ink;
        fctx.lineWidth = pass === 0 ? 7.5 : 4.5;
        fctx.stroke();
      }
      if (fillDark) {
        // Pequeño brillito/respiro irregular tipo lápiz rayado
        fctx.strokeStyle = 'rgba(255,255,255,0.22)';
        fctx.lineWidth = 3;
        fctx.beginPath();
        fctx.moveTo(-rw * 0.35, -rh * 0.45);
        fctx.lineTo(-rw * 0.15, rh * 0.35);
        fctx.stroke();
      }
      fctx.restore();
    };

    const drawEye = (ex, side) => {
      const sBase = side === 0 ? 11 : 73;
      // Leve asimetría natural entre ojo izquierdo y derecho (como en tu dibujo!)
      const asymSc = side === 0 ? 0.94 : 1.07;
      const asymY = side === 0 ? -3 : 3;

      fctx.save();
      fctx.translate(ex + ox * 0.72, ey + asymY + oy * 0.72);
      fctx.scale(eyeSc * asymSc, eyeSc * asymSc);

      if (sipMode === 1 || sipMode === 2) {
        fctx.lineWidth = 10;
        fctx.beginPath(); fctx.arc(0, 12, 26, Math.PI * 1.15, Math.PI * 1.85); fctx.stroke();
        fctx.restore();
        return;
      }
      if (blink && eyeKind !== 'wide' && eyeKind !== 'domes' && eyeKind !== 'chill' && eyeKind !== 'squint') {
        fctx.lineWidth = 9;
        fctx.beginPath(); fctx.moveTo(-26, 2); fctx.quadraticCurveTo(0, -10, 26, 2); fctx.stroke();
        fctx.restore();
        return;
      }

      if (eyeKind === 'oval') {
        // 1) Óvalos grandes e irregulares rayados (arriba-izq en tu boceto!)
        drawSketchyOval(0, 0, side === 0 ? 17 : 21, side === 0 ? 36 : 41, side === 0 ? 0.09 : -0.07, sBase, true);
      } else if (eyeKind === 'domes') {
        // 2) Arcos rellenos grandes tipo bóveda con base plana (arriba-der en tu boceto!)
        fctx.beginPath();
        fctx.moveTo(-30, 18);
        fctx.bezierCurveTo(-32, -32, 32, -34, 30, 18);
        fctx.closePath();
        fctx.fillStyle = this.state.ink;
        fctx.fill();
        fctx.lineWidth = 7.5;
        fctx.strokeStyle = this.state.ink;
        fctx.stroke();
        // Trazo doble suelto encima
        fctx.beginPath();
        fctx.moveTo(-28 + jit(sBase) * 2, 20);
        fctx.bezierCurveTo(-34, -26, 34, -28, 32, 16);
        fctx.lineWidth = 4;
        fctx.stroke();
      } else if (eyeKind === 'squint') {
        // 3) Ojos apretados > < con doble trazo manual (2da fila izq en tu boceto!)
        const dir = side === 0 ? 1 : -1;
        fctx.strokeStyle = this.state.ink;
        fctx.lineWidth = 9.5;
        fctx.beginPath();
        fctx.moveTo(-dir * 32, -16);
        fctx.lineTo(dir * 26, 0);
        fctx.lineTo(-dir * 30, 20);
        fctx.stroke();
        fctx.lineWidth = 5.5;
        fctx.beginPath();
        fctx.moveTo(-dir * 24, -10);
        fctx.lineTo(dir * 22, 3);
        fctx.lineTo(-dir * 22, 14);
        fctx.stroke();
      } else if (eyeKind === 'deadpan') {
        // 4) Barra horizontal + pupila colgando (2da fila der en tu boceto!)
        fctx.strokeStyle = this.state.ink;
        fctx.lineWidth = 9.5;
        fctx.beginPath();
        fctx.moveTo(-36, -12 + jit(sBase) * 2);
        fctx.quadraticCurveTo(0, -16, 36, -10 + jit(sBase + 1) * 2);
        fctx.stroke();
        drawSketchyOval(ox * 0.2, 6, 8, 17, 0.05, sBase + 5, true);
      } else if (eyeKind === 'wide') {
        // 5) Círculos gigantes dobles dibujados a mano + puntito pupila (3ra fila izq!)
        drawSketchyOval(0, 0, 40, 38, side === 0 ? -0.06 : 0.07, sBase, false);
        drawSketchyOval(ox * 0.35, oy * 0.35, 9, 9, 0, sBase + 9, true);
      } else if (eyeKind === 'quirky') {
        // 6) Asimétrico loco: izq media luna / der círculo rayado grande (3ra fila der!)
        if (side === 0) {
          fctx.beginPath();
          fctx.moveTo(-30, 8);
          fctx.quadraticCurveTo(4, 2, 14, -26);
          fctx.quadraticCurveTo(34, 4, 16, 26);
          fctx.quadraticCurveTo(-10, 34, -30, 8);
          fctx.closePath();
          fctx.fillStyle = this.state.ink;
          fctx.fill();
          fctx.lineWidth = 7;
          fctx.stroke();
        } else {
          drawSketchyOval(0, 0, 27, 31, -0.08, sBase + 3, true);
        }
      } else if (eyeKind === 'chill') {
        // 7) Párpado plano + relleno semi-triangular abajo (4ta fila izq!)
        fctx.beginPath();
        fctx.moveTo(-26, -10);
        fctx.lineTo(26, -12);
        fctx.lineTo(14, 24);
        fctx.quadraticCurveTo(-8, 30, -22, 12);
        fctx.closePath();
        fctx.fillStyle = this.state.ink;
        fctx.fill();
        fctx.lineWidth = 7.5;
        fctx.strokeStyle = this.state.ink;
        fctx.stroke();
        // Línea horizontal sobresaliendo un poco
        fctx.beginPath();
        fctx.moveTo(-32, -11);
        fctx.lineTo(32, -13);
        fctx.lineWidth = 8;
        fctx.stroke();
      } else if (eyeKind === 'angry_wedges') {
        // 8) Cuñas inclinadas hacia adentro en V (4ta fila der en tu boceto!)
        const dir = side === 0 ? 1 : -1;
        fctx.beginPath();
        fctx.moveTo(-dir * 34, -18);
        fctx.lineTo(dir * 32, 4);
        fctx.quadraticCurveTo(dir * 6, 36, -dir * 26, 22);
        fctx.closePath();
        fctx.fillStyle = this.state.ink;
        fctx.fill();
        fctx.lineWidth = 7.5;
        fctx.strokeStyle = this.state.ink;
        fctx.stroke();
        scribbleFill(0, 4, 20, 14, sBase);
      } else if (eyeKind === 'starry') {
        fctx.fillStyle = '#FFD000';
        fctx.strokeStyle = this.state.ink;
        fctx.lineWidth = 7;
        fctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 5 + Math.sin(t * 5) * 0.1;
          const r = i % 2 === 0 ? 36 : 16;
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;
          if (i === 0) fctx.moveTo(px, py);
          else fctx.lineTo(px, py);
        }
        fctx.closePath(); fctx.fill(); fctx.stroke();
      }
      fctx.restore();
    };
    drawEye(lx, 0);
    drawEye(rx, 1);

    const mx = 256;
    const my = 282;
    fctx.strokeStyle = this.state.ink;
    fctx.fillStyle = this.state.ink;
    fctx.lineWidth = 11;

    if (sipMode === 1) {
      const pulse = Math.sin(t * 10) * 2.5;
      fctx.beginPath();
      fctx.ellipse(mx, my + 2, 11 + pulse * 0.4, 12 + pulse * 0.4, 0, 0, Math.PI * 2);
      fctx.fillStyle = '#EF3B39'; fctx.fill(); fctx.stroke();
    } else if (sipMode === 2) {
      fctx.beginPath(); fctx.arc(mx, my - 12, 28, 0.14 * Math.PI, 0.86 * Math.PI); fctx.stroke();
    } else if (mouthOpen > 0.14) {
      const h = 16 + mouthOpen * 44;
      fctx.beginPath();
      fctx.ellipse(mx, my + h * 0.2, 24 + mouthOpen * 12, h * 0.55, 0, 0, Math.PI * 2);
      fctx.fillStyle = '#EF3B39'; fctx.fill(); fctx.stroke();
    } else if (m === 'normal') {
      fctx.beginPath(); fctx.arc(mx, my - 10, 22, 0.18 * Math.PI, 0.82 * Math.PI); fctx.stroke();
    } else if (m === 'happy' || m === 'starry') {
      fctx.beginPath();
      fctx.arc(mx, my - 14, 38, 0.08 * Math.PI, 0.92 * Math.PI);
      fctx.closePath();
      fctx.fillStyle = '#EF3B39'; fctx.fill(); fctx.stroke();
    } else if (m === 'skeptic') {
      fctx.beginPath(); fctx.moveTo(mx - 24, my + 4); fctx.quadraticCurveTo(mx, my - 6, mx + 26, my - 2); fctx.stroke();
    } else if (m === 'shock') {
      fctx.beginPath(); fctx.ellipse(mx, my + 6, 20, 28, 0, 0, Math.PI * 2);
      fctx.fillStyle = '#EF3B39'; fctx.fill(); fctx.stroke();
    } else if (m === 'angry') {
      fctx.beginPath(); fctx.arc(mx, my + 24, 24, Math.PI * 1.18, Math.PI * 1.82); fctx.stroke();
    } else if (m === 'silly') {
      fctx.beginPath(); fctx.arc(mx, my - 12, 32, 0.12 * Math.PI, 0.88 * Math.PI); fctx.stroke();
      fctx.fillStyle = '#FB7185';
      fctx.beginPath(); fctx.ellipse(mx + 12, my + 20, 14, 18, 0.2, 0, Math.PI * 2); fctx.fill(); fctx.stroke();
    } else if (m === 'sleepy') {
      const yw = 10 + Math.sin(t * 2) * 5;
      fctx.beginPath(); fctx.ellipse(mx, my + 6, 16, yw, 0, 0, Math.PI * 2); fctx.stroke();
    } else if (m === 'nervous') {
      fctx.beginPath();
      fctx.moveTo(mx - 34, my + 4);
      fctx.quadraticCurveTo(mx - 18, my - 8, mx, my + 4);
      fctx.quadraticCurveTo(mx + 18, my + 16, mx + 34, my + 4);
      fctx.stroke();
    } else if (m === 'cool') {
      fctx.beginPath();
      fctx.moveTo(mx - 24, my + 4);
      fctx.quadraticCurveTo(mx + 4, my + 12, mx + 28, my - 8);
      fctx.stroke();
    }

    if (this.state.beardStyle && this.state.beardStyle !== 'none') {
      fctx.fillStyle = this.state.hairColor;
      fctx.strokeStyle = this.state.ink;
      fctx.lineWidth = 7;
      if (this.state.beardStyle === 'mustache') {
        fctx.beginPath();
        fctx.moveTo(mx, my - 22);
        fctx.bezierCurveTo(mx - 22, my - 38, mx - 56, my - 24, mx - 62, my - 6);
        fctx.quadraticCurveTo(mx - 32, my - 2, mx, my - 12);
        fctx.quadraticCurveTo(mx + 32, my - 2, mx + 62, my - 6);
        fctx.bezierCurveTo(mx + 56, my - 24, mx + 22, my - 38, mx, my - 22);
        fctx.closePath(); fctx.fill(); fctx.stroke();
      } else if (this.state.beardStyle === 'goatee') {
        fctx.beginPath();
        fctx.moveTo(mx - 28, my + 24);
        fctx.quadraticCurveTo(mx, my + 58, mx + 28, my + 24);
        fctx.quadraticCurveTo(mx, my + 32, mx - 28, my + 24);
        fctx.closePath(); fctx.fill(); fctx.stroke();
      } else if (this.state.beardStyle === 'beard') {
        fctx.beginPath();
        fctx.arc(mx, my + 6, 86, 0.12 * Math.PI, 0.88 * Math.PI);
        fctx.quadraticCurveTo(mx, my + 66, mx + 78, my + 36);
        fctx.closePath(); fctx.fill(); fctx.stroke();
        fctx.beginPath();
        fctx.moveTo(mx - 44, my - 16);
        fctx.quadraticCurveTo(mx, my - 34, mx + 44, my - 16);
        fctx.quadraticCurveTo(mx, my - 12, mx - 44, my - 16);
        fctx.closePath(); fctx.fill(); fctx.stroke();
      }
    }

    this.faceTex.needsUpdate = true;
  }

  _drawSigBoardFrame(pts, upToIdx, code) {
    const ctx = this.sig3DCtx;
    const W = this.sig3DCv.width;
    const H = this.sig3DCv.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255, 253, 248, 0.94)';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(8, 8, W - 16, H - 16, 22);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(28, H - 42);
    ctx.lineTo(W - 28, H - 42);
    ctx.stroke();
    ctx.fillStyle = '#1F2536';
    ctx.font = '900 18px sans-serif';
    ctx.fillText('FIRMA CARNET · ' + (code || '#PM-0000'), 28, H - 18);
    ctx.strokeStyle = '#C92325';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i <= upToIdx && i < pts.length; i++) {
      const p = pts[i];
      const px = 28 + p.nx * (W - 56);
      const py = 24 + p.ny * (H - 74);
      if (p.newStroke || i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    this.sig3DTex.needsUpdate = true;
  }

  _enforceHandClearance(x, y, z, sideSign, hasMate = false) {
    const ch = Math.max(0.7, Math.min(1.4, Number(this.state.charHeight) || 1.0));
    const bs = Math.max(0.7, Math.min(1.4, Number(this.state.bodyScale) || 1.0));
    const hs = Math.max(0.7, Math.min(1.4, Number(this.state.headScale) || 1.0));
    const hnd = Math.max(0.7, Math.min(1.45, Number(this.state.handScale) || 1.0));

    const neckY = 0.84 * bs * ch;
    const headCy = neckY + 0.56 * hs;
    const matePad = hasMate ? 0.12 * hnd : 0;

    // Radios exactos Minkowski (volumen cabeza/torso + radio real de la mano escalada por handScale!)
    const headRx = 0.86 * hs + 0.23 * hnd + matePad;
    const headRy = 0.67 * hs + 0.21 * hnd;
    const headRz = 0.59 * hs + 0.20 * hnd + matePad;

    for (const yOff of [-0.10 * hnd, 0, 0.24 * hnd]) {
      const py = y + yOff;
      const hdx = x / headRx;
      const hdy = (py - headCy) / headRy;
      const hdz = z / headRz;
      const hd = Math.hypot(hdx, hdy, hdz);
      if (hd < 1.0) {
        // Si la mano está al costado (saludar/celebrar/bailar), empujar hacia AFUERA en X para que jamás se meta en la mejilla!
        if (Math.abs(x) >= 0.45 * headRx || z < 0.16) {
          const reqX = Math.sqrt(Math.max(0, 1.0 - hdy * hdy - hdz * hdz)) * headRx + 0.04;
          if (Math.abs(x) < reqX) x = sideSign * reqX;
        } else {
          // Si la mano está centrada delante de la cara (pensar/victoria), empujar hacia ADELANTE en Z
          const reqZ = Math.sqrt(Math.max(0, 1.0 - hdx * hdx - hdy * hdy)) * headRz + 0.05;
          if (z < reqZ) z = reqZ;
        }
      }
    }

    const torsoRx = 0.37 * bs + 0.21 * hnd + matePad;
    const torsoRy = 0.45 * bs * ch + 0.14 * hnd;
    const torsoRz = 0.24 * bs + 0.19 * hnd + matePad;
    const torsoCy = 0.46 * bs * ch;

    for (const yOff of [-0.08 * hnd, 0, 0.14 * hnd]) {
      const py = y + yOff;
      const tdx = x / torsoRx;
      const tdy = (py - torsoCy) / torsoRy;
      const tdz = z / torsoRz;
      const td = Math.hypot(tdx, tdy, tdz);
      if (td < 1.0) {
        if (Math.abs(x) >= 0.45 * torsoRx || z < 0.14) {
          const reqX = Math.sqrt(Math.max(0, 1.0 - tdy * tdy - tdz * tdz)) * torsoRx + 0.03;
          if (Math.abs(x) < reqX) x = sideSign * reqX;
        } else {
          const reqZ = Math.sqrt(Math.max(0, 1.0 - tdx * tdx - tdy * tdy)) * torsoRz + 0.04;
          if (z < reqZ) z = reqZ;
        }
      }
    }
    return [x, y, z];
  }

  _syncProportions() {
    const ch = Math.max(0.72, Math.min(1.35, Number(this.state.charHeight) || 1.0));
    const hs = Math.max(0.72, Math.min(1.35, Number(this.state.headScale) || 1.0));
    const bs = Math.max(0.72, Math.min(1.35, Number(this.state.bodyScale) || 1.0));
    const hnd = Math.max(0.72, Math.min(1.40, Number(this.state.handScale) || 1.0));

    this.bodyMesh.scale.set(bs, bs * ch, bs);
    this.headPivot.position.set(0, 0.84 * bs * ch, 0);
    this.headPivot.scale.setScalar(hs);
    this.handLPivot.scale.setScalar(hnd);
    this.handRPivot.scale.setScalar(hnd);
    const overall = 0.90 + ch * 0.10;
    this.root.scale.setScalar(overall);
  }

  _syncAllVisuals() {
    this.sharedSkinColor.value.set(this.state.skin || '#FFFFFF');
    this.sharedBodyColor.value.set(this.state.body || '#FFFFFF');
    this.sharedHairColor.value.set(this.state.hairColor || '#2B211E');
    this.sharedHatColor.value.set(this.state.hatColor || '#C92325');
    this.sharedHatSecColor.value.set(this.state.hatSecColor || '#1F2536');
    this.sharedHatAccColor.value.set(this.state.hatAccColor || '#FFD000');
    this.sharedHpBandColor.value.set(this.state.hpBandColor || '#1F2536');
    this.sharedHpPadColor.value.set(this.state.hpPadColor || '#C92325');
    this.outlineUniforms.uColor.value.set(this.state.ink || '#111827');
    this.outlineUniforms.uThickness.value = this.state.outlineWidth || 0.036;
    this.root.traverse((o) => {
      if (o.userData?.outMult && o.material?.uniforms?.uThickness) {
        o.material.uniforms.uThickness.value = (this.state.outlineWidth || 0.036) * o.userData.outMult;
      }
    });
    this.sharedWiggleAmp.value = (this.state.wiggleScale ?? 2.6) * 0.0022;
    this.scene.background = new THREE.Color(this.state.bgHex || '#FFF8EE');

    this._syncProportions();
    this._syncGlasses();
    this._syncHat();
    this._syncExtra();
    this._syncMateMount();
    this.renderBodyTexture();
  }

  _applyCustomHairTransform() {
    const grp = this.hairGroups.custom;
    if (!grp) return;
    const sc = (this.customHairScalePct / 100) * this.customHairBaseScale;
    grp.scale.setScalar(sc);
    grp.position.set(0, this.customHairBaseY + this.customHairOffsetY / 100, 0);
  }

  _bindEvents() {
    this._onMouseMove = (e) => {
      if (!this.followMouse) return;
      const r = this.container.getBoundingClientRect();
      if (!r.width || !r.height) return;
      this.state.mouseX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      this.state.mouseY = Math.max(-1, Math.min(1, -(((e.clientY - r.top) / r.height) * 2 - 1)));
    };
    window.addEventListener('mousemove', this._onMouseMove);

    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
    if (typeof ResizeObserver !== 'undefined') {
      this._ro = new ResizeObserver(() => this.resize());
      this._ro.observe(this.container);
    }
  }

  resize() {
    if (this.disposed) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  setConfig(patch = {}) {
    if (!patch || typeof patch !== 'object') return;
    Object.assign(this.state, patch);
    if (Array.isArray(patch.stickers)) {
      this.state.stickers = patch.stickers.map((s) => ({ ...s }));
    }
    this._syncAllVisuals();
  }

  getConfig() {
    const out = {};
    Object.keys(DEFAULT_AVATAR_CONFIG).forEach((k) => {
      if (k === 'stickers') {
        out.stickers = (this.state.stickers || []).map((s) => ({ ...s }));
      } else {
        out[k] = this.state[k];
      }
    });
    out.v = 2;
    return out;
  }

  setBackground(hex) {
    this.state.bgHex = hex;
    this.scene.background = new THREE.Color(hex);
  }

  setPose(pose) {
    this.state.pose = pose;
  }

  setMood(mood) {
    this.state.mood = mood;
  }

  flipView(forceBack = null) {
    this.showingBack = forceBack !== null ? !!forceBack : !this.showingBack;
    this.camera.position.set(this.showingBack ? -0.24 : 0.24, 1.28, this.showingBack ? -5.15 : 5.15);
    this.controls.target.set(0, 1.12, 0);
    this.controls.update();
    return this.showingBack;
  }

  resetCamera() {
    this.showingBack = false;
    this.camera.position.set(0.24, 1.28, 5.15);
    this.controls.target.set(0, 1.12, 0);
    this.controls.update();
  }

  triggerMateSip() {
    if (!this.state.mateEnabled) {
      this.state.mateEnabled = true;
      this._syncMateMount();
    }
    const now = this.clock.getElapsedTime();
    this.mateSipStart = now;
    this.nextMateSipAt = now + this.MATE_SIP_DUR + (this.state.mateEvery || 11);
  }

  playSignature(normalizedStrokes, code) {
    const src = Array.isArray(normalizedStrokes) && normalizedStrokes.length ? normalizedStrokes : makeDemoSigStrokes();
    const flat = [];
    src.forEach((st) => {
      st.forEach((pt, idx) => {
        flat.push({
          nx: Math.max(0, Math.min(1, pt.x)),
          ny: Math.max(0, Math.min(1, pt.y)),
          newStroke: idx === 0,
        });
      });
    });
    if (flat.length < 2) return;
    this.resetCamera();
    this.signAnim = {
      pts: flat,
      start: this.clock.getElapsedTime(),
      drawDur: Math.max(1.8, Math.min(3.6, flat.length * 0.032)),
      holdDur: 1.6,
      code: code || computeSigCode(src),
    };
  }

  importHairGlb(arrayBuffer) {
    return new Promise((resolve, reject) => {
      this.gltfLoader.parse(
        arrayBuffer,
        '',
        (gltf) => {
          if (this.hairGroups.custom) {
            this.headAccessoryAnchor.remove(this.hairGroups.custom);
            delete this.hairGroups.custom;
          }
          const wrapper = new THREE.Group();
          const inner = new THREE.Group();
          gltf.scene.updateMatrixWorld(true);
          gltf.scene.traverse((child) => {
            if (child.isMesh) {
              const geo = child.geometry.clone();
              geo.applyMatrix4(child.matrixWorld);
              geo.computeVertexNormals();
              const mesh = new THREE.Mesh(geo, this.hairMat);
              this._addSmoothOutline(mesh, 0.80, true, STENCIL.HAIR);
              inner.add(mesh);
            }
          });
          const box = new THREE.Box3().setFromObject(inner);
          const sz = new THREE.Vector3();
          box.getSize(sz);
          const ctr = new THREE.Vector3();
          box.getCenter(ctr);
          const maxHoriz = Math.max(0.001, sz.x, sz.z);
          inner.position.set(-ctr.x, -ctr.y, -ctr.z);
          wrapper.add(inner);
          this.customHairBaseScale = 1.92 / maxHoriz;
          this.customHairBaseY = 0.24;
          this.customHairScalePct = 100;
          this.customHairOffsetY = 0;
          this.headAccessoryAnchor.add(wrapper);
          this.hairGroups.custom = wrapper;
          this.state.hairStyle = 'custom';
          this._syncHair();
          this._applyCustomHairTransform();
          resolve({ ok: true });
        },
        (err) => reject(err)
      );
    });
  }

  setCustomHairTransform(scalePct = 100, offsetY = 0) {
    this.customHairScalePct = scalePct;
    this.customHairOffsetY = offsetY;
    this._applyCustomHairTransform();
  }

  randomize() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const hat = pick(['none', 'none', 'cap', 'cap_back', 'helmet', 'beanie', 'bucket']);
    const preset = HAT_PRESETS[hat] || { base: '#C92325', sec: '#1F2536', acc: '#FFD000' };
    this.setConfig({
      mood: pick(MOOD_OPTIONS).id,
      hairStyle: pick(['none', 'tuft', 'messy', 'bob', 'long', 'ponytail', 'pigtails', 'curly', 'bun']),
      hairColor: pick(['#2B211E', '#5C3A21', '#D97706', '#1F2536', '#B91C1C', '#6D28D9']),
      hatStyle: hat,
      hatColor: preset.base,
      hatSecColor: preset.sec,
      hatAccColor: preset.acc,
      glassesStyle: pick(GLASSES_OPTIONS).id,
      beardStyle: pick(['none', 'none', 'mustache', 'goatee', 'beard']),
      extraStyle: pick(EXTRA_OPTIONS).id,
      jersey: pick(JERSEY_DB).id,
    });
    return this.getConfig();
  }

  takeProfilePhoto({ size = 320, bgHex = null, format = 'image/webp', quality = 0.88 } = {}) {
    // Captura EXACTAMENTE desde el ángulo, rotación y zoom que el usuario tiene en pantalla!
    const prevW = this.container.clientWidth || 400;
    const prevH = this.container.clientHeight || 400;
    const prevPR = this.renderer.getPixelRatio();
    const prevBg = this.scene.background ? this.scene.background.clone() : new THREE.Color('#FFF8EE');

    if (bgHex) this.scene.background = new THREE.Color(bgHex);

    this.renderer.setPixelRatio(1);
    this.renderer.setSize(size, size, false);
    this.camera.aspect = 1;
    this.camera.updateProjectionMatrix();
    this.renderer.render(this.scene, this.camera);

    let dataUrl = this.renderer.domElement.toDataURL(format, quality);
    if (!dataUrl || !dataUrl.startsWith('data:image/')) {
      dataUrl = this.renderer.domElement.toDataURL('image/png');
    }

    // Restaurar sin parpadeo ni mover la cámara del usuario
    this.scene.background = prevBg;
    this.renderer.setPixelRatio(prevPR);
    this.renderer.setSize(prevW, prevH, false);
    this.camera.aspect = prevW / Math.max(1, prevH);
    this.camera.updateProjectionMatrix();
    this.renderer.render(this.scene, this.camera);

    return dataUrl;
  }

  async enableMic() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ac = new AudioContext();
    const src = ac.createMediaStreamSource(stream);
    this._micAnalyser = ac.createAnalyser();
    this._micAnalyser.fftSize = 256;
    src.connect(this._micAnalyser);
    this._micData = new Uint8Array(this._micAnalyser.frequencyBinCount);
    this._micStream = stream;
    this._micCtx = ac;
    return true;
  }

  disableMic() {
    if (this._micStream) {
      this._micStream.getTracks().forEach((tr) => tr.stop());
      this._micStream = null;
    }
    if (this._micCtx) {
      try { this._micCtx.close(); } catch (_) {}
      this._micCtx = null;
    }
    this._micAnalyser = null;
    this._micData = null;
  }

  isMicActive() {
    return !!this._micAnalyser;
  }

  setTalkLevel(lvl) {
    this._manualTalk = Math.max(0, Math.min(1, Number(lvl) || 0));
  }

  _animate() {
    if (this.disposed) return;
    this._rafId = requestAnimationFrame(this._animate);
    const t = this.clock.getElapsedTime();
    const state = this.state;
    const isDance = String(state.pose || '').startsWith('dance_');

    // Ocultar temporalmente el mate durante bailes a dos manos para que el Chavalit@ baile con libertad!
    this.mateGroup.visible = !!state.mateEnabled && !isDance;

    if (state.wiggleFps > 0 && state.wiggleScale > 0) {
      const step = Math.floor(t * state.wiggleFps);
      if (step !== this.lastWigStep) {
        this.lastWigStep = step;
        this.sharedWiggleStep.value = step % 48;
      }
    }

    if (this.mateGroup.visible) {
      this.steamPuffs.forEach((p, idx) => {
        const cyc = (t * 0.55 + p.userData.phase) % 1;
        p.position.set(
          Math.sin(t * 2.2 + idx * 2.1) * 0.025,
          0.27 + cyc * 0.22,
          Math.cos(t * 1.8 + idx) * 0.015
        );
        p.scale.setScalar(0.55 + Math.sin(cyc * Math.PI) * 0.85);
        p.material.opacity = Math.sin(cyc * Math.PI) * 0.48;
      });
    }

    // Nivel de voz (micrófono en vivo / modo hablando / manual)
    let talk = this._manualTalk || 0;
    if (this._micAnalyser && this._micData) {
      this._micAnalyser.getByteTimeDomainData(this._micData);
      let sum = 0;
      for (let i = 0; i < this._micData.length; i++) sum += Math.abs(this._micData[i] - 128);
      talk = Math.max(talk, Math.min(1, (sum / this._micData.length) / 16));
    } else if (state.pose === 'talk') {
      talk = Math.max(talk, Math.max(0, Math.sin(t * 14) * 0.5 + Math.sin(t * 23) * 0.35 + 0.25));
    }

    if (state.mateEnabled && state.mateAuto && !this.signAnim && !isDance && talk < 0.14) {
      if (t >= this.nextMateSipAt && t - this.mateSipStart > this.MATE_SIP_DUR) {
        this.mateSipStart = t;
        this.nextMateSipAt = t + this.MATE_SIP_DUR + (state.mateEvery || 11) + Math.random() * 2.5;
      }
    }
    const sipElapsed = t - this.mateSipStart;
    const isSipping = this.mateGroup.visible && sipElapsed >= 0 && sipElapsed < this.MATE_SIP_DUR && !this.signAnim;

    if (this.spontaneous && state.pose === 'idle' && !isSipping && !this.signAnim && talk < 0.12) {
      if (!this.activeGesture && t >= this.nextGestureAt) {
        const kinds = ['nod', 'look_around', 'lift_r', 'lift_l', 'shrug'];
        this.activeGesture = { kind: kinds[Math.floor(Math.random() * kinds.length)], start: t, dur: 1.4 };
      }
      if (this.activeGesture && t > this.activeGesture.start + this.activeGesture.dur) {
        this.activeGesture = null;
        this.nextGestureAt = t + 2.8 + Math.random() * 3.5;
      }
    } else {
      this.activeGesture = null;
    }

    const ch = Math.max(0.72, Math.min(1.35, Number(state.charHeight) || 1.0));
    const bs = Math.max(0.72, Math.min(1.35, Number(state.bodyScale) || 1.0));
    const hs = Math.max(0.72, Math.min(1.35, Number(state.headScale) || 1.0));
    const hnd = Math.max(0.72, Math.min(1.40, Number(state.handScale) || 1.0));
    const holdLeft = this.mateGroup.visible && state.mateHand === 'left';
    const holdRight = this.mateGroup.visible && state.mateHand === 'right';
    const torsoClearX = 0.37 * bs + 0.21 * hnd;
    const headClearX = Math.max(torsoClearX + 0.14, 0.86 * hs + 0.26 * hnd);
    const baseLX = -(torsoClearX + (holdLeft ? 0.11 * hnd : 0.02));
    const baseRX = +(torsoClearX + (holdRight ? 0.11 * hnd : 0.02));
    const baseHandY = 0.44 * bs * ch;

    let tx = (this.followMouse ? -state.mouseY * 0.14 : 0) + Math.sin(t * 1.6) * 0.025;
    let ty = ((Number(state.headYawDeg) || 0) * Math.PI) / 180 + (this.followMouse ? state.mouseX * 0.24 : 0) + Math.sin(t * 0.9) * 0.03;
    let tz = ((Number(state.headTiltDeg) || 0) * Math.PI) / 180 + Math.sin(t * 1.3) * 0.025;
    let tby = Math.sin(t * 2.2) * 0.02;
    let tbx = 0;
    let tbrz = 0;
    let tbry = 0;
    let tbsx = 1;
    let tbsy = 1;
    let tbsz = 1;

    let tlx = baseLX;
    let tly = (holdLeft ? baseHandY + 0.06 : baseHandY) + Math.sin(t * 2.3) * 0.025;
    let tlz = (holdLeft ? 0.26 : 0.14) * bs;
    let tlrx = 0;
    let tlry = holdLeft ? 0.18 : 0.05;
    let tlrz = holdLeft ? 0.04 : 0.10;

    let trx = baseRX;
    let try_ = (holdRight ? baseHandY + 0.06 : baseHandY) + Math.cos(t * 2.3) * 0.025;
    let trz = (holdRight ? 0.26 : 0.14) * bs;
    let trrx = 0;
    let trry = holdRight ? -0.18 : -0.05;
    let trrz = holdRight ? -0.04 : -0.10;

    let autoHandL = holdLeft ? 'grip' : 'relaxed';
    let autoHandR = holdRight ? 'grip' : 'relaxed';

    if (this.activeGesture) {
      const u = Math.sin(((t - this.activeGesture.start) / this.activeGesture.dur) * Math.PI);
      if (this.activeGesture.kind === 'nod') tx += Math.sin(u * Math.PI * 2) * 0.18;
      else if (this.activeGesture.kind === 'look_around') ty += Math.sin(u * Math.PI) * 0.30;
      else if (this.activeGesture.kind === 'lift_r' && !holdRight) { try_ += u * 0.34; trx += u * 0.14; trz += u * 0.12; trrz -= u * 0.35; }
      else if (this.activeGesture.kind === 'lift_l' && !holdLeft) { tly += u * 0.34; tlx -= u * 0.14; tlz += u * 0.12; tlrz += u * 0.35; }
      else if (this.activeGesture.kind === 'shrug') {
        if (!holdLeft) tly += u * 0.18;
        if (!holdRight) try_ += u * 0.18;
        tz += u * 0.12;
      }
    }

    if (state.mood === 'angry') { tz += Math.sin(t * 28) * 0.018; tx += 0.10; }
    if (state.mood === 'shock') {
      if (!holdLeft) { tly += 0.35; tlx -= 0.16; tlz += 0.16; autoHandL = 'open'; }
      if (!holdRight) { try_ += 0.35; trx += 0.16; trz += 0.16; autoHandR = 'open'; }
    }
    if (state.mood === 'silly') tz += 0.14;

    if (state.pose === 'dance_floss') {
      // FLOSS (Hilo Dental): caderas/torso de lado a lado mientras los brazos cruzan rápido adelante/atrás!
      const beat = t * 7.2;
      const sway = Math.sin(beat);
      const cross = Math.sin(beat * 0.5) > 0 ? 1 : -1;
      tbx = sway * 0.14;
      tby = Math.abs(Math.cos(beat)) * 0.07;
      tbrz = -sway * 0.15;
      tbry = sway * 0.18;
      tx += Math.abs(sway) * 0.06;
      tz = sway * 0.12;
      // Ambos brazos barren juntos hacia el lado contrario de las caderas, alternando frente/espalda
      tlx = -sway * 0.56 - 0.18;
      trx = -sway * 0.56 + 0.18;
      tly = baseHandY - 0.06 + Math.abs(sway) * 0.12;
      try_ = baseHandY - 0.06 + Math.abs(sway) * 0.12;
      tlz = cross > 0 ? 0.42 : -0.26;
      trz = cross > 0 ? 0.44 : -0.24;
      tlrz = -sway * 0.45;
      trrz = -sway * 0.45;
      autoHandL = 'grip';
      autoHandR = 'grip';
    } else if (state.pose === 'dance_groove') {
      // DEFAULT DANCE (Ritmo Mesón 4 tiempos): aplauso -> golpe izq -> golpe der -> salto doble hype!
      const ph = (t * 1.9) % 4.0;
      const sub = ph % 1.0;
      const hop = Math.sin(sub * Math.PI);
      tby = hop * 0.16;
      tbsy = 0.94 + hop * 0.11;
      tbsx = 1.04 - hop * 0.06;
      tbsz = tbsx;
      if (ph < 1.0) {
        // Tiempo 1: Aplauso rítmico frente al pecho
        const clap = Math.abs(Math.sin(sub * Math.PI * 2));
        tlx = -0.14 - clap * 0.32; trx = 0.14 + clap * 0.32;
        tly = baseHandY + 0.18; try_ = baseHandY + 0.18;
        tlz = 0.48; trz = 0.48;
        tlry = 0.7; trry = -0.7;
        tbrz = Math.sin(sub * Math.PI * 2) * 0.08;
        autoHandL = 'open'; autoHandR = 'open';
      } else if (ph < 2.0) {
        // Tiempo 2: Paso y puño a la izquierda
        tbx = -0.18 * hop; tbrz = 0.14 * hop; tbry = -0.28 * hop;
        tlx = -0.92; tly = baseHandY + 0.38; tlz = 0.42; autoHandL = 'point';
        trx = 0.28; try_ = baseHandY + 0.08; trz = 0.44; autoHandR = 'grip';
        tz = -0.14;
      } else if (ph < 3.0) {
        // Tiempo 3: Paso y puño a la derecha
        tbx = 0.18 * hop; tbrz = -0.14 * hop; tbry = 0.28 * hop;
        trx = 0.92; try_ = baseHandY + 0.38; trz = 0.42; autoHandR = 'point';
        tlx = -0.28; tly = baseHandY + 0.08; tlz = 0.44; autoHandL = 'grip';
        tz = 0.14;
      } else {
        // Tiempo 4: Doble hype arriba!
        tby = hop * 0.28;
        tlx = -0.94; tly = baseHandY + 0.58 + hop * 0.14; tlz = 0.36; autoHandL = 'open';
        trx = 0.94; try_ = baseHandY + 0.58 + hop * 0.14; trz = 0.36; autoHandR = 'open';
        tz = Math.sin(sub * Math.PI * 2) * 0.16;
      }
    } else if (state.pose === 'dance_hype') {
      // HYPE: saltitos rápidos alternando brazos en bomba con energía!
      const b = t * 5.2;
      const cyc = (t * 3.1) % 1.0;
      const arc = Math.sin(cyc * Math.PI);
      tby = arc * 0.26;
      tbrz = Math.sin(b * 0.5) * 0.16;
      tbry = Math.sin(b * 0.5) * 0.22;
      tbsy = cyc < 0.18 || cyc > 0.82 ? 0.88 : 1.0 + arc * 0.10;
      tbsx = 2.0 - tbsy; tbsz = tbsx;
      const pL = Math.sin(b);
      const pR = -pL;
      tlx = -0.82 - pL * 0.14; tly = baseHandY + 0.28 + pL * 0.34; tlz = 0.44;
      trx = 0.82 - pR * 0.14; try_ = baseHandY + 0.28 + pR * 0.34; trz = 0.44;
      tlrz = 0.25 + pL * 0.35; trrz = -0.25 - pR * 0.35;
      tz = Math.sin(b * 0.5) * 0.14;
      autoHandL = 'thumbsup'; autoHandR = 'thumbsup';
    } else if (state.pose === 'dance_robot') {
      // ROBOT: poses cuantizadas a 4 pasos secos con congelado robótico!
      const step = Math.floor(t * 2.8) % 4;
      const pulse = Math.sin(((t * 2.8) % 1) * Math.PI);
      tby = pulse < 0.25 ? 0.04 : 0;
      if (step === 0) {
        ty = -0.34; tz = 0.08; tbry = -0.14;
        tlx = -0.86; tly = baseHandY + 0.48; tlz = 0.32; tlrz = 0.0; autoHandL = 'open';
        trx = 0.72; try_ = baseHandY - 0.04; trz = 0.38; trrz = 0.0; autoHandR = 'point';
      } else if (step === 1) {
        ty = 0.34; tz = -0.08; tbry = 0.14;
        tlx = -0.72; tly = baseHandY - 0.04; tlz = 0.38; autoHandL = 'point';
        trx = 0.86; try_ = baseHandY + 0.48; trz = 0.32; autoHandR = 'open';
      } else if (step === 2) {
        ty = 0; tx = 0.16; tz = 0; tbry = 0;
        tlx = -0.46; tly = baseHandY + 0.28; tlz = 0.56; autoHandL = 'open';
        trx = 0.46; try_ = baseHandY + 0.28; trz = 0.56; autoHandR = 'open';
      } else {
        ty = 0; tx = -0.12; tz = 0.14; tbry = 0;
        tlx = -0.96; tly = baseHandY + 0.24; tlz = 0.22; autoHandL = 'grip';
        trx = 0.96; try_ = baseHandY + 0.24; trz = 0.22; autoHandR = 'grip';
      }
    } else if (state.pose === 'dance_victory') {
      // VICTORIA (L / Cangrejo): saltitos de lado a lado con mano arriba en la frente y otra bombeando!
      const b = t * 4.4;
      const side = Math.sin(b);
      const hop = Math.abs(Math.sin(b));
      tbx = side * 0.18;
      tby = hop * 0.22;
      tbrz = -side * 0.16;
      tbsy = 0.92 + hop * 0.12; tbsx = 2.0 - tbsy; tbsz = tbsx;
      // Mano derecha arriba saludando/L en la frente, izquierda bombeando al ritmo
      trx = 0.44 + side * 0.10; try_ = baseHandY + 0.68 + hop * 0.08; trz = 0.68;
      trrz = -0.18 + side * 0.15; autoHandR = 'point';
      tlx = -0.82 + side * 0.14; tly = baseHandY + 0.10 + (1 - hop) * 0.24; tlz = 0.44;
      tlrz = 0.24; autoHandL = 'open';
      tz = side * 0.18;
    } else if (state.pose === 'hop') {
      const hopFreq = 2.6;
      const cyc = (t * hopFreq) % 1.0;
      const arc = Math.sin(cyc * Math.PI);
      tby = arc * 0.30;
      tbrz = Math.sin(t * hopFreq * Math.PI) * 0.12;
      if (cyc < 0.15 || cyc > 0.85) {
        tbsy = 0.89; tbsx = 1.07; tbsz = 1.07;
      } else {
        tbsy = 1.0 + arc * 0.08; tbsx = 1.0 - arc * 0.045; tbsz = 1.0 - arc * 0.045;
      }
      tx += 0.06 - arc * 0.08;
      tz += tbrz * 0.65;
      if (!holdLeft) { tly = baseHandY + 0.02 + arc * 0.22; tlz = 0.22; tlrz = 0.25 + arc * 0.3; }
      if (!holdRight) { try_ = baseHandY + 0.02 + arc * 0.22; trz = 0.22; trrz = -0.25 - arc * 0.3; }
    } else if (state.pose === 'wave') {
      if (!holdRight) {
        trx = headClearX; try_ = baseHandY + 0.58 * Math.max(0.9, hs) + Math.sin(t * 9) * 0.07; trz = 0.36; trrz = Math.sin(t * 10) * 0.38 - 0.22; autoHandR = 'open';
      } else {
        tlx = -headClearX; tly = baseHandY + 0.58 * Math.max(0.9, hs) + Math.sin(t * 9) * 0.07; tlz = 0.36; tlrz = Math.sin(t * 10) * 0.38 + 0.22; autoHandL = 'open';
      }
      tz += 0.08;
    } else if (state.pose === 'point') {
      const aimX = this.followMouse ? state.mouseX : 0.15;
      const aimY = this.followMouse ? state.mouseY : 0.10;
      if (!holdRight) {
        trx = torsoClearX + 0.06 + aimX * 0.14; try_ = baseHandY + 0.22 + aimY * 0.16 + Math.sin(t * 3.5) * 0.025; trz = 0.48 * Math.max(1, bs);
        trrx = -aimY * 0.35; trry = aimX * 0.45 - 0.12; trrz = -0.05; autoHandR = 'point';
      } else {
        tlx = -(torsoClearX + 0.06) + aimX * 0.14; tly = baseHandY + 0.22 + aimY * 0.16 + Math.sin(t * 3.5) * 0.025; tlz = 0.48 * Math.max(1, bs);
        tlrx = -aimY * 0.35; tlry = aimX * 0.45 + 0.12; tlrz = 0.05; autoHandL = 'point';
      }
    } else if (state.pose === 'thumbsup') {
      if (!holdRight) {
        trx = Math.max(torsoClearX + 0.18, headClearX - 0.14); try_ = baseHandY + 0.18 + Math.sin(t * 4) * 0.025; trz = 0.62 * Math.max(1, hs); trry = -0.22; trrz = -0.10; autoHandR = 'thumbsup';
      } else {
        tlx = -Math.max(torsoClearX + 0.18, headClearX - 0.14); tly = baseHandY + 0.18 + Math.sin(t * 4) * 0.025; tlz = 0.62 * Math.max(1, hs); tlry = 0.22; tlrz = 0.10; autoHandL = 'thumbsup';
      }
      tz -= 0.05;
    } else if (state.pose === 'talk' || talk > 0.12) {
      const amp = Math.max(0.35, talk);
      tx -= amp * 0.09; tz += Math.sin(t * 7) * 0.07 * amp;
      if (!holdLeft) { tlx = baseLX - 0.10; tly = baseHandY + 0.12 + Math.sin(t * 8) * 0.12 * amp; tlz = 0.36 * Math.max(1, bs); autoHandL = 'open'; }
      if (!holdRight) { trx = baseRX + 0.10; try_ = baseHandY + 0.12 + Math.cos(t * 8.5) * 0.12 * amp; trz = 0.36 * Math.max(1, bs); autoHandR = 'open'; }
    } else if (state.pose === 'cheer') {
      tby = Math.abs(Math.sin(t * 6.5)) * 0.20;
      if (!holdLeft) { tlx = -headClearX; tly = baseHandY + 0.66 * Math.max(0.9, hs) + Math.sin(t * 12) * 0.06; tlz = 0.36; autoHandL = 'open'; }
      if (!holdRight) { trx = headClearX; try_ = baseHandY + 0.66 * Math.max(0.9, hs) + Math.cos(t * 12) * 0.06; trz = 0.36; autoHandR = 'open'; }
      tz += Math.sin(t * 6.5) * 0.09;
    } else if (state.pose === 'think') {
      tx += 0.08; ty -= 0.14; tz += 0.11;
      if (!holdRight) {
        trx = 0.26; try_ = baseHandY + 0.34; trz = 0.72; trrx = 0.22; trry = -0.35; trrz = 0.32; autoHandR = 'point';
      } else {
        tlx = -0.26; tly = baseHandY + 0.34; tlz = 0.72; tlrx = 0.22; tlry = 0.35; tlrz = -0.32; autoHandL = 'point';
      }
    }

    const lerp = (a, b, f) => a + (b - a) * f;
    const smoothstep = (e0, e1, x) => {
      const u = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
      return u * u * (3 - 2 * u);
    };

    let sipMode = 0;
    if (isSipping) {
      const up = smoothstep(0.0, 0.55, sipElapsed);
      const down = 1.0 - smoothstep(2.55, this.MATE_SIP_DUR, sipElapsed);
      const lift = up * down;
      const sipWave = Math.sin(sipElapsed * 10) * 0.010;
      if (sipElapsed >= 0.55 && sipElapsed < 2.20) sipMode = 1;
      else if (sipElapsed >= 2.20 && sipElapsed < 3.00) sipMode = 2;

      tx = lerp(tx, 0.06 + (sipMode === 2 ? Math.sin((sipElapsed - 2.20) * 8) * 0.06 : 0), lift);
      ty = lerp(ty, 0, lift);
      tz = lerp(tz, state.mateHand === 'left' ? 0.04 : -0.04, lift);

      this.bodyPivot.updateMatrixWorld(true);
      const mouthWorld = new THREE.Vector3();
      this.mouthAnchor.getWorldPosition(mouthWorld);
      const mouthLocal = this.bodyPivot.worldToLocal(mouthWorld.clone());

      const activePivot = state.mateHand === 'left' ? this.handLPivot : this.handRPivot;
      const tipWorld = new THREE.Vector3();
      this.bombillaTip.getWorldPosition(tipWorld);
      const pivotWorld = new THREE.Vector3();
      activePivot.getWorldPosition(pivotWorld);
      const tipOffset = tipWorld.sub(pivotWorld);

      const sipHandX = mouthLocal.x - tipOffset.x;
      const sipHandY = mouthLocal.y - tipOffset.y - 0.006 + sipWave;
      const sipHandZ = Math.max(0.68, mouthLocal.z - tipOffset.z + 0.018);

      if (state.mateHand === 'left') {
        tlx = lerp(tlx, sipHandX, lift); tly = lerp(tly, sipHandY, lift); tlz = lerp(tlz, sipHandZ, lift);
        tlrx = lerp(tlrx, 0.06, lift); tlry = lerp(tlry, 0.16, lift); tlrz = lerp(tlrz, -0.08, lift);
        autoHandL = 'grip';
      } else {
        trx = lerp(trx, sipHandX, lift); try_ = lerp(try_, sipHandY, lift); trz = lerp(trz, sipHandZ, lift);
        trrx = lerp(trrx, 0.06, lift); trry = lerp(trry, -0.16, lift); trrz = lerp(trrz, 0.08, lift);
        autoHandR = 'grip';
      }
    }

    let isSigning = false;
    let signLookX = 0;
    let signLookY = 0;
    if (this.signAnim) {
      const sElap = t - this.signAnim.start;
      const totalDur = this.signAnim.drawDur + this.signAnim.holdDur;
      if (sElap < totalDur) {
        isSigning = true;
        this.sigBoard3D.visible = true;
        this.markerHolderR.visible = true;
        const prog = Math.min(1, sElap / this.signAnim.drawDur);
        const idx = Math.min(this.signAnim.pts.length - 1, Math.floor(prog * this.signAnim.pts.length));
        this._drawSigBoardFrame(this.signAnim.pts, idx, this.signAnim.code);

        const pt = this.signAnim.pts[idx];
        // Coordenadas exactas del trazo sobre la superficie FRONTAL del tablero inclinado (sigBoard3D 1.36 x 0.50)
        const localX = ((28 + pt.nx * (512 - 56)) / 512 - 0.5) * 1.36;
        const localY = (0.5 - (24 + pt.ny * (192 - 74)) / 192) * 0.50;
        this.sigBoard3D.updateMatrixWorld(true);
        const targetWorld = new THREE.Vector3(localX, localY, 0.025);
        this.sigBoard3D.localToWorld(targetWorld);
        const targetLocal = this.bodyPivot.worldToLocal(targetWorld.clone());

        // Offset real desde handRPivot hasta la punta roja del plumón (markerTip)
        this.bodyPivot.updateMatrixWorld(true);
        const tipW = new THREE.Vector3();
        this.markerTip.getWorldPosition(tipW);
        const pivW = new THREE.Vector3();
        this.handRPivot.getWorldPosition(pivW);
        const tipOff = tipW.sub(pivW);

        if (prog < 1) {
          trx = targetLocal.x - tipOff.x;
          try_ = targetLocal.y - tipOff.y;
          trz = Math.max(0.74, targetLocal.z - tipOff.z);
          trrx = 0.06; trry = -0.08; trrz = -0.08; autoHandR = 'grip';
          tx = 0.24; ty = localX * 0.36; tz = -localX * 0.08;
          signLookX = localX * 0.9; signLookY = -0.58;
        } else {
          trx = 0.86; try_ = 0.72; trz = 0.74;
          trrx = -0.15; trry = -0.25; trrz = -0.22; autoHandR = 'grip';
          tx = -0.02; ty = 0; tz = 0.05;
          sipMode = 2;
        }
      } else {
        this.signAnim = null;
        this.sigBoard3D.visible = false;
        this.markerHolderR.visible = false;
      }
    } else {
      this.sigBoard3D.visible = false;
      this.markerHolderR.visible = false;
    }

    this._setHandVisual('L', autoHandL);
    this._setHandVisual('R', isSigning ? 'grip' : autoHandR);

    if (!(isSipping && state.mateHand === 'left')) {
      [tlx, tly, tlz] = this._enforceHandClearance(tlx, tly, tlz, -1, holdLeft);
    }
    if (!(isSipping && state.mateHand === 'right') && !isSigning) {
      [trx, try_, trz] = this._enforceHandClearance(trx, try_, trz, 1, holdRight);
    }

    const cur = this.cur;
    const isRobot = state.pose === 'dance_robot';
    const sm = isSigning ? 0.38 : (isRobot ? 0.45 : (isDance ? 0.26 : 0.14));
    cur.hx = lerp(cur.hx, tx, isRobot ? 0.45 : 0.15); cur.hy = lerp(cur.hy, ty, isRobot ? 0.45 : 0.15); cur.hz = lerp(cur.hz, tz, isRobot ? 0.45 : 0.15);
    cur.bx = lerp(cur.bx || 0, tbx, 0.24);
    cur.by = lerp(cur.by, tby, 0.24); cur.brz = lerp(cur.brz, tbrz, 0.22); cur.bry = lerp(cur.bry || 0, tbry, 0.22);
    cur.bsx = lerp(cur.bsx, tbsx, 0.28); cur.bsy = lerp(cur.bsy, tbsy, 0.28); cur.bsz = lerp(cur.bsz, tbsz, 0.28);
    cur.lx = lerp(cur.lx, tlx, sm); cur.ly = lerp(cur.ly, tly, sm); cur.lz = lerp(cur.lz, tlz, sm);
    cur.lrx = lerp(cur.lrx, tlrx, sm); cur.lry = lerp(cur.lry, tlry, sm); cur.lrz = lerp(cur.lrz, tlrz, sm);
    cur.rx = lerp(cur.rx, trx, sm); cur.ry = lerp(cur.ry, try_, sm); cur.rz = lerp(cur.rz, trz, sm);
    cur.rrx = lerp(cur.rrx, trrx, sm); cur.rry = lerp(cur.rry, trry, sm); cur.rrz = lerp(cur.rrz, trrz, sm);

    this.bodyPivot.position.set(cur.bx, cur.by, 0);
    this.bodyPivot.rotation.set(0, cur.bry, cur.brz);
    this.bodyPivot.scale.set(cur.bsx, cur.bsy, cur.bsz);
    const shScale = Math.max(0.55, 1.0 - Math.max(0, cur.by) * 1.1);
    this.shadowMesh.position.x = cur.bx;
    this.shadowMesh.scale.setScalar(shScale);
    this.shadowMesh.material.opacity = 0.11 * shScale;

    this.headPivot.rotation.set(cur.hx, cur.hy, cur.hz);
    this.handLPivot.position.set(cur.lx, cur.ly, cur.lz);
    this.handLPivot.rotation.set(cur.lrx, cur.lry, cur.lrz);
    this.handRPivot.position.set(cur.rx, cur.ry, cur.rz);
    this.handRPivot.rotation.set(cur.rrx, cur.rry, cur.rrz);

    const blink = t % 3.8 > 3.66;
    const lookX = isSigning ? signLookX : (isSipping ? (state.mateHand === 'left' ? -0.3 : 0.3) : (this.followMouse ? state.mouseX : 0));
    const lookY = isSigning ? signLookY : (isSipping ? -0.45 : (this.followMouse ? state.mouseY : 0));
    this._drawFace(blink, talk, lookX, lookY, t, sipMode);

    // Mostrar cejas flotantes SOLO cuando la cara mira hacia la cámara (nunca se ven desde la espalda!)
    this.headPivot.updateMatrixWorld(true);
    const headPosW = new THREE.Vector3();
    const headFwdW = new THREE.Vector3(0, 0, 1);
    this.headPivot.getWorldPosition(headPosW);
    headFwdW.applyQuaternion(this.headPivot.getWorldQuaternion(new THREE.Quaternion())).normalize();
    const toCam = this.camera.position.clone().sub(headPosW).normalize();
    this.browPlane.visible = headFwdW.dot(toCam) > 0.22;

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    this.disableMic();
    if (this._rafId) cancelAnimationFrame(this._rafId);
    window.removeEventListener('mousemove', this._onMouseMove);
    window.removeEventListener('resize', this._onResize);
    if (this._ro) this._ro.disconnect();
    this.controls.dispose();
    this.renderer.dispose();
  }
}

if (typeof window !== 'undefined') {
  window.PalMaestroChavalito = {
    ChavalitoEngine,
    JERSEY_DB,
    JERSEY_MAP,
    DEFAULT_AVATAR_CONFIG,
    computeSigCode,
    drawSignatureOnCtx,
  };
}
