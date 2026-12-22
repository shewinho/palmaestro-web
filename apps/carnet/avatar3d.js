import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js';

export const AVATAR_DEFAULTS = {
  skin: '#F6C79F',
  hair: 'chasquilla',
  hairColor: '#241B18',
  eyes: 'classic',
  mouth: 'smile',
  beard: 'none',
  glasses: 'none',
  hat: 'helmet_yellow',
  outfit: 'vest',
  outfitColor: '#1C2754',
  prop: 'mate',
  bg: 'notebook'
};

export const AVATAR_OPTIONS = {
  skins: [
    { id: '#FCE0C6', name: 'Claro' },
    { id: '#F6C79F', name: 'Trigueño claro' },
    { id: '#E3A778', name: 'Trigueño' },
    { id: '#C68452', name: 'Moreno' },
    { id: '#8D5534', name: 'Oscuro' },
    { id: '#5D3520', name: 'Ébano' },
    { id: '#A7F3D0', name: 'Menta Toon' },
    { id: '#BAE6FD', name: 'Celeste Toon' }
  ],
  hairColors: [
    { id: '#1F1A17', name: 'Negro' },
    { id: '#5C3A21', name: 'Castaño' },
    { id: '#A16207', name: 'Castaño claro' },
    { id: '#EAB308', name: 'Rubio' },
    { id: '#C2410C', name: 'Colorín' },
    { id: '#94A3B8', name: 'Canoso' },
    { id: '#DC2626', name: 'Rojo' },
    { id: '#2563EB', name: 'Azul' },
    { id: '#9333EA', name: 'Morado' },
    { id: '#16A34A', name: 'Verde' }
  ],
  outfitColors: [
    { id: '#1C2754', name: 'Azul Mesón' },
    { id: '#C92325', name: 'Rojo Prensa' },
    { id: '#FFD000', name: 'Amarillo Obra' },
    { id: '#22C55E', name: 'Verde Taller' },
    { id: '#38BDF8', name: 'Celeste' },
    { id: '#1F2536', name: 'Grafito' },
    { id: '#F97316', name: 'Naranja' },
    { id: '#FFF8EE', name: 'Crema' }
  ],
  hairs: [
    { id: 'chasquilla', label: 'Chasquilla' },
    { id: 'short', label: 'Corto clásico' },
    { id: 'curly', label: 'Rulitos' },
    { id: 'spiky', label: 'Chascón' },
    { id: 'bun', label: 'Moño alto' },
    { id: 'bob', label: 'Melena' },
    { id: 'ponytail', label: 'Cola' },
    { id: 'bald', label: 'Pelado brillo' }
  ],
  eyes: [
    { id: 'classic', label: 'Clásicos' },
    { id: 'happy', label: 'Felices' },
    { id: 'skeptic', label: 'Ceja alzada' },
    { id: 'stars', label: 'Estrellitas' },
    { id: 'big', label: 'Ojazos' },
    { id: 'wink', label: 'Guiño' },
    { id: 'chill', label: 'Relajado' },
    { id: 'tired', label: 'Trasnoche' }
  ],
  mouths: [
    { id: 'smile', label: 'Sonrisa' },
    { id: 'grin', label: 'Dientes Toon' },
    { id: 'laugh', label: 'Carcajada' },
    { id: 'smirk', label: 'Pícaro' },
    { id: 'tongue', label: 'Lengua' },
    { id: 'whistle', label: 'Silbando' },
    { id: 'serious', label: 'Serio obra' },
    { id: 'cat', label: 'Gato :3' }
  ],
  beards: [
    { id: 'none', label: 'Sin barba' },
    { id: 'mustache', label: 'Bigote' },
    { id: 'goatee', label: 'Candado' },
    { id: 'fullbeard', label: 'Barba full' },
    { id: 'stubble', label: '3 días' }
  ],
  glasses: [
    { id: 'none', label: 'Sin lentes' },
    { id: 'safety', label: 'Antiparras' },
    { id: 'round', label: 'Redondos' },
    { id: 'square', label: 'Arquitecto' },
    { id: 'shades', label: 'De sol' },
    { id: 'half', label: 'Lectura' }
  ],
  hats: [
    { id: 'none', label: 'Sin gorro' },
    { id: 'helmet_yellow', label: 'Casco Amarillo' },
    { id: 'helmet_white', label: 'Casco Jefe' },
    { id: 'cap', label: 'Jockey PM' },
    { id: 'beanie', label: 'Gorro lana' },
    { id: 'pencil_ear', label: 'Lápiz oreja' }
  ],
  outfits: [
    { id: 'vest', label: 'Chaleco Obra' },
    { id: 'overalls', label: 'Overol' },
    { id: 'tee', label: 'Polera Mesón' },
    { id: 'hoodie', label: 'Polerón' },
    { id: 'flannel', label: 'Leñadora' },
    { id: 'apron', label: 'Delantal' }
  ],
  props: [
    { id: 'none', label: 'Sin objeto' },
    { id: 'mate', label: 'Mate Chile' },
    { id: 'tape', label: 'Huincha' },
    { id: 'hammer', label: 'Martillo' },
    { id: 'pencil', label: 'Lápiz Gigante' },
    { id: 'coffee', label: 'Taza Café' }
  ],
  bgs: [
    { id: 'notebook', label: 'Cuaderno', color: '#FFF8EE', grid: '#D6E4F0' },
    { id: 'blueprint', label: 'Plano Azul', color: '#1C2754', grid: 'rgba(56,189,248,0.22)' },
    { id: 'yellow', label: 'Obra', color: '#FFF2B8', grid: 'rgba(31,37,54,0.1)' },
    { id: 'sky', label: 'Celeste', color: '#D4F2FF', grid: 'rgba(28,39,84,0.1)' },
    { id: 'red', label: 'Prensa', color: '#FADCD9', grid: 'rgba(201,35,37,0.12)' },
    { id: 'mint', label: 'Taller', color: '#DCFCE7', grid: 'rgba(22,101,52,0.12)' }
  ]
};

