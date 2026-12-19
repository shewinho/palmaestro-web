// Modelador 3D Interactivo de Muros con Corte Escalonado en Arco (Three.js)
// Inspirado en detalles constructivos arquitectónicos chilenos, con texturas PBR procedurales y sombras reales.

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const TEXTURE_CACHE = new Map();

// ─── Generador de Texturas PBR Procedurales (Diffuse + Bump) ───
function createProceduralTexture(texType, baseColorHex) {
  const key = `${texType}_${baseColorHex}`;
  if (TEXTURE_CACHE.has(key)) return TEXTURE_CACHE.get(key);

  const size = 256;
  const cDiff = document.createElement('canvas');
  cDiff.width = size;
  cDiff.height = size;
  const ctx = cDiff.getContext('2d');

  const cBump = document.createElement('canvas');
  cBump.width = size;
  cBump.height = size;
  const btx = cBump.getContext('2d');

  // Seed determinista por tipo
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  ctx.fillStyle = baseColorHex || '#cbd5e1';
  ctx.fillRect(0, 0, size, size);
  btx.fillStyle = '#808080';
  btx.fillRect(0, 0, size, size);

  if (texType === 'wood') {
    ctx.fillStyle = '#c47b45';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 65; i++) {
      const x = (i / 65) * size;
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(92,46,16,0.34)' : 'rgba(155,95,48,0.22)';
      ctx.lineWidth = 1 + rand() * 2.5;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      for (let y = 0; y <= size; y += 32) {
        ctx.lineTo(x + Math.sin(y * 0.03 + i) * 3.2, y);
      }
      ctx.stroke();

      btx.strokeStyle = i % 2 === 0 ? '#9e9e9e' : '#666666';
      btx.lineWidth = 1.5;
      btx.beginPath();
      btx.moveTo(x, 0);
      btx.lineTo(x + Math.sin(i) * 2, size);
      btx.stroke();
    }
    // Nudo sutil de pino
    ctx.fillStyle = 'rgba(84,41,15,0.45)';
    ctx.beginPath();
    ctx.ellipse(size * 0.65, size * 0.38, 8, 18, 0.1, 0, Math.PI * 2);
    ctx.fill();
  } else if (texType === 'wool') {
    ctx.fillStyle = '#f8e17a';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 900; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 1.5 + rand() * 5;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,248,195,0.45)' : 'rgba(202,158,36,0.26)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(180,130,24,0.28)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() - 0.5) * 14, y + (rand() - 0.5) * 14);
      ctx.stroke();

      btx.fillStyle = rand() > 0.5 ? '#b8b8b8' : '#4a4a4a';
      btx.fillRect(x, y, 3, 3);
    }
  } else if (texType === 'eps') {
    ctx.fillStyle = '#f5f7fa';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 550; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 3 + rand() * 4.5;
      ctx.strokeStyle = 'rgba(148,163,184,0.38)';
      ctx.fillStyle = rand() > 0.5 ? '#ffffff' : '#edf2f7';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      btx.fillStyle = '#cfcfcf';
      btx.beginPath();
      btx.arc(x, y, r * 0.85, 0, Math.PI * 2);
      btx.fill();
    }
  } else if (texType === 'xps') {
    ctx.fillStyle = '#9be5b4';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 400; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.18)' : 'rgba(22,101,52,0.12)';
      ctx.fillRect(rand() * size, rand() * size, 3, 3);
    }
  } else if (texType === 'osb') {
    ctx.fillStyle = '#cfa063';
    ctx.fillRect(0, 0, size, size);
    const tones = ['#b98344', '#dfb67d', '#a66f34', '#e3c492', '#8c5a27'];
    for (let i = 0; i < 360; i++) {
      ctx.save();
      ctx.translate(rand() * size, rand() * size);
      ctx.rotate((rand() - 0.5) * Math.PI);
      ctx.fillStyle = tones[Math.floor(rand() * tones.length)];
      const w = 10 + rand() * 24;
      const h = 4 + rand() * 8;
      ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.restore();

      btx.fillStyle = rand() > 0.5 ? '#ababab' : '#585858';
      btx.fillRect(rand() * size, rand() * size, 12, 5);
    }
  } else if (texType === 'plywood') {
    ctx.fillStyle = '#ddb986';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 6) {
      ctx.strokeStyle = 'rgba(130,84,38,0.18)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(size * 0.3, y + Math.sin(y) * 4, size * 0.7, y - Math.cos(y) * 4, size, y);
      ctx.stroke();
    }
  } else if (texType === 'fibercement') {
    ctx.fillStyle = '#737a84';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 1200; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.08)';
      ctx.fillRect(rand() * size, rand() * size, 2, 2);
    }
    // Cantería vertical sutil entre planchas (como en la imagen de referencia)
    ctx.strokeStyle = 'rgba(30,41,59,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(size / 2, 0);
    ctx.lineTo(size / 2, size);
    ctx.stroke();
  } else if (texType === 'membrane') {
    ctx.fillStyle = '#9ec5e8';
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = 'rgba(30,64,115,0.28)';
    ctx.lineWidth = 1;
    for (let i = 0; i < size; i += 8) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.32)';
    for (let j = 0; j < size; j += 10) {
      ctx.beginPath();
      ctx.moveTo(0, j);
      ctx.lineTo(size, j);
      ctx.stroke();
    }
  } else if (texType === 'vapor') {
    ctx.fillStyle = '#dde6f0';
    ctx.fillRect(0, 0, size, size);
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, 'rgba(255,255,255,0.4)');
    grad.addColorStop(0.5, 'rgba(148,163,184,0.12)');
    grad.addColorStop(1, 'rgba(255,255,255,0.45)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  } else if (texType === 'gypsum') {
    ctx.fillStyle = baseColorHex || '#e7e9ed';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 600; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.15)' : 'rgba(100,116,139,0.06)';
      ctx.fillRect(rand() * size, rand() * size, 2, 2);
    }
  } else if (texType === 'brick') {
    ctx.fillStyle = '#b9b4aa'; // mortero
    ctx.fillRect(0, 0, size, size);
    btx.fillStyle = '#404040';
    btx.fillRect(0, 0, size, size);
    const rows = 8;
    const cols = 3;
    const rowH = size / rows;
    const colW = size / cols;
    const gap = 3.5;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (colW / 2);
      for (let c = -1; c <= cols; c++) {
        const x = c * colW + offset + gap / 2;
        const y = r * rowH + gap / 2;
        const shade = Math.floor((rand() - 0.5) * 24);
        ctx.fillStyle = `rgb(${194 + shade}, ${88 + Math.floor(shade * 0.5)}, ${62 + Math.floor(shade * 0.4)})`;
        ctx.fillRect(x, y, colW - gap, rowH - gap);
        btx.fillStyle = '#d4d4d4';
        btx.fillRect(x, y, colW - gap, rowH - gap);
      }
    }
  } else if (texType === 'concrete') {
    ctx.fillStyle = '#a6a19b';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 1600; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const s = 1 + rand() * 3;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(41,37,36,0.15)';
      ctx.fillRect(x, y, s, s);
      btx.fillStyle = rand() > 0.5 ? '#aaaaaa' : '#555555';
      btx.fillRect(x, y, s, s);
    }
  } else if (texType === 'metal') {
    ctx.fillStyle = '#b4bec9';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 220; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(71,85,105,0.18)';
      ctx.beginPath();
      const x = rand() * size, y = rand() * size;
      ctx.moveTo(x, y);
      ctx.lineTo(x + 12, y + 4);
      ctx.lineTo(x + 6, y + 14);
      ctx.closePath();
      ctx.fill();
    }
  } else if (texType === 'air') {
    ctx.fillStyle = '#dff2fe';
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = 'rgba(14,165,233,0.45)';
    ctx.lineWidth = 3;
    for (let x = 40; x < size; x += 64) {
      for (let y = 40; y < size; y += 64) {
        ctx.beginPath();
        ctx.moveTo(x, y + 16);
        ctx.lineTo(x, y - 12);
        ctx.lineTo(x - 7, y - 4);
        ctx.moveTo(x, y - 12);
        ctx.lineTo(x + 7, y - 4);
        ctx.stroke();
      }
    }
  }

  const diffTex = new THREE.CanvasTexture(cDiff);
  diffTex.wrapS = THREE.RepeatWrapping;
  diffTex.wrapT = THREE.RepeatWrapping;
  diffTex.colorSpace = THREE.SRGBColorSpace;
  diffTex.repeat.set(1.6, 1.6);

  const bumpTex = new THREE.CanvasTexture(cBump);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(1.6, 1.6);

  const pack = { map: diffTex, bumpMap: bumpTex };
  TEXTURE_CACHE.set(key, pack);
  return pack;
}