const INK_COLOR = 0x181c28;

function makeToonGradient() {
  const data = new Uint8Array([
    155, 155, 155, 255,
    218, 218, 218, 255,
    255, 255, 255, 255
  ]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

/* Textura estilo Paint dibujada a mano para la cara (ojos, cejas, mejillas, boca y barba pintada) */
function drawPaintFaceTexture(cfg, blinking) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Fondo piel con textura ligera tipo pincel Paint
  ctx.fillStyle = cfg.skin || '#F6C79F';
  ctx.fillRect(0, 0, 512, 512);

  // Sutil sombreado Paint en bordes
  ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
  ctx.fillRect(0, 0, 512, 34);
  ctx.fillRect(0, 468, 512, 44);

  // Barba de 3 días pintada (antes de boca)
  if (cfg.beard === 'stubble') {
    ctx.fillStyle = 'rgba(31, 37, 54, 0.22)';
    for (let y = 315; y < 445; y += 11) {
      for (let x = 135; x < 380; x += 13) {
        const dx = (x - 256) / 130;
        const dy = (y - 360) / 90;
        if (dx * dx + dy * dy < 0.95) {
          ctx.beginPath();
          ctx.arc(x + ((y * 7) % 5), y + ((x * 3) % 4), 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  // Mejillas rosadas Paint (estilo Cartoon Network)
  ctx.fillStyle = 'rgba(239, 98, 108, 0.28)';
  ctx.beginPath();
  ctx.ellipse(134, 286, 30, 17, -0.1, 0, Math.PI * 2);
  ctx.ellipse(378, 286, 30, 17, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Naricita estilo Paint
  ctx.strokeStyle = '#181C28';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(256, 236);
  ctx.quadraticCurveTo(272, 266, 250, 276);
  ctx.stroke();

  // Ojos (con parpadeo real!)
  const drawEye = (cx, cy, isRight) => {
    ctx.strokeStyle = '#181C28';
    ctx.fillStyle = '#181C28';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';

    if (blinking) {
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy);
      ctx.quadraticCurveTo(cx, cy + 12, cx + 28, cy);
      ctx.stroke();
      return;
    }

    switch (cfg.eyes) {
      case 'happy':
        ctx.beginPath();
        ctx.arc(cx, cy + 10, 26, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
        break;
      case 'wink':
        if (isRight) {
          ctx.beginPath();
          ctx.moveTo(cx - 26, cy - 8);
          ctx.lineTo(cx + 16, cy + 2);
          ctx.lineTo(cx - 24, cy + 14);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.ellipse(cx, cy, 28, 34, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#181C28';
          ctx.beginPath();
          ctx.arc(cx + 4, cy + 2, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(cx + 9, cy - 5, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case 'stars':
        ctx.fillStyle = '#FFD000';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 32 : 14;
          const a = (i * Math.PI) / 5 - Math.PI / 2;
          const px = cx + Math.cos(a) * r;
          const py = cy + Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 7;
        ctx.stroke();
        break;
      case 'big':
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(cx, cy, 35, 42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#181C28';
        ctx.beginPath();
        ctx.arc(cx, cy + 4, 21, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx + 8, cy - 8, 8, 0, Math.PI * 2);
        ctx.arc(cx - 8, cy + 10, 4, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'chill':
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, 27, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#181C28';
        ctx.beginPath();
        ctx.arc(cx, cy + 10, 10, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'tired':
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(cx, cy, 28, 28, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#181C28';
        ctx.beginPath();
        ctx.arc(cx, cy + 4, 9, 0, Math.PI * 2);
        ctx.fill();
        // Ojera Paint
        ctx.strokeStyle = 'rgba(31,37,54,0.5)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy + 12, 26, 0.2 * Math.PI, 0.8 * Math.PI);
        ctx.stroke();
        break;
      case 'skeptic':
      case 'classic':
      default:
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(cx, cy, 28, 34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#181C28';
        ctx.beginPath();
        ctx.arc(cx + (isRight ? -3 : 3), cy + 2, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx + 6, cy - 6, 5.5, 0, Math.PI * 2);
        ctx.fill();
        break;
    }

    // Cejas expresivas
    ctx.strokeStyle = cfg.hairColor || '#181C28';
    ctx.lineWidth = 11;
    ctx.beginPath();
    if (cfg.eyes === 'skeptic') {
      if (!isRight) {
        ctx.moveTo(cx - 26, cy - 48);
        ctx.quadraticCurveTo(cx, cy - 66, cx + 26, cy - 46);
      } else {
        ctx.moveTo(cx - 26, cy - 38);
        ctx.lineTo(cx + 26, cy - 42);
      }
    } else {
      ctx.moveTo(cx - 24, cy - 46);
      ctx.quadraticCurveTo(cx, cy - 56, cx + 24, cy - 46);
    }
    ctx.stroke();
  };

  drawEye(180, 212, false);
  drawEye(332, 212, true);

  // Bocas estilo Cartoon Network / Paint
  ctx.strokeStyle = '#181C28';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (cfg.mouth) {
    case 'grin':
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(188, 326);
      ctx.quadraticCurveTo(256, 332, 324, 326);
      ctx.quadraticCurveTo(316, 386, 256, 386);
      ctx.quadraticCurveTo(196, 386, 188, 326);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(222, 330); ctx.lineTo(222, 378);
      ctx.moveTo(256, 331); ctx.lineTo(256, 384);
      ctx.moveTo(290, 330); ctx.lineTo(290, 378);
      ctx.stroke();
      break;
    case 'laugh':
      ctx.fillStyle = '#991B1B';
      ctx.beginPath();
      ctx.moveTo(186, 322);
      ctx.lineTo(326, 322);
      ctx.quadraticCurveTo(316, 396, 256, 396);
      ctx.quadraticCurveTo(196, 396, 186, 322);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.ellipse(256, 376, 34, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'smirk':
      ctx.beginPath();
      ctx.moveTo(206, 344);
      ctx.quadraticCurveTo(268, 356, 314, 322);
      ctx.stroke();
      break;
    case 'tongue':
      ctx.beginPath();
      ctx.moveTo(196, 334);
      ctx.quadraticCurveTo(256, 366, 316, 334);
      ctx.stroke();
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.moveTo(240, 348);
      ctx.quadraticCurveTo(264, 404, 294, 376);
      ctx.quadraticCurveTo(304, 354, 286, 342);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    case 'whistle':
      ctx.fillStyle = '#991B1B';
      ctx.beginPath();
      ctx.ellipse(258, 348, 22, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case 'serious':
      ctx.beginPath();
      ctx.moveTo(208, 348);
      ctx.lineTo(304, 344);
      ctx.stroke();
      break;
    case 'cat':
      ctx.beginPath();
      ctx.moveTo(212, 340);
      ctx.quadraticCurveTo(234, 366, 256, 338);
      ctx.quadraticCurveTo(278, 366, 300, 340);
      ctx.stroke();
      break;
    case 'smile':
    default:
      ctx.beginPath();
      ctx.moveTo(196, 330);
      ctx.quadraticCurveTo(256, 378, 316, 330);
      ctx.stroke();
      break;
  }

  // Brillo Paint en calva si aplica
  if (cfg.hair === 'bald') {
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(165, 96, 26, Math.PI * 1.1, Math.PI * 1.65);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/* Textura pintada estilo Paint para la polera / camisa / chaleco */
function drawOutfitTexture(cfg) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (cfg.outfit === 'vest') {
    ctx.fillStyle = '#D9F91B';
    ctx.fillRect(0, 0, 256, 256);
    // Bandas reflectantes
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(0, 145, 256, 28);
    ctx.fillRect(0, 194, 256, 26);
    ctx.fillRect(36, 0, 28, 256);
    ctx.fillRect(192, 0, 28, 256);
    // Cierre negro al centro
    ctx.strokeStyle = '#181C28';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, 256);
    ctx.stroke();
  } else if (cfg.outfit === 'overalls') {
    ctx.fillStyle = cfg.outfitColor || '#FFF8EE';
    ctx.fillRect(0, 0, 256, 256);
    // Pechera mezclilla
    ctx.fillStyle = '#2563EB';
    ctx.fillRect(28, 72, 200, 184);
    ctx.fillRect(42, 0, 34, 90);
    ctx.fillRect(180, 0, 34, 90);
    ctx.strokeStyle = '#181C28';
    ctx.lineWidth = 7;
    ctx.strokeRect(28, 72, 200, 184);
    ctx.strokeRect(78, 122, 100, 74);
    // Botones amarillos
    ctx.fillStyle = '#FFD000';
    ctx.beginPath();
    ctx.arc(59, 86, 12, 0, Math.PI * 2);
    ctx.arc(197, 86, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (cfg.outfit === 'flannel') {
    ctx.fillStyle = cfg.outfitColor || '#C92325';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = 'rgba(24, 28, 40, 0.45)';
    for (let i = 0; i < 256; i += 48) {
      ctx.fillRect(i, 0, 18, 256);
      ctx.fillRect(0, i, 256, 18);
    }
    ctx.strokeStyle = '#FFF8EE';
    ctx.lineWidth = 4;
    for (let i = 26; i < 256; i += 48) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
    }
  } else if (cfg.outfit === 'apron') {
    ctx.fillStyle = '#FFF8EE';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#92400E';
    ctx.fillRect(36, 48, 184, 208);
    ctx.strokeStyle = '#181C28';
    ctx.lineWidth = 7;
    ctx.strokeRect(36, 48, 184, 208);
    ctx.fillStyle = '#B45309';
    ctx.fillRect(62, 136, 132, 74);
    ctx.strokeRect(62, 136, 132, 74);
  } else if (cfg.outfit === 'hoodie') {
    ctx.fillStyle = cfg.outfitColor || '#1C2754';
    ctx.fillRect(0, 0, 256, 256);
    // Cordones y bolsillo canguro
    ctx.strokeStyle = '#FFF8EE';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(104, 14); ctx.lineTo(100, 96);
    ctx.moveTo(152, 14); ctx.lineTo(156, 96);
    ctx.stroke();
    ctx.strokeStyle = '#181C28';
    ctx.lineWidth = 6;
    ctx.strokeRect(56, 152, 144, 72);
  } else {
    // Polera Mesón con sello PM
    ctx.fillStyle = cfg.outfitColor || '#1C2754';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#FFD000';
    ctx.strokeStyle = '#181C28';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.roundRect(74, 72, 108, 76, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#181C28';
    ctx.font = '900 42px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PM', 128, 112);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export class PaintToonAvatar3D {
  constructor(container, initialConfig = {}) {
    this.container = container;
    this.config = Object.assign({}, AVATAR_DEFAULTS, initialConfig);
    this.gradientMap = makeToonGradient();
    this.outlineMat = new THREE.MeshBasicMaterial({ color: INK_COLOR, side: THREE.BackSide });

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
    this.camera.position.set(0, 0.52, 6.25);
    this.camera.lookAt(0, 0.32, 0);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.container.innerHTML = '';
    this.container.appendChild(this.renderer.domElement);

    // Iluminación limpia de estudio toon
    const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.05);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 1.35);
    key.position.set(3.2, 4.6, 5.4);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x38bdf8, 0.45);
    rim.position.set(-4, 2.2, -3.5);
    this.scene.add(rim);

    // Raíz del personaje
    this.rig = new THREE.Group();
    this.scene.add(this.rig);

    this.targetRotY = 0;
    this.currentRotY = -0.18;
    this.popScale = 1;
    this.popVel = 0;
    this.isDragging = false;
    this.lastX = 0;
    this.blinkTimer = 0;
    this.isBlinking = false;
    this.faceMat = null;
    this.disposed = false;

    this._bindPointer();
    this._resize();
    window.addEventListener('resize', this._onResize = () => this._resize());
    this.rebuild(false);
    this._animate();
  }

  _toonMat(color, extra = {}) {
    return new THREE.MeshToonMaterial(Object.assign({
      color,
      gradientMap: this.gradientMap
    }, extra));
  }

  /* Crea malla + contorno negro tipo dibujo en Paint (Inverted Hull) */
  _outlined(geometry, material, scaleOutline = 1.055) {
    const group = new THREE.Group();
    const mesh = new THREE.Mesh(geometry, material);
    const outline = new THREE.Mesh(geometry, this.outlineMat);
    outline.scale.setScalar(scaleOutline);
    group.add(mesh, outline);
    group.userData.mainMesh = mesh;
    return group;
  }

  _bindPointer() {
    const el = this.renderer.domElement;
    el.style.cursor = 'grab';
    el.style.touchAction = 'pan-y';

    const onDown = (x) => {
      this.isDragging = true;
      this.lastX = x;
      el.style.cursor = 'grabbing';
    };
    const onMove = (x) => {
      if (!this.isDragging) return;
      const dx = x - this.lastX;
      this.lastX = x;
      this.targetRotY += dx * 0.013;
    };
    const onUp = () => {
      this.isDragging = false;
      el.style.cursor = 'grab';
    };

    el.addEventListener('mousedown', (e) => onDown(e.clientX));
    window.addEventListener('mousemove', (e) => onMove(e.clientX));
    window.addEventListener('mouseup', onUp);

    el.addEventListener('touchstart', (e) => {
      if (e.touches[0]) onDown(e.touches[0].clientX);
    }, { passive: true });
    el.addEventListener('touchmove', (e) => {
      if (e.touches[0]) onMove(e.touches[0].clientX);
    }, { passive: true });
    el.addEventListener('touchend', onUp, { passive: true });
  }

  _resize() {
    if (!this.container) return;
    const w = Math.max(240, this.container.clientWidth || 340);
    const h = Math.max(240, this.container.clientHeight || 340);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  updateConfig(patch, bounce = true) {
    Object.assign(this.config, patch);
    this.rebuild(bounce);
  }

  setConfig(nextCfg, bounce = true) {
    this.config = Object.assign({}, AVATAR_DEFAULTS, nextCfg);
    this.rebuild(bounce);
  }

  resetRotation() {
    this.targetRotY = 0;
  }

  rebuild(bounce = true) {
    while (this.rig.children.length) {
      const ch = this.rig.children[0];
      this.rig.remove(ch);
    }

    const cfg = this.config;
    const skinMat = this._toonMat(cfg.skin);
    const hairMat = this._toonMat(cfg.hairColor);
    const outfitTex = drawOutfitTexture(cfg);
    const outfitFrontMat = this._toonMat(0xffffff, { map: outfitTex });
    const outfitBaseColor = cfg.outfit === 'vest' ? '#D9F91B' : (cfg.outfit === 'overalls' ? '#2563EB' : (cfg.outfit === 'apron' ? '#FFF8EE' : cfg.outfitColor));
    const outfitSideMat = this._toonMat(outfitBaseColor);

    // 1. CABEZA ESTILO TOONIX (cubo suavizado gordo con cara Paint en el frente)
    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, 0.96, 0);
    this.rig.add(this.headGroup);

    const headGeo = new THREE.BoxGeometry(1.34, 1.22, 1.24, 6, 6, 6);
    // Redondeo suave estilo juguete / Toonix
    const pos = headGeo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const len = v.length();
      const spherePos = v.clone().normalize().multiplyScalar(0.84);
      v.lerp(spherePos, 0.34);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    headGeo.computeVertexNormals();

    this.faceMat = this._toonMat(0xffffff, { map: drawPaintFaceTexture(cfg, false) });
    const headMats = [skinMat, skinMat, skinMat, skinMat, this.faceMat, skinMat];
    const headMesh = new THREE.Mesh(headGeo, headMats);
    const headOutline = new THREE.Mesh(headGeo, this.outlineMat);
    headOutline.scale.setScalar(1.045);
    this.headGroup.add(headMesh, headOutline);

    // Orejitas redondas
    const earGeo = new THREE.SphereGeometry(0.16, 12, 12);
    const earL = this._outlined(earGeo, skinMat, 1.15);
    earL.position.set(-0.71, -0.02, 0.02);
    const earR = this._outlined(earGeo, skinMat, 1.15);
    earR.position.set(0.71, -0.02, 0.02);
    this.headGroup.add(earL, earR);

    // 2. PELO 3D (se acomoda debajo si lleva casco, jockey o gorro)
    this._buildHair(hairMat, cfg.hair, cfg.hat);

    // 3. BARBA / BIGOTE 3D
    this._buildBeard(hairMat, cfg.beard);

    // 4. LENTES 3D
    this._buildGlasses(cfg.glasses);

    // 5. GORRO / CASCO / LÁPIZ EN LA OREJA
    this._buildHat(cfg.hat);

    // 6. CUERPO / TORSO CHIBI
    const bodyGroup = new THREE.Group();
    bodyGroup.position.set(0, -0.14, 0);
    this.rig.add(bodyGroup);

    const torsoGeo = new THREE.BoxGeometry(0.98, 0.94, 0.72, 4, 4, 4);
    const torsoMats = [outfitSideMat, outfitSideMat, outfitSideMat, outfitSideMat, outfitFrontMat, outfitSideMat];
    const torsoMesh = new THREE.Mesh(torsoGeo, torsoMats);
    const torsoOutline = new THREE.Mesh(torsoGeo, this.outlineMat);
    torsoOutline.scale.setScalar(1.06);
    bodyGroup.add(torsoMesh, torsoOutline);

    // Brazos cortos Toon
    const armGeo = new THREE.CapsuleGeometry(0.15, 0.44, 6, 10);
    this.armL = this._outlined(armGeo, outfitSideMat, 1.14);
    this.armL.position.set(-0.66, 0.02, 0.04);
    this.armL.rotation.z = 0.28;
    const handGeo = new THREE.SphereGeometry(0.14, 10, 10);
    const handL = this._outlined(handGeo, skinMat, 1.16);
    handL.position.set(0, -0.32, 0);
    this.armL.add(handL);
    bodyGroup.add(this.armL);

    this.armR = this._outlined(armGeo, outfitSideMat, 1.14);
    this.armR.position.set(0.66, 0.04, 0.08);
    this.armR.rotation.z = cfg.prop !== 'none' ? -0.58 : -0.28;
    this.armR.rotation.x = cfg.prop !== 'none' ? -0.42 : 0;
    const handR = this._outlined(handGeo, skinMat, 1.16);
    handR.position.set(0, -0.32, 0);
    this.armR.add(handR);
    bodyGroup.add(this.armR);

    // Piernitas + zapatos de obra
    const legGeo = new THREE.CapsuleGeometry(0.16, 0.28, 6, 10);
    const pantsMat = this._toonMat('#1E293B');
    const shoeMat = this._toonMat('#8D4B26');
    const legL = this._outlined(legGeo, pantsMat, 1.13);
    legL.position.set(-0.26, -0.64, 0);
    const legR = this._outlined(legGeo, pantsMat, 1.13);
    legR.position.set(0.26, -0.64, 0);
    const shoeGeo = new THREE.BoxGeometry(0.32, 0.2, 0.48);
    const shoeL = this._outlined(shoeGeo, shoeMat, 1.11);
    shoeL.position.set(-0.26, -0.9, 0.08);
    const shoeR = this._outlined(shoeGeo, shoeMat, 1.11);
    shoeR.position.set(0.26, -0.9, 0.08);
    bodyGroup.add(legL, legR, shoeL, shoeR);

    // 7. ACCESORIO EN LA MANO (Mate, Huincha, Martillo, Lápiz, Café)
    if (cfg.prop && cfg.prop !== 'none') {
      this._buildProp(cfg.prop, handR);
    }

    // Sombra suave en el suelo
    const shadowGeo = new THREE.CircleGeometry(0.86, 24);
    const shadowMat = new THREE.MeshBasicMaterial({ color: 0x181c28, transparent: true, opacity: 0.16 });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -1.16, 0);
    this.rig.add(shadow);

    if (bounce) {
      this.popScale = 0.88;
      this.popVel = 0.095;
    }
  }

  _buildHair(hairMat, style, hatStyle) {
    if (style === 'bald') return;
    const g = new THREE.Group();
    this.headGroup.add(g);
    const hasCoveringHat = ['helmet_yellow', 'helmet_white', 'cap', 'beanie'].includes(hatStyle);

    // Parte trasera del pelo (siempre visible por debajo del casco)
    const backGeo = new THREE.BoxGeometry(1.36, 0.78, 0.24);
    const back = this._outlined(backGeo, hairMat, 1.07);
    back.position.set(0, 0.04, -0.56);
    g.add(back);

    if (style === 'bob') {
      const sideGeo = new THREE.BoxGeometry(0.24, 0.96, 0.88);
      const sL = this._outlined(sideGeo, hairMat, 1.09);
      sL.position.set(-0.72, -0.1, -0.05);
      const sR = this._outlined(sideGeo, hairMat, 1.09);
      sR.position.set(0.72, -0.1, -0.05);
      g.add(sL, sR);
    } else if (style === 'ponytail') {
      const tailGeo = new THREE.CapsuleGeometry(0.21, 0.58, 6, 10);
      const tail = this._outlined(tailGeo, hairMat, 1.11);
      tail.position.set(0, 0.14, -0.84);
      tail.rotation.x = 0.44;
      g.add(tail);
    }

    // Si tiene casco/jockey/gorro, no dibujamos la masa superior ni puntas para evitar solapamientos
    if (hasCoveringHat) return;

    // Base de pelo superior
    const capGeo = new THREE.BoxGeometry(1.4, 0.36, 1.3);
    const cap = this._outlined(capGeo, hairMat, 1.06);
    cap.position.set(0, 0.54, -0.02);
    g.add(cap);

    if (style === 'chasquilla') {
      const tuftGeo = new THREE.ConeGeometry(0.23, 0.52, 6);
      [-0.3, 0, 0.32].forEach((x, idx) => {
        const t = this._outlined(tuftGeo, hairMat, 1.12);
        t.position.set(x, 0.66, 0.5);
        t.rotation.x = 0.72;
        t.rotation.z = (idx - 1) * -0.25;
        g.add(t);
      });
    } else if (style === 'curly') {
      const puffGeo = new THREE.SphereGeometry(0.27, 10, 10);
      [
        [-0.46, 0.66, 0.33], [0, 0.76, 0.38], [0.46, 0.66, 0.33],
        [-0.56, 0.54, -0.15], [0.56, 0.54, -0.15], [0, 0.76, -0.22],
        [-0.35, 0.72, -0.44], [0.35, 0.72, -0.44]
      ].forEach(([x, y, z]) => {
        const p = this._outlined(puffGeo, hairMat, 1.11);
        p.position.set(x, y, z);
        g.add(p);
      });
    } else if (style === 'spiky') {
      const spikeGeo = new THREE.ConeGeometry(0.19, 0.58, 5);
      [
        [-0.36, 0.82, 0.2, 0.25, 0.3],
        [0, 0.9, 0.24, 0.34, 0],
        [0.36, 0.82, 0.2, 0.25, -0.3],
        [-0.25, 0.86, -0.22, -0.2, 0.22],
        [0.25, 0.86, -0.22, -0.2, -0.22]
      ].forEach(([x, y, z, rx, rz]) => {
        const s = this._outlined(spikeGeo, hairMat, 1.12);
        s.position.set(x, y, z);
        s.rotation.set(rx, 0, rz);
        g.add(s);
      });
    } else if (style === 'bun') {
      const bunGeo = new THREE.SphereGeometry(0.34, 12, 12);
      const bun = this._outlined(bunGeo, hairMat, 1.1);
      bun.position.set(0, 0.94, -0.12);
      g.add(bun);
      const bandGeo = new THREE.TorusGeometry(0.25, 0.055, 8, 16);
      const band = this._outlined(bandGeo, this._toonMat('#C92325'), 1.12);
      band.rotation.x = Math.PI / 2;
      band.position.set(0, 0.72, -0.12);
      g.add(band);
    } else if (style === 'short') {
      const bangGeo = new THREE.BoxGeometry(1.16, 0.2, 0.24);
      const bang = this._outlined(bangGeo, hairMat, 1.09);
      bang.position.set(0, 0.48, 0.56);
      g.add(bang);
    }
  }

  _buildBeard(hairMat, style) {
    if (style === 'none' || style === 'stubble') return;
    const g = new THREE.Group();
    this.headGroup.add(g);

    if (style === 'mustache' || style === 'fullbeard') {
      const mGeo = new THREE.CapsuleGeometry(0.075, 0.22, 6, 8);
      const mL = this._outlined(mGeo, hairMat, 1.18);
      mL.position.set(-0.14, -0.19, 0.64);
      mL.rotation.z = 1.28;
      const mR = this._outlined(mGeo, hairMat, 1.18);
      mR.position.set(0.14, -0.19, 0.64);
      mR.rotation.z = -1.28;
      g.add(mL, mR);
    }
    if (style === 'goatee') {
      const gtGeo = new THREE.BoxGeometry(0.34, 0.24, 0.14);
      const gt = this._outlined(gtGeo, hairMat, 1.14);
      gt.position.set(0, -0.5, 0.6);
      g.add(gt);
    }
    if (style === 'fullbeard') {
      const fbGeo = new THREE.BoxGeometry(1.14, 0.34, 0.4);
      const fb = this._outlined(fbGeo, hairMat, 1.08);
      fb.position.set(0, -0.48, 0.42);
      g.add(fb);
    }
  }

  _buildGlasses(style) {
    if (!style || style === 'none') return;
    const g = new THREE.Group();
    g.position.set(0, 0.13, 0.69);
    this.headGroup.add(g);

    const frameMat = this._toonMat(style === 'safety' ? '#FFD000' : '#181C28');
    const lensMat = style === 'shades'
      ? this._toonMat('#111827')
      : new THREE.MeshBasicMaterial({
          color: style === 'safety' ? 0x38bdf8 : 0xe0f7ff,
          transparent: true,
          opacity: style === 'safety' ? 0.38 : 0.25
        });

    if (style === 'safety') {
      const visorGeo = new THREE.BoxGeometry(1.12, 0.28, 0.12);
      const visor = new THREE.Mesh(visorGeo, lensMat);
      const barGeo = new THREE.BoxGeometry(1.18, 0.06, 0.14);
      const topBar = this._outlined(barGeo, frameMat, 1.14);
      topBar.position.set(0, 0.14, 0);
      const botBar = this._outlined(barGeo, frameMat, 1.14);
      botBar.position.set(0, -0.14, 0);
      g.add(visor, topBar, botBar);
      return;
    }

    const isRound = style === 'round';
    const rGeo = isRound ? new THREE.TorusGeometry(0.2, 0.036, 8, 18) : new THREE.BoxGeometry(0.42, style === 'half' ? 0.18 : 0.3, 0.06);
    const lL = isRound ? new THREE.Mesh(rGeo, frameMat) : this._outlined(rGeo, style === 'shades' ? lensMat : frameMat, 1.08);
    const lR = isRound ? new THREE.Mesh(rGeo, frameMat) : this._outlined(rGeo, style === 'shades' ? lensMat : frameMat, 1.08);
    lL.position.set(-0.27, 0, 0);
    lR.position.set(0.27, 0, 0);
    g.add(lL, lR);

    if (isRound) {
      const discGeo = new THREE.CircleGeometry(0.18, 16);
      const dL = new THREE.Mesh(discGeo, lensMat);
      dL.position.set(-0.27, 0, 0.01);
      const dR = new THREE.Mesh(discGeo, lensMat);
      dR.position.set(0.27, 0, 0.01);
      g.add(dL, dR);
    }

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.06), frameMat);
    g.add(bridge);
  }

  _buildHat(style) {
    if (!style || style === 'none') return;
    const g = new THREE.Group();
    this.headGroup.add(g);

    if (style === 'helmet_yellow' || style === 'helmet_white') {
      const col = style === 'helmet_yellow' ? '#FFD000' : '#F8FAFC';
      const mat = this._toonMat(col);
      // Cúpula casco de obra
      const domeGeo = new THREE.SphereGeometry(0.84, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56);
      const dome = this._outlined(domeGeo, mat, 1.055);
      dome.position.set(0, 0.44, -0.02);
      g.add(dome);
      // Nervadura central del casco
      const ridgeGeo = new THREE.BoxGeometry(0.22, 0.18, 1.48);
      const ridge = this._outlined(ridgeGeo, mat, 1.1);
      ridge.position.set(0, 1.18, -0.02);
      g.add(ridge);
      // Visera frontal
      const brimGeo = new THREE.CylinderGeometry(0.92, 0.96, 0.1, 18);
      const brim = this._outlined(brimGeo, mat, 1.06);
      brim.position.set(0, 0.52, 0.16);
      g.add(brim);
      // Sello rojo frontal
      const badgeGeo = new THREE.BoxGeometry(0.26, 0.2, 0.08);
      const badge = this._outlined(badgeGeo, this._toonMat('#C92325'), 1.15);
      badge.position.set(0, 0.82, 0.78);
      g.add(badge);
    } else if (style === 'cap') {
      const mat = this._toonMat('#1C2754');
      const redMat = this._toonMat('#C92325');
      const domeGeo = new THREE.SphereGeometry(0.8, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52);
      const dome = this._outlined(domeGeo, mat, 1.06);
      dome.position.set(0, 0.46, -0.02);
      g.add(dome);
      const visorGeo = new THREE.BoxGeometry(1.16, 0.09, 0.65);
      const visor = this._outlined(visorGeo, redMat, 1.08);
      visor.position.set(0, 0.52, 0.68);
      visor.rotation.x = 0.08;
      g.add(visor);
    } else if (style === 'beanie') {
      const mat = this._toonMat('#C92325');
      const domeGeo = new THREE.SphereGeometry(0.8, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.55);
      const dome = this._outlined(domeGeo, mat, 1.06);
      dome.position.set(0, 0.48, -0.02);
      const cuffGeo = new THREE.TorusGeometry(0.74, 0.13, 8, 18);
      const cuff = this._outlined(cuffGeo, this._toonMat('#1C2754'), 1.09);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.set(0, 0.52, -0.02);
      const pomGeo = new THREE.SphereGeometry(0.22, 10, 10);
      const pom = this._outlined(pomGeo, this._toonMat('#FFD000'), 1.14);
      pom.position.set(0, 1.34, -0.04);
      g.add(dome, cuff, pom);
    } else if (style === 'pencil_ear') {
      // Lápiz carpintero rojo/amarillo detrás de la oreja derecha
      const pencil = new THREE.Group();
      const bodyGeo = new THREE.BoxGeometry(0.11, 0.07, 0.92);
      const body = this._outlined(bodyGeo, this._toonMat('#C92325'), 1.18);
      const tipGeo = new THREE.ConeGeometry(0.06, 0.18, 6);
      const tip = this._outlined(tipGeo, this._toonMat('#F6C79F'), 1.2);
      tip.rotation.x = Math.PI / 2;
      tip.position.set(0, 0, 0.54);
      pencil.add(body, tip);
      pencil.position.set(0.76, 0.16, 0.08);
      pencil.rotation.set(-0.22, 0.08, 0.12);
      g.add(pencil);
    }
  }

  _buildProp(prop, handNode) {
    const p = new THREE.Group();
    p.position.set(0.06, -0.08, 0.22);
    handNode.add(p);

    if (prop === 'mate') {
      // Mate con yerba y bombilla metálica
      const cupGeo = new THREE.SphereGeometry(0.21, 12, 10);
      const cup = this._outlined(cupGeo, this._toonMat('#8D4B26'), 1.14);
      const yerba = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 12), this._toonMat('#4D7C0F'));
      yerba.position.set(0, 0.16, 0);
      const strawGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.42, 8);
      const straw = this._outlined(strawGeo, this._toonMat('#E2E8F0'), 1.35);
      straw.position.set(0.07, 0.28, 0);
      straw.rotation.z = -0.35;
      p.add(cup, yerba, straw);
    } else if (prop === 'tape') {
      // Huincha de medir amarilla
      const boxGeo = new THREE.BoxGeometry(0.32, 0.3, 0.16);
      const box = this._outlined(boxGeo, this._toonMat('#FFD000'), 1.12);
      const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.18, 12), this._toonMat('#181C28'));
      dot.rotation.x = Math.PI / 2;
      const blade = this._outlined(new THREE.BoxGeometry(0.45, 0.04, 0.08), this._toonMat('#FACC15'), 1.18);
      blade.position.set(0.34, -0.1, 0);
      p.add(box, dot, blade);
    } else if (prop === 'hammer') {
      // Martillo carpintero
      const handle = this._outlined(new THREE.CylinderGeometry(0.05, 0.06, 0.72, 8), this._toonMat('#B45309'), 1.18);
      handle.position.set(0, 0.2, 0);
      const head = this._outlined(new THREE.BoxGeometry(0.46, 0.16, 0.16), this._toonMat('#64748B'), 1.14);
      head.position.set(0.04, 0.56, 0);
      p.add(handle, head);
    } else if (prop === 'pencil') {
      // Lápiz gigante de diseño
      const shaft = this._outlined(new THREE.CylinderGeometry(0.075, 0.075, 0.85, 6), this._toonMat('#FFD000'), 1.15);
      shaft.position.set(0, 0.25, 0);
      const cone = this._outlined(new THREE.ConeGeometry(0.075, 0.22, 6), this._toonMat('#F6C79F'), 1.18);
      cone.position.set(0, 0.78, 0);
      const eraser = this._outlined(new THREE.CylinderGeometry(0.076, 0.076, 0.14, 8), this._toonMat('#FB7185'), 1.18);
      eraser.position.set(0, -0.22, 0);
      p.add(shaft, cone, eraser);
    } else if (prop === 'coffee') {
      // Taza de café del mesón
      const mug = this._outlined(new THREE.CylinderGeometry(0.18, 0.16, 0.34, 12), this._toonMat('#FFF8EE'), 1.13);
      const handle = this._outlined(new THREE.TorusGeometry(0.1, 0.03, 6, 12), this._toonMat('#FFF8EE'), 1.25);
      handle.position.set(0.18, 0, 0);
      const coffee = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 12), this._toonMat('#451A03'));
      coffee.position.set(0, 0.15, 0);
      p.add(mug, handle, coffee);
    }
  }

  _animate() {
    if (this.disposed) return;
    requestAnimationFrame(() => this._animate());

    const t = performance.now() * 0.001;
    // Rotación suave con inercia
    this.currentRotY += (this.targetRotY - this.currentRotY) * 0.12;
    this.rig.rotation.y = this.currentRotY + Math.sin(t * 1.1) * 0.05;

    // Rebote elástico al cambiar accesorios
    const force = (1 - this.popScale) * 0.22;
    this.popVel = (this.popVel + force) * 0.72;
    this.popScale += this.popVel;
    this.rig.scale.set(this.popScale, 2 - this.popScale, this.popScale);

    // Respiración e inclinación alegre estilo Toonix
    this.rig.position.y = Math.sin(t * 2.4) * 0.045;
    if (this.headGroup) {
      this.headGroup.rotation.z = Math.sin(t * 1.6) * 0.035;
    }

    // Parpadeo natural cada ~3.6 s
    const blinkCycle = t % 3.8;
    const shouldBlink = blinkCycle > 3.64 && blinkCycle < 3.76;
    if (shouldBlink !== this.isBlinking && this.faceMat) {
      this.isBlinking = shouldBlink;
      const oldMap = this.faceMat.map;
      this.faceMat.map = drawPaintFaceTexture(this.config, shouldBlink);
      this.faceMat.needsUpdate = true;
      if (oldMap) oldMap.dispose();
    }

    this.renderer.render(this.scene, this.camera);
  }

  /* Captura nítida frontal del personaje 3D para imprimir en el Carnet PNG */
  capturePortrait() {
    const prevY = this.rig.rotation.y;
    const prevScaleX = this.rig.scale.x;
    const prevScaleY = this.rig.scale.y;
    const prevScaleZ = this.rig.scale.z;
    const prevPosY = this.rig.position.y;
    const prevHeadZ = this.headGroup ? this.headGroup.rotation.z : 0;

    if (this.isBlinking && this.faceMat) {
      this.faceMat.map = drawPaintFaceTexture(this.config, false);
      this.faceMat.needsUpdate = true;
      this.isBlinking = false;
    }

    this.rig.rotation.y = -0.14;
    this.rig.scale.set(1, 1, 1);
    this.rig.position.y = 0;
    if (this.headGroup) this.headGroup.rotation.z = 0;

    this.renderer.render(this.scene, this.camera);
    const dataUrl = this.renderer.domElement.toDataURL('image/png');

    this.rig.rotation.y = prevY;
    this.rig.scale.set(prevScaleX, prevScaleY, prevScaleZ);
    this.rig.position.y = prevPosY;
    if (this.headGroup) this.headGroup.rotation.z = prevHeadZ;
    return dataUrl;
  }

  dispose() {
    this.disposed = true;
    window.removeEventListener('resize', this._onResize);
    this.renderer.dispose();
  }
}

export function randomizeAvatarConfig() {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
  return {
    skin: pick(AVATAR_OPTIONS.skins.slice(0, 6)),
    hair: pick(AVATAR_OPTIONS.hairs),
    hairColor: pick(AVATAR_OPTIONS.hairColors),
    eyes: pick(AVATAR_OPTIONS.eyes),
    mouth: pick(AVATAR_OPTIONS.mouths),
    beard: pick(AVATAR_OPTIONS.beards),
    glasses: pick(AVATAR_OPTIONS.glasses),
    hat: pick(AVATAR_OPTIONS.hats),
    outfit: pick(AVATAR_OPTIONS.outfits),
    outfitColor: pick(AVATAR_OPTIONS.outfitColors),
    prop: pick(AVATAR_OPTIONS.props),
    bg: pick(AVATAR_OPTIONS.bgs)
  };
}