function makeMaterial(texType, colorHex) {
  const { map, bumpMap } = createProceduralTexture(texType, colorHex);
  const opts = {
    map,
    bumpMap,
    bumpScale: texType === 'brick' ? 0.015 : texType === 'wool' || texType === 'osb' ? 0.01 : 0.004,
    roughness: 0.78,
    metalness: 0.04
  };
  if (texType === 'metal') {
    opts.roughness = 0.3;
    opts.metalness = 0.78;
  } else if (texType === 'vapor') {
    opts.transparent = true;
    opts.opacity = 0.76;
    opts.roughness = 0.28;
    opts.side = THREE.DoubleSide;
  } else if (texType === 'air') {
    opts.transparent = true;
    opts.opacity = 0.34;
    opts.roughness = 0.2;
    opts.depthWrite = false;
  } else if (texType === 'membrane') {
    opts.roughness = 0.65;
  }
  return new THREE.MeshStandardMaterial(opts);
}

// ─── Forma 2D con Corte Escalonado en Arco (como la imagen de referencia) ───
function createCutawayShape(W, H, peelFactor, mode) {
  // peelFactor = 0 -> rectángulo completo; peelFactor = 0..0.78 -> recorta esquina superior izquierda
  const shape = new THREE.Shape();
  const x0 = -W / 2, x1 = W / 2;
  const y0 = -H / 2, y1 = H / 2;

  if (mode === 'full' || peelFactor <= 0.02) {
    shape.moveTo(x0, y0);
    shape.lineTo(x1, y0);
    shape.lineTo(x1, y1);
    shape.lineTo(x0, y1);
    shape.closePath();
    return shape;
  }

  // Cuánto se recorta desde la esquina superior izquierda (x0, y1) hacia abajo y hacia la derecha
  const cutW = W * Math.min(0.84, peelFactor);
  const cutH = H * Math.min(0.86, peelFactor * 1.08);

  if (mode === 'step') {
    // Corte escalonado ortogonal limpio
    shape.moveTo(x0, y0);
    shape.lineTo(x1, y0);
    shape.lineTo(x1, y1);
    shape.lineTo(x0 + cutW, y1);
    shape.lineTo(x0 + cutW, y1 - cutH);
    shape.lineTo(x0, y1 - cutH);
    shape.closePath();
    return shape;
  }

  // Modo 'arc' (exacto al detalle de referencia: arco cóncavo suave desde (x0, y1 - cutH) hasta (x0 + cutW, y1))
  const startY = Math.max(y0 + 0.08, y1 - cutH);
  const endX = Math.min(x1 - 0.08, x0 + cutW);

  shape.moveTo(x0, y0);
  shape.lineTo(x1, y0);
  shape.lineTo(x1, y1);
  shape.lineTo(endX, y1);
  // Curva cóncava suave que abraza el interior del muro
  const ctrlX = x0 + (endX - x0) * 0.78;
  const ctrlY = y1 - (y1 - startY) * 0.78;
  shape.quadraticCurveTo(ctrlX, ctrlY, x0, startY);
  shape.closePath();
  return shape;
}

export class Wall3DViewer {
  constructor(containerEl, pinsContainerEl, onSelectLayer) {
    this.container = containerEl;
    this.pinsContainer = pinsContainerEl;
    this.onSelectLayer = onSelectLayer || (() => {});

    this.cutMode = 'arc'; // 'arc' | 'step' | 'full'
    this.explode = 0; // 0..1
    this.showPins = true;
    this.showSubstrates = false;
    this.pinAnchors = [];
    this.selectedLayerIndex = -1;

    this._initScene();
    this._bindResize();
    this._animate();
  }

  _initScene() {
    const w = Math.max(300, this.container.clientWidth || 640);
    const h = Math.max(300, this.container.clientHeight || 460);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#FFF8EE');

    this.camera = new THREE.PerspectiveCamera(34, w / h, 0.05, 50);
    this.camera.position.set(-2.35, 1.35, 2.75);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;

    this.container.innerHTML = '';
    this.container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 1.2;
    this.controls.maxDistance = 8.5;
    this.controls.maxPolarAngle = Math.PI * 0.85;
    this.controls.target.set(0, 0, 0);

    // Iluminación arquitectónica de 3 puntos
    const hemi = new THREE.HemisphereLight('#fffdf8', '#c7d2e5', 0.92);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight('#fff8eb', 1.45);
    key.position.set(3.2, 4.4, 3.8);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 14;
    const d = 2.4;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0005;
    this.scene.add(key);

    const fill = new THREE.DirectionalLight('#bae6fd', 0.55);
    fill.position.set(-3.5, 1.8, -2.0);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight('#fde68a', 0.35);
    rim.position.set(0.5, -2.0, -3.5);
    this.scene.add(rim);

    // Plano receptor de sombra suave bajo el muro
    const floorGeo = new THREE.PlaneGeometry(10, 10);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.16 });
    this.floor = new THREE.Mesh(floorGeo, floorMat);
    this.floor.rotation.x = -Math.PI / 2;
    this.floor.position.y = -0.96;
    this.floor.receiveShadow = true;
    this.scene.add(this.floor);

    this.wallGroup = new THREE.Group();
    this.scene.add(this.wallGroup);
  }

  _bindResize() {
    this._ro = new ResizeObserver(() => {
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      if (w > 20 && h > 20) {
        this.camera.aspect = w / h;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
      }
    });
    this._ro.observe(this.container);
  }

  setOptions({ cutMode, explode, showPins, showSubstrates, selectedLayerIndex }) {
    if (cutMode !== undefined) this.cutMode = cutMode;
    if (explode !== undefined) this.explode = Number(explode);
    if (showPins !== undefined) this.showPins = Boolean(showPins);
    if (showSubstrates !== undefined) this.showSubstrates = Boolean(showSubstrates);
    if (selectedLayerIndex !== undefined) this.selectedLayerIndex = selectedLayerIndex;
    if (this._lastSpec) this.updateWall(this._lastSpec);
  }

  setCameraPreset(preset) {
    const t = this.controls.target;
    t.set(0, 0, 0);
    if (preset === 'iso') {
      this.camera.position.set(-2.25, 1.15, 2.75);
    } else if (preset === 'front') {
      this.camera.position.set(0, 0.15, 3.35);
    } else if (preset === 'back') {
      this.camera.position.set(0, 0.15, -3.35);
    } else if (preset === 'side') {
      this.camera.position.set(-3.1, 0.25, 0.55);
    }
    this.controls.update();
  }

  _clearWallGroup() {
    while (this.wallGroup.children.length > 0) {
      const ch = this.wallGroup.children.pop();
      ch.traverse(obj => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
          else obj.material.dispose();
        }
      });
    }
  }

  updateWall(spec) {
    this._lastSpec = spec;
    this._clearWallGroup();
    this.pinAnchors = [];

    const layers = spec.layers || [];
    if (!layers.length) return;

    const W = 1.55;
    const H = 1.82;
    const N = layers.length;

    // Espesores visuales (las membranas de 0.12 mm necesitan un mínimo visible de ~6 mm para verse nítidas en 3D)
    const visualDepths = layers.map(l => {
      const realM = Math.max(0.001, (Number(l.mm) || 0) / 1000);
      const scaled = realM * 2.15; // ligera amplificación arquitectónica para claridad
      return Math.max(0.011, Math.min(0.36, scaled));
    });

    const gap = this.explode * 0.13;
    const totalZ = visualDepths.reduce((a, b) => a + b, 0) + Math.max(0, N - 1) * gap;
    // Capa 0 = Exterior (+Z frente), Capa N-1 = Interior (-Z atrás)
    let curZ = totalZ / 2;

    const edgeMat = new THREE.LineBasicMaterial({ color: '#1F2536', transparent: true, opacity: 0.38 });

    layers.forEach((layer, idx) => {
      const depth = visualDepths[idx];
      const zFront = curZ;
      const zBack = curZ - depth;
      curZ = zBack - gap;

      // Factor de recorte escalonado: exterior (idx=0) más recortado para revelar lo que hay atrás; interior (idx=N-1) casi completo
      const peelFrac = N <= 1 ? 0 : ((N - 1 - idx) / Math.max(1, N - 1)) * 0.68;
      const isSelected = idx === this.selectedLayerIndex;

      // ¿Es capa heterogénea con estructura (madera, metalcon o pilar de hormigón)?
      const hasFrame = Boolean(layer.matBInfo && layer.matBInfo.id !== layer.matAInfo?.id);

      if (hasFrame && (layer.matBInfo.tex === 'wood' || layer.matBInfo.tex === 'metal')) {
        this._buildFramedLayer(W, H, depth, zBack, peelFrac, layer, isSelected);
      } else if (hasFrame && layer.matAInfo?.tex === 'brick') {
        this._buildMasonryFramedLayer(W, H, depth, zBack, peelFrac, layer, isSelected);
      } else {
        const shape = createCutawayShape(W, H, peelFrac, this.cutMode);
        const geo = new THREE.ExtrudeGeometry(shape, {
          depth,
          bevelEnabled: depth > 0.018,
          bevelThickness: 0.0025,
          bevelSize: 0.0025,
          bevelSegments: 1,
          curveSegments: 28
        });
        const mat = makeMaterial(layer.matAInfo?.tex || 'concrete', layer.matAInfo?.color || '#cbd5e1');
        if (isSelected) {
          mat.emissive = new THREE.Color('#38BDF8');
          mat.emissiveIntensity = 0.24;
        }
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.z = zBack;
        mesh.castShadow = layer.matAInfo?.tex !== 'air';
        mesh.receiveShadow = true;
        this.wallGroup.add(mesh);

        // Aristas limpias estilo dibujo técnico
        const edges = new THREE.EdgesGeometry(geo, 32);
        const line = new THREE.LineSegments(edges, edgeMat.clone());
        line.position.z = zBack;
        this.wallGroup.add(line);

        // Tornillos / fijaciones decorativas en el revestimiento exterior (capa 0)
        if (idx === 0 && layer.matAInfo?.cat === 'revestimiento_ext') {
          this._addExteriorFasteners(W, H, zFront + 0.003, peelFrac);
        }
      }

      // Calcular ancla 3D para etiqueta numerada ①, ②, ③...
      const anchorX = -W / 2 + Math.min(W * 0.82, Math.max(0.14, W * (peelFrac * 0.85 + 0.14)));
      const anchorY = H / 2 - Math.min(H * 0.82, Math.max(0.18, H * (0.14 + (idx / Math.max(1, N)) * 0.65)));
      this.pinAnchors.push({
        idx,
        num: idx + 1,
        name: layer.role || layer.matAInfo?.name || `Capa ${idx + 1}`,
        mm: layer.mm,
        pos: new THREE.Vector3(anchorX, anchorY, zFront + 0.008)
      });
    });

    // Sustratos superior e inferior opcionales (losa de hormigón arriba/abajo como la referencia)
    if (this.showSubstrates) {
      const slabMat = makeMaterial('concrete', '#b8b4ae');
      const slabGeo = new THREE.BoxGeometry(W + 0.24, 0.09, totalZ + 0.24);
      const topSlab = new THREE.Mesh(slabGeo, slabMat);
      topSlab.position.set(0, H / 2 + 0.048, 0);
      topSlab.receiveShadow = true;
      topSlab.castShadow = true;
      this.wallGroup.add(topSlab);

      const botSlab = new THREE.Mesh(slabGeo.clone(), slabMat.clone());
      botSlab.position.set(0, -H / 2 - 0.048, 0);
      botSlab.receiveShadow = true;
      botSlab.castShadow = true;
      this.wallGroup.add(botSlab);
    }

    // Etiquetas 3D Ext / Int sutiles en la base
    this._rebuildPinsDOM();
  }

  _buildFramedLayer(W, H, depth, zBack, peelFrac, layer, isSelected) {
    const isMetal = layer.matBInfo.tex === 'metal';
    const frameMat = makeMaterial(layer.matBInfo.tex, layer.matBInfo.color);
    const insMat = makeMaterial(layer.matAInfo?.tex || 'wool', layer.matAInfo?.color || '#fde047');
    if (isSelected) {
      frameMat.emissive = new THREE.Color('#38BDF8');
      frameMat.emissiveIntensity = 0.2;
      insMat.emissive = new THREE.Color('#38BDF8');
      insMat.emissiveIntensity = 0.2;
    }

    const plateH = 0.062;
    const studW = isMetal ? 0.042 : 0.062;
    const lineMat = new THREE.LineBasicMaterial({ color: '#1F2536', transparent: true, opacity: 0.45 });

    const addBox = (w, h, d, x, y, z, mat) => {
      const g = new THREE.BoxGeometry(w, h, d);
      const m = new THREE.Mesh(g, mat);
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      this.wallGroup.add(m);
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(g), lineMat.clone());
      e.position.set(x, y, z);
      this.wallGroup.add(e);
    };

    const zMid = zBack + depth / 2;

    // 1. Solera inferior (completa) y Solera superior (sobresale elegante en esquina derecha como la referencia!)
    addBox(W, plateH, depth, 0, -H / 2 + plateH / 2, zMid, frameMat);
    addBox(W * 0.72, plateH, depth, W * 0.14, H / 2 - plateH / 2, zMid, frameMat);

    // 2. Pies derechos verticales (izquierdo, central y derecho sobresaliendo un poco arriba como detalle constructivo)
    const studXs = [-W / 2 + studW / 2, -0.04, W / 2 - studW / 2];
    studXs.forEach((sx, sIdx) => {
      const hStud = sIdx === 0 ? H * 0.62 : sIdx === 2 ? H + 0.12 : H - plateH * 2;
      const yStud = sIdx === 0 ? -H / 2 + plateH + hStud / 2 - 0.02 : sIdx === 2 ? 0.06 : 0;
      if (isMetal) {
        // Perfil C Metalcon (alma + 2 alas)
        const flange = 0.012;
        addBox(studW, hStud, flange, sx, yStud, zBack + flange / 2, frameMat);
        addBox(studW, hStud, flange, sx, yStud, zBack + depth - flange / 2, frameMat);
        addBox(flange, hStud, depth, sx - studW / 2 + flange / 2, yStud, zMid, frameMat);
      } else {
        addBox(studW, hStud, depth, sx, yStud, zMid, frameMat);
      }
    });

    // 3. Cadeneta horizontal entre pie derecho izquierdo y central
    const cadW = Math.abs(studXs[1] - studXs[0]) - studW;
    addBox(cadW, plateH * 0.85, depth * 0.96, (studXs[0] + studXs[1]) / 2, -0.08, zMid, frameMat);

    // 4. Pernos de anclaje metálicos (detalle #6 de la imagen de referencia)
    const boltMat = new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.85, roughness: 0.25 });
    const boltGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.14, 12);
    const bolt1 = new THREE.Mesh(boltGeo, boltMat);
    bolt1.position.set(-W / 2 + 0.14, -H / 2 + plateH + 0.02, zMid);
    this.wallGroup.add(bolt1);

    // 5. Aislante entre pies derechos (recortado en arco suave)
    const insShape = createCutawayShape(W - studW * 2, H - plateH * 2, Math.max(0.18, peelFrac), this.cutMode);
    const insGeo = new THREE.ExtrudeGeometry(insShape, {
      depth: depth * 0.92,
      bevelEnabled: false,
      curveSegments: 24
    });
    const insMesh = new THREE.Mesh(insGeo, insMat);
    insMesh.position.set(0, 0, zBack + depth * 0.04);
    insMesh.castShadow = true;
    insMesh.receiveShadow = true;
    this.wallGroup.add(insMesh);
  }

  _buildMasonryFramedLayer(W, H, depth, zBack, peelFrac, layer, isSelected) {
    const brickMat = makeMaterial('brick', layer.matAInfo?.color || '#c2593f');
    const pillarMat = makeMaterial('concrete', layer.matBInfo?.color || '#9ca3af');
    if (isSelected) {
      brickMat.emissive = new THREE.Color('#38BDF8');
      brickMat.emissiveIntensity = 0.2;
    }
    const zMid = zBack + depth / 2;
    const beamH = 0.18;
    const pillarW = 0.22;

    // Cadena superior + pilar derecho de hormigón
    const beam = new THREE.Mesh(new THREE.BoxGeometry(W, beamH, depth), pillarMat);
    beam.position.set(0, H / 2 - beamH / 2, zMid);
    beam.castShadow = true;
    beam.receiveShadow = true;
    this.wallGroup.add(beam);

    const pillar = new THREE.Mesh(new THREE.BoxGeometry(pillarW, H - beamH, depth), pillarMat);
    pillar.position.set(W / 2 - pillarW / 2, -beamH / 2, zMid);
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    this.wallGroup.add(pillar);

    // Paño de albañilería de ladrillo
    const shape = createCutawayShape(W - pillarW, H - beamH, peelFrac * 0.7, this.cutMode);
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 20 });
    const mesh = new THREE.Mesh(geo, brickMat);
    mesh.position.set(-pillarW / 2, -beamH / 2, zBack);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.wallGroup.add(mesh);
  }

  _addExteriorFasteners(W, H, z, peelFrac) {
    const screwMat = new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.7, roughness: 0.35 });
    const screwGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.008, 10);
    screwGeo.rotateX(Math.PI / 2);
    const xs = [W * 0.12, W * 0.42];
    const ys = [-H * 0.35, -H * 0.05, H * 0.25];
    for (const x of xs) {
      for (const y of ys) {
        if (this.cutMode !== 'full' && x < -W / 2 + W * peelFrac && y > H / 2 - H * peelFrac) continue;
        const s = new THREE.Mesh(screwGeo, screwMat);
        s.position.set(x, y, z);
        this.wallGroup.add(s);
      }
    }
  }

  _rebuildPinsDOM() {
    if (!this.pinsContainer) return;
    this.pinsContainer.innerHTML = '';
    if (!this.showPins) return;
    for (const a of this.pinAnchors) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rt-pin3d' + (a.idx === this.selectedLayerIndex ? ' is-active' : '');
      btn.textContent = String(a.num);
      btn.title = `Capa ${a.num}: ${a.name} (${a.mm} mm)`;
      btn.addEventListener('click', () => this.onSelectLayer(a.idx));
      a.el = btn;
      this.pinsContainer.appendChild(btn);
    }
  }

  _updatePinsPosition() {
    if (!this.showPins || !this.pinsContainer) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    const v = new THREE.Vector3();
    for (const a of this.pinAnchors) {
      if (!a.el) continue;
      v.copy(a.pos).project(this.camera);
      const visible = v.z < 1 && v.x >= -1.05 && v.x <= 1.05 && v.y >= -1.05 && v.y <= 1.05;
      if (!visible) {
        a.el.style.opacity = '0';
        continue;
      }
      const x = (v.x * 0.5 + 0.5) * w;
      const y = (-v.y * 0.5 + 0.5) * h;
      a.el.style.opacity = '1';
      a.el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }
  }

  _animate() {
    this._raf = requestAnimationFrame(() => this._animate());
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this._updatePinsPosition();
  }

  capturePNG({ transparent = false, includePins = true } = {}) {
    const prevBg = this.scene.background;
    if (transparent) {
      this.scene.background = null;
      this.renderer.setClearColor(0x000000, 0);
    }
    this.renderer.render(this.scene, this.camera);
    const glCanvas = this.renderer.domElement;

    const out = document.createElement('canvas');
    out.width = glCanvas.width;
    out.height = glCanvas.height;
    const ctx = out.getContext('2d');
    if (!transparent) {
      ctx.fillStyle = '#FFF8EE';
      ctx.fillRect(0, 0, out.width, out.height);
    }
    ctx.drawImage(glCanvas, 0, 0);

    if (includePins && this.showPins) {
      const pr = out.width / Math.max(1, this.container.clientWidth);
      const v = new THREE.Vector3();
      for (const a of this.pinAnchors) {
        v.copy(a.pos).project(this.camera);
        if (v.z >= 1) continue;
        const x = (v.x * 0.5 + 0.5) * out.width;
        const y = (-v.y * 0.5 + 0.5) * out.height;
        const r = 13 * pr;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = '#FFD000';
        ctx.fill();
        ctx.lineWidth = 2.4 * pr;
        ctx.strokeStyle = '#1F2536';
        ctx.stroke();

        ctx.fillStyle = '#1F2536';
        ctx.font = `900 ${Math.round(13 * pr)}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(a.num), x, y + 0.5 * pr);
      }
    }

    if (transparent) {
      this.scene.background = prevBg;
      this.renderer.render(this.scene, this.camera);
    }
    return out.toDataURL('image/png');
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    this._ro?.disconnect();
    this._clearWallGroup();
    this.renderer?.dispose();
  }
}
