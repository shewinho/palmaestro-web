// Reglamentación Térmica Pa´l Maestro — Controlador Principal
import {
  MATERIALS,
  COMUNAS,
  U_LIMITS_MURO,
  MOISTURE_CLASSES,
  WOOD_SCANTLINGS,
  PRESETS
} from './data/normative-data.js';
import {
  evaluateWall,
  suggestImprovements,
  calcFramingFraction,
  resolveLayerProps
} from './engine/hygrothermal.js';
import { Wall3DViewer } from './viewer/wall3d.js';
import { renderSection2DSVG } from './viewer/section2d.js';
import { renderTempProfileSVG, renderGlaserSVG } from './viewer/charts.js';
import {
  exportCombinedSheetPNG,
  exportSectionSVG,
  exportRender3DPNG,
  exportMemoryPDF
} from './export/reports.js';

// Estado global de la app
const state = {
  materials: [...MATERIALS],
  activePresetId: PRESETS[0].id,
  zone: PRESETS[0].zone,
  comuna: PRESETS[0].comuna,
  method: 'res1802',
  phiSiCr: 1.0,
  moistureClass: 3,
  corrGapsDeltaUg2: 0,
  frameFraction: PRESETS[0].frameFraction,
  layers: PRESETS[0].layers.map(l => ({ ...l })),
  selectedLayerIndex: -1,
  activeChartSection: 0,
  showThermalOverlay: false,
  lastResult: null,
  lastSuggestions: []
};

let wall3d = null;

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getMatMap() {
  return new Map(state.materials.map(m => [m.id, m]));
}

function buildSpecForViewer() {
  const map = getMatMap();
  return {
    frameFraction: state.frameFraction,
    layers: state.layers.map(l => ({
      ...l,
      matAInfo: map.get(l.matA),
      matBInfo: l.matB ? map.get(l.matB) : null
    }))
  };
}

// ─── Inicializar controles estáticos ───
function initControls() {
  // Comunas datalist
  const dl = document.getElementById('comunasDatalist');
  dl.innerHTML = COMUNAS.map(c => `<option value="${esc(c.c)}">${esc(c.c)} (${esc(c.r)})</option>`).join('');

  // Zonas A-I
  const selZone = document.getElementById('selZone');
  selZone.innerHTML = Object.entries(U_LIMITS_MURO)
    .map(([z, u]) => `<option value="${z}">Zona ${z} (U máx ${u.toFixed(2)})</option>`)
    .join('');

  // Clases humedad
  const selMC = document.getElementById('selMoistureClass');
  selMC.innerHTML = MOISTURE_CLASSES.map(
    c => `<option value="${c.id}" ${c.id === 3 ? 'selected' : ''}>${esc(c.name)}</option>`
  ).join('');

  // Ayudante de escuadrías
  const selScant = document.getElementById('selScantling');
  WOOD_SCANTLINGS.forEach((sc, idx) => {
    const frac = sc.metal
      ? 0.025
      : calcFramingFraction({ studWidthMm: sc.w, studSpacingMm: 600 });
    const opt = document.createElement('option');
    opt.value = String(idx);
    opt.textContent = `${sc.label} → f ≈ ${(frac * 100).toFixed(1)}%`;
    selScant.appendChild(opt);
  });

  // Presets bar
  renderPresetsBar();

  // Visor 3D
  wall3d = new Wall3DViewer(
    document.getElementById('canvas3dHost'),
    document.getElementById('pins3dHost'),
    idx => selectLayer(idx)
  );

  // Event listeners
  document.getElementById('inpComunaSearch').addEventListener('change', e => {
    const val = e.target.value.trim();
    const match = COMUNAS.find(c => c.c.toLowerCase() === val.toLowerCase());
    if (match) {
      state.comuna = match.c;
      if (match.z.length) {
        state.zone = match.z[0].z;
        document.getElementById('selZone').value = state.zone;
      }
      recalculateAndRender();
    }
  });

  selZone.addEventListener('change', e => {
    state.zone = e.target.value;
    recalculateAndRender();
  });

  document.getElementById('selMethod').addEventListener('change', e => {
    state.method = e.target.value;
    recalculateAndRender();
  });

  document.getElementById('selPhiCr').addEventListener('change', e => {
    state.phiSiCr = Number(e.target.value);
    recalculateAndRender();
  });

  selMC.addEventListener('change', e => {
    state.moistureClass = Number(e.target.value);
    recalculateAndRender();
  });

  document.getElementById('selGapsCorr').addEventListener('change', e => {
    state.corrGapsDeltaUg2 = Number(e.target.value);
    recalculateAndRender();
  });

  document.getElementById('inpFrameFrac').addEventListener('input', e => {
    state.frameFraction = Math.max(0, Math.min(45, Number(e.target.value) || 0)) / 100;
    recalculateAndRender();
  });

  selScant.addEventListener('change', e => {
    if (e.target.value === '') return;
    const sc = WOOD_SCANTLINGS[Number(e.target.value)];
    if (!sc) return;
    const frac = sc.metal ? 0.025 : calcFramingFraction({ studWidthMm: sc.w, studSpacingMm: 600 });
    state.frameFraction = frac;
    document.getElementById('inpFrameFrac').value = (frac * 100).toFixed(1);
    // Si hay una capa heterogénea con aislante, actualizar su espesor a la profundidad de la escuadría
    const hetIdx = state.layers.findIndex(l => l.matB);
    if (hetIdx >= 0) {
      state.layers[hetIdx].mm = sc.d;
    }
    recalculateAndRender();
  });

  // Agregar capa
  document.getElementById('btnAddLayer').addEventListener('click', () => {
    const defMat = state.materials.find(m => /EPS ρ = 20/i.test(m.name)) || state.materials[0];
    state.layers.splice(Math.max(0, state.layers.length - 1), 0, {
      matA: defMat.id,
      matB: null,
      mm: defMat.defaultMm || 40,
      role: 'Nueva capa'
    });
    state.activePresetId = null;
    state.selectedLayerIndex = Math.max(0, state.layers.length - 2);
    recalculateAndRender();
  });

  // Controles de visualización
  document.getElementById('viewModeSeg').addEventListener('click', e => {
    const btn = e.target.closest('button[data-view]');
    if (!btn) return;
    document.querySelectorAll('#viewModeSeg button').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const host = document.getElementById('viewportSplit');
    host.classList.remove('only-3d', 'only-2d');
    if (btn.dataset.view === '3d') host.classList.add('only-3d');
    if (btn.dataset.view === '2d') host.classList.add('only-2d');
  });

  document.getElementById('cutModeSeg').addEventListener('click', e => {
    const btn = e.target.closest('button[data-cut]');
    if (!btn) return;
    document.querySelectorAll('#cutModeSeg button').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    wall3d.setOptions({ cutMode: btn.dataset.cut });
  });

  document.getElementById('btnCamIso').addEventListener('click', () => wall3d.setCameraPreset('iso'));
  document.getElementById('btnCamFront').addEventListener('click', () => wall3d.setCameraPreset('front'));
  document.getElementById('btnCamBack').addEventListener('click', () => wall3d.setCameraPreset('back'));
  document.getElementById('btnCamSide').addEventListener('click', () => wall3d.setCameraPreset('side'));

  document.getElementById('rngExplode').addEventListener('input', e => {
    wall3d.setOptions({ explode: Number(e.target.value) });
  });
  document.getElementById('chkPins').addEventListener('change', e => {
    wall3d.setOptions({ showPins: e.target.checked });
  });
  document.getElementById('chkSubstrates').addEventListener('change', e => {
    wall3d.setOptions({ showSubstrates: e.target.checked });
  });
  document.getElementById('chkThermalOverlay').addEventListener('change', e => {
    state.showThermalOverlay = e.target.checked;
    renderSection2D();
  });

  // Tabs
  document.querySelectorAll('.rt-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });
  document.getElementById('btnGoLearn').addEventListener('click', () => {
    activateTab('learn');
    document.getElementById('tab-learn').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Selector Sección A/B en gráficos
  document.getElementById('sectionChartSeg').addEventListener('click', e => {
    const btn = e.target.closest('button[data-sec]');
    if (!btn || btn.disabled) return;
    state.activeChartSection = Number(btn.dataset.sec);
    document.querySelectorAll('#sectionChartSeg button').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderHygroTab();
  });

  // Exportadores
  document.getElementById('btnExportSheet').addEventListener('click', () => {
    exportCombinedSheetPNG({
      spec: buildSpecForViewer(),
      result: state.lastResult,
      wall3d,
      projectTitle: document.getElementById('inpProjName').value || 'Muro Perimetral'
    });
  });
  document.getElementById('btnExport3DPng').addEventListener('click', () => {
    exportRender3DPNG({ wall3d, result: state.lastResult, transparent: false });
  });
  document.getElementById('btnExport2DSvg').addEventListener('click', () => {
    exportSectionSVG({ spec: buildSpecForViewer(), result: state.lastResult });
  });
  document.getElementById('btnExportPDF').addEventListener('click', () => {
    exportMemoryPDF({
      spec: buildSpecForViewer(),
      result: state.lastResult,
      wall3d,
      projectInfo: {
        projectName: document.getElementById('inpProjName').value,
        author: document.getElementById('inpAuthor').value
      }
    });
  });

  // Modal material personalizado
  const modal = document.getElementById('customMatModal');
  const closeModal = () => modal.classList.remove('is-open');
  document.getElementById('btnCustomMat').addEventListener('click', () => modal.classList.add('is-open'));
  document.getElementById('btnCloseModal').addEventListener('click', closeModal);
  document.getElementById('btnCancelModal').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  document.getElementById('btnSaveCustomMat').addEventListener('click', () => {
    const name = document.getElementById('cmName').value.trim() || 'Material personalizado';
    const lam = Math.max(0.005, Number(document.getElementById('cmLambda').value) || 0.04);
    const mu = Math.max(1, Number(document.getElementById('cmMu').value) || 5);
    const mm = Math.max(0.1, Number(document.getElementById('cmMm').value) || 50);
    const tex = document.getElementById('cmTex').value;
    const colorMap = {
      wool: '#fde047', eps: '#f8fafc', xps: '#86efac', wood: '#b4693a', osb: '#d4a36a',
      fibercement: '#787f89', gypsum: '#e5e7eb', brick: '#c2593f', concrete: '#a8a29e',
      membrane: '#93c5fd', vapor: '#e2e8f0', metal: '#94a3b8'
    };
    const catMap = {
      wool: 'aislante', eps: 'aislante', xps: 'aislante', wood: 'estructura', osb: 'tablero',
      fibercement: 'revestimiento_ext', gypsum: 'revestimiento_int', brick: 'albanileria',
      concrete: 'hormigon', membrane: 'membrana', vapor: 'barrera_vapor', metal: 'estructura'
    };
    const newMat = {
      id: `user_${Date.now()}`,
      name,
      lib: 'Usuario',
      thermalType: 'lambda',
      thermalVal: lam,
      vaporType: 'mu',
      vaporVal: mu,
      defaultMm: mm,
      cat: catMap[tex] || 'otros',
      tex,
      color: colorMap[tex] || '#cbd5e1',
      note: 'Ingresado por el usuario'
    };
    state.materials.unshift(newMat);
    state.layers.splice(Math.max(0, state.layers.length - 1), 0, {
      matA: newMat.id,
      matB: null,
      mm,
      role: name
    });
    closeModal();
    recalculateAndRender();
  });
}

function activateTab(tabName) {
  document.querySelectorAll('.rt-tab-btn').forEach(b => b.classList.toggle('is-active', b.dataset.tab === tabName));
  document.querySelectorAll('.rt-tab-pane').forEach(p => p.classList.toggle('is-active', p.id === `tab-${tabName}`));
}

function renderPresetsBar() {
  const bar = document.getElementById('presetsBar');
  bar.innerHTML = `<span class="rt-presets-label">Ejemplos:</span>`;
  for (const p of PRESETS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rt-preset-chip' + (state.activePresetId === p.id ? ' is-active' : '');
    const isFail = /Falla|Puente/i.test(p.tag);
    btn.innerHTML = `${esc(p.name)} <span class="rt-preset-tag ${isFail ? 'fail' : 'ok'}">${esc(p.tag)}</span>`;
    btn.title = p.desc;
    btn.addEventListener('click', () => loadPreset(p));
    bar.appendChild(btn);
  }
}

function loadPreset(p) {
  state.activePresetId = p.id;
  state.zone = p.zone;
  state.comuna = p.comuna;
  state.frameFraction = p.frameFraction;
  state.layers = p.layers.map(l => ({ ...l }));
  state.selectedLayerIndex = -1;
  state.activeChartSection = 0;

  document.getElementById('inpComunaSearch').value = p.comuna;
  document.getElementById('selZone').value = p.zone;
  document.getElementById('inpFrameFrac').value = +(p.frameFraction * 100).toFixed(1);
  document.getElementById('inpProjName').value = p.name;

  renderPresetsBar();
  recalculateAndRender();
}

function selectLayer(idx) {
  state.selectedLayerIndex = state.selectedLayerIndex === idx ? -1 : idx;
  wall3d.setOptions({ selectedLayerIndex: state.selectedLayerIndex });
  renderLayerList();
  renderSection2D();
}

// ─── Render de la lista de capas editable ───
function buildMaterialOptionsHtml(selectedId, includeNone = false) {
  const groups = {
    Usuario: [],
    DITEC: [],
    'Cámaras de aire': [],
    'ISO Tabla 5': [],
    'ISO 10456 T3': []
  };
  for (const m of state.materials) {
    (groups[m.lib] || (groups[m.lib] = [])).push(m);
  }
  let html = includeNone ? `<option value="">— Sin estructura (capa continua) —</option>` : '';
  for (const [lib, items] of Object.entries(groups)) {
    if (!items.length) continue;
    html += `<optgroup label="${esc(lib)}">`;
    for (const m of items) {
      const sel = m.id === selectedId ? ' selected' : '';
      const info = m.thermalType === 'lambda' ? `λ=${m.thermalVal}` : m.thermalType === 'air_cavity' ? 'R var.' : `R=${m.thermalVal}`;
      html += `<option value="${esc(m.id)}"${sel}>${esc(m.name)} (${info})</option>`;
    }
    html += `</optgroup>`;
  }
  return html;
}

function renderLayerList() {
  const host = document.getElementById('layerList');
  const map = getMatMap();
  host.innerHTML = '';

  state.layers.forEach((layer, idx) => {
    const matA = map.get(layer.matA);
    const propsA = resolveLayerProps(matA, layer.mm);
    const isSel = idx === state.selectedLayerIndex;

    const card = document.createElement('div');
    card.className = 'rt-layer-item' + (isSel ? ' is-selected' : '');
    card.innerHTML = `
      <div class="rt-layer-top">
        <span class="rt-layer-num">${idx + 1}</span>
        <span class="rt-swatch" style="background:${esc(matA?.color || '#cbd5e1')}"></span>
        <span class="rt-layer-role">${esc(layer.role || matA?.name || `Capa ${idx + 1}`)}</span>
        <div class="rt-layer-actions">
          <button type="button" class="rt-icon-btn" data-act="up" title="Mover hacia exterior" ${idx === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="rt-icon-btn" data-act="down" title="Mover hacia interior" ${idx === state.layers.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="rt-icon-btn del" data-act="del" title="Eliminar capa" ${state.layers.length <= 1 ? 'disabled' : ''}>✕</button>
        </div>
      </div>
      <div class="rt-layer-controls">
        <select class="rt-select" data-field="matA" aria-label="Material capa ${idx + 1}">
          ${buildMaterialOptionsHtml(layer.matA, false)}
        </select>
        <div style="display:flex;align-items:center;gap:3px;">
          <input type="number" class="rt-input" data-field="mm" min="0.05" max="600" step="any" value="${layer.mm}" aria-label="Espesor en mm" />
          <span style="font-size:11px;font-weight:800;color:#475569;">mm</span>
        </div>
      </div>
      <div class="rt-layer-struct">
        <span style="font-weight:800;color:#475569;">Puente / Sec. B:</span>
        <select class="rt-select" style="padding:4px 7px;font-size:11.5px;" data-field="matB" aria-label="Estructura en capa ${idx + 1}">
          ${buildMaterialOptionsHtml(layer.matB || '', true)}
        </select>
      </div>
      <div class="rt-layer-props">
        <span><strong>R:</strong> ${propsA.R.toFixed(3)} m²K/W</span>
        <span><strong>λ:</strong> ${propsA.lambda > 0 ? propsA.lambda.toFixed(3) : '—'}</span>
        <span><strong>Sd:</strong> ${propsA.Sd.toFixed(2)} m</span>
      </div>
    `;

    card.addEventListener('click', e => {
      if (e.target.closest('select, input, button')) return;
      selectLayer(idx);
    });

    card.querySelector('[data-field="matA"]').addEventListener('change', e => {
      const m = map.get(e.target.value);
      state.layers[idx].matA = e.target.value;
      if (m) {
        state.layers[idx].role = m.name.split(',')[0].slice(0, 32);
        if (m.cat === 'membrana' || m.cat === 'barrera_vapor') state.layers[idx].mm = m.defaultMm;
      }
      state.activePresetId = null;
      recalculateAndRender();
    });

    card.querySelector('[data-field="mm"]').addEventListener('input', e => {
      const v = parseFloat(e.target.value);
      if (!isNaN(v) && v >= 0) {
        state.layers[idx].mm = v;
        state.activePresetId = null;
        recalculateAndRender(false);
      }
    });

    card.querySelector('[data-field="matB"]').addEventListener('change', e => {
      state.layers[idx].matB = e.target.value || null;
      if (state.layers[idx].matB && state.frameFraction === 0) {
        state.frameFraction = 0.16;
        document.getElementById('inpFrameFrac').value = '16';
      }
      state.activePresetId = null;
      recalculateAndRender();
    });

    card.querySelector('[data-act="up"]').addEventListener('click', () => {
      if (idx === 0) return;
      [state.layers[idx - 1], state.layers[idx]] = [state.layers[idx], state.layers[idx - 1]];
      state.activePresetId = null;
      recalculateAndRender();
    });
    card.querySelector('[data-act="down"]').addEventListener('click', () => {
      if (idx >= state.layers.length - 1) return;
      [state.layers[idx + 1], state.layers[idx]] = [state.layers[idx], state.layers[idx + 1]];
      state.activePresetId = null;
      recalculateAndRender();
    });
    card.querySelector('[data-act="del"]').addEventListener('click', () => {
      if (state.layers.length <= 1) return;
      state.layers.splice(idx, 1);
      state.selectedLayerIndex = -1;
      state.activePresetId = null;
      recalculateAndRender();
    });

    host.appendChild(card);
  });
}

function renderSection2D() {
  const host = document.getElementById('section2dHost');
  host.innerHTML = renderSection2DSVG(buildSpecForViewer(), state.lastResult, {
    showThermalOverlay: state.showThermalOverlay,
    selectedLayerIndex: state.selectedLayerIndex
  });
  host.querySelectorAll('[data-layer-idx]').forEach(el => {
    el.addEventListener('click', () => selectLayer(Number(el.dataset.layerIdx)));
  });
}

function renderKPIs() {
  const r = state.lastResult;
  const th = r.thermal;
  const hy = r.hygro;
  const host = document.getElementById('kpiGrid');

  host.innerHTML = `
    <div class="rt-kpi ${th.pass ? 'ok' : 'err'}">
      <div class="rt-kpi-lbl">
        <span>Transmitancia U</span>
        <span class="rt-help-dot" title="Menor valor U = mejor aislación. Debe ser menor o igual al U máximo exigido para tu Zona Térmica (DS N° 15).">?</span>
      </div>
      <div class="rt-kpi-val">${th.U_final} <span style="font-size:13px;">W/m²K</span></div>
      <div class="rt-kpi-sub">${th.pass ? '✔ Cumple' : '✖ No cumple'} · Máx. Zona ${r.meta.zone}: ${th.U_max}</div>
    </div>

    <div class="rt-kpi ${th.relErrorOk ? '' : 'err'}">
      <div class="rt-kpi-lbl">
        <span>Resistencia RT</span>
        <span class="rt-help-dot" title="RT total = promedio entre límite superior (RT') e inferior (RT'') según NCh 853. Error relativo máx. 20%.">?</span>
      </div>
      <div class="rt-kpi-val">${th.Rt_tot.toFixed(2)} <span style="font-size:13px;">m²K/W</span></div>
      <div class="rt-kpi-sub">R100 = ${th.R100} · Error puente: ${th.relErrorPct.toFixed(1)}%</div>
    </div>

    <div class="rt-kpi ${hy.surfacePass ? 'ok' : 'err'}">
      <div class="rt-kpi-lbl">
        <span>Cond. Superficial</span>
        <span class="rt-help-dot" title="Verifica que la cara interior del muro no baje de la temperatura crítica de rocío/moho en ninguna sección.">?</span>
      </div>
      <div class="rt-kpi-val">${hy.surfacePass ? '✔ Cumple' : '✖ Riesgo'}</div>
      <div class="rt-kpi-sub">T° sup. mín: ${Math.min(...hy.sections.map(s => s.theta_si_actual)).toFixed(1)} °C (crít. ${hy.sections[0].theta_si_min.toFixed(1)} °C)</div>
    </div>

    <div class="rt-kpi ${hy.interstitialPass ? 'ok' : 'err'}">
      <div class="rt-kpi-lbl">
        <span>Cond. Intersticial</span>
        <span class="rt-help-dot" title="Método de Glaser (NCh 1973 / Res. Ex. 1802): verifica que el vapor de agua no condense dentro de las capas del muro.">?</span>
      </div>
      <div class="rt-kpi-val">${hy.interstitialPass ? '✔ Cumple' : '✖ Condensa'}</div>
      <div class="rt-kpi-sub">${hy.interstitialPass ? '0 interfases con agua líquida' : `${hy.sections.reduce((a, s) => a + s.maxCondInterfaces, 0)} interfaz(ces) críticas`}</div>
    </div>
  `;
}

function renderAdvisor() {
  const r = state.lastResult;
  const host = document.getElementById('advisorBox');

  if (r.allPass) {
    host.className = 'rt-advisor-box all-ok';
    host.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
        <div>
          <strong style="font-size:15px;color:#15803D;">✔ ¡Excelente! Tu muro cumple 100% la Reglamentación Térmica en Zona ${esc(r.meta.zone)} (${esc(r.meta.comuna)})</strong>
          <div style="font-size:12.5px;color:#1F2536;margin-top:2px;">Cumple transmitancia térmica (U = ${r.thermal.U_final} ≤ ${r.thermal.U_max} W/m²K), sin riesgo de condensación superficial ni intersticial.</div>
        </div>
        <button type="button" class="rt-btn sm green" id="btnAdvPdf">Descargar Memoria PDF</button>
      </div>
    `;
    host.querySelector('#btnAdvPdf').addEventListener('click', () => document.getElementById('btnExportPDF').click());
    return;
  }

  host.className = 'rt-advisor-box';
  const issuesHtml = r.issues
    .map(i => `<li style="margin-bottom:4px;"><strong>${esc(i.title)}:</strong> ${esc(i.detail)}</li>`)
    .join('');

  const suggs = state.lastSuggestions;
  const suggsHtml = suggs.length
    ? `<div class="rt-sugg-list">${suggs
        .map(
          (s, i) => `
      <div class="rt-sugg-card">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
            <span class="rt-pill-mini ${s.allPass ? 'ok' : ''}">${s.allPass ? '✔ Cumple Todo' : 'Mejora Parcial'}</span>
            <span class="pm-tech-italic">${esc(s.tag)} · Costo: ${esc(s.extraCostLevel)}</span>
          </div>
          <h3 class="rt-sugg-title">${esc(s.title)}</h3>
          <p style="font-size:12px;color:#475569;margin:5px 0 8px;line-height:1.42;">${esc(s.rationale)}</p>
          <div class="rt-sugg-metrics">
            <span class="rt-pill-mini">U: ${s.beforeU} → <strong>${s.afterU}</strong> W/m²K</span>
            <span class="rt-pill-mini">+${s.extraMm} mm espesor</span>
          </div>
        </div>
        <button type="button" class="rt-btn sm primary" data-apply-sugg="${i}">Aplicar esta mejora en 1 clic</button>
      </div>`
        )
        .join('')}</div>`
    : `<p style="font-size:12.5px;margin:8px 0 0;">Prueba aumentando el espesor de aislación o agregando una capa de aislación continua exterior (EPS/EIFS) y barrera de vapor en el lado interior.</p>`;

  host.innerHTML = `
    <strong style="font-size:15px;color:#B91C1C;">✖ Diagnóstico: tu muro NO cumple todavía — aquí tienes mejoras reales verificadas</strong>
    <ul style="margin:6px 0 10px 18px;padding:0;font-size:12.5px;">${issuesHtml}</ul>
    <strong style="font-size:13px;">Soluciones constructivas probadas con el motor normativo:</strong>
    ${suggsHtml}
  `;

  host.querySelectorAll('[data-apply-sugg]').forEach(btn => {
    btn.addEventListener('click', () => {
      const s = state.lastSuggestions[Number(btn.dataset.applySugg)];
      if (!s) return;
      state.layers = s.nextConfig.layers.map(l => ({ ...l }));
      state.activePresetId = null;
      recalculateAndRender();
    });
  });
}

function renderHygroTab() {
  const r = state.lastResult;
  const hasSecB = r.hygro.sections.length > 1;
  const btnSecB = document.getElementById('btnSecBChart');
  btnSecB.disabled = !hasSecB;
  btnSecB.style.opacity = hasSecB ? '1' : '0.45';
  if (!hasSecB && state.activeChartSection > 0) {
    state.activeChartSection = 0;
    document.querySelectorAll('#sectionChartSeg button').forEach((b, i) => b.classList.toggle('is-active', i === 0));
  }

  const hs = r.hygro.sections[state.activeChartSection] || r.hygro.sections[0];
  const ths = r.thermal.sections[state.activeChartSection] || r.thermal.sections[0];
  const clim = r.hygro.julyClimate;

  document.getElementById('hygroSubtitle').textContent =
    r.meta.method === 'res1802'
      ? `Res. Ex. N° 1802 MINVU · ${r.meta.comunaClim.label} (${r.meta.comunaClim.source}) · Te = ${clim.Te.toFixed(1)} °C, HRe = ${(clim.HRe * 100).toFixed(0)}% · Ti = ${clim.Ti.toFixed(1)} °C, HRi = ${(clim.HRi * 100).toFixed(0)}%`
      : `NCh 1973 Ciclo Anual (12 meses) · Zona ${r.meta.zone} · Rsi mobiliario = 0,25 m²K/W · Mes mostrado en gráfico: Julio`;

  document.getElementById('tempChartHost').innerHTML = renderTempProfileSVG(hs, ths, clim);
  document.getElementById('glaserChartHost').innerHTML = renderGlaserSVG(hs, clim);

  // Tabla de secciones + tabla de interfases Glaser
  const secRows = r.hygro.sections
    .map(
      s => `<tr>
      <td><strong>Sección ${esc(s.id)}</strong> (${esc(s.name)})</td>
      <td class="num">${(s.f * 100).toFixed(1)}%</td>
      <td class="num">${s.Rt_cond.toFixed(3)}</td>
      <td class="num">${s.Rt_min.toFixed(3)}</td>
      <td class="num">${s.theta_si_actual.toFixed(1)} °C</td>
      <td style="font-weight:800;color:${s.surfacePass ? '#15803D' : '#B91C1C'}">${s.surfacePass ? '✔ Cumple' : '✖ Riesgo'}</td>
      <td style="font-weight:800;color:${s.interstitialPass ? '#15803D' : '#B91C1C'}">${s.interstitialPass ? '✔ Sin condensación' : `✖ ${s.maxCondInterfaces} interfaz(ces)`}</td>
    </tr>`
    )
    .join('');

  const ifRows = (hs.julyGlaser?.interfaces || [])
    .map(
      it => `<tr class="${it.condenses ? 'is-cond' : ''}">
      <td>${it.k}</td>
      <td>${esc(it.label)}</td>
      <td class="num">${it.Rn.toFixed(3)}</td>
      <td class="num">${it.theta.toFixed(1)} °C</td>
      <td class="num">${it.dewPoint.toFixed(1)} °C</td>
      <td class="num">${it.SdAcc.toFixed(3)} m</td>
      <td class="num">${Math.round(it.Psat)} Pa</td>
      <td class="num">${Math.round(it.Pn)} Pa</td>
      <td style="font-weight:800;color:${it.condenses ? '#B91C1C' : '#15803D'}">${it.condenses ? '✖ CONDENSA' : '✔ OK'}</td>
    </tr>`
    )
    .join('');

  document.getElementById('hygroTablesHost').innerHTML = `
    <h3 style="margin:6px 0;font-size:13.5px;font-weight:900;">Resumen por Sección (Alma vs. Puente Térmico)</h3>
    <table class="rt-table" style="margin-bottom:14px;">
      <thead>
        <tr><th>Sección</th><th>f</th><th>RT cond.</th><th>RT mín.</th><th>T° cara int.</th><th>Cond. Superficial</th><th>Cond. Intersticial</th></tr>
      </thead>
      <tbody>${secRows}</tbody>
    </table>
    <h3 style="margin:6px 0;font-size:13.5px;font-weight:900;">Detalle Interfaz por Interfaz · Sección ${esc(hs.id)} (Julio)</h3>
    <table class="rt-table">
      <thead>
        <tr><th>k</th><th>Interfaz</th><th>R'n [m²K/W]</th><th>T° muro</th><th>T° rocío</th><th>S'd acum.</th><th>Psat</th><th>Pv lineal</th><th>Veredicto</th></tr>
      </thead>
      <tbody>${ifRows}</tbody>
    </table>
  `;
}

function renderThermalTab() {
  const r = state.lastResult;
  const th = r.thermal;
  const rows = th.layerSummary
    .map(l => {
      const mA = th.sections[0].layers[l.num - 1];
      return `<tr>
        <td style="font-weight:900;text-align:center;">${l.num}</td>
        <td><strong>${esc(l.matAName)}</strong>${l.matBName ? `<br><span class="pm-tech-italic">Puente Sec. B: ${esc(l.matBName)}</span>` : ''}</td>
        <td class="num">${l.mm} mm</td>
        <td class="num">${mA.lambda > 0 ? mA.lambda.toFixed(3) : '—'}</td>
        <td class="num">${l.R_A.toFixed(3)}</td>
        <td class="num">${th.sections[1] ? l.R_B.toFixed(3) : '—'}</td>
        <td class="num"><strong>${l.R_eq.toFixed(3)}</strong></td>
      </tr>`;
    })
    .join('');

  document.getElementById('thermalStepByStep').innerHTML = `
    <div class="rt-formula-live" style="margin-bottom:12px;">
      <div><strong>1) Resistencias superficiales muro (flujo horizontal, NCh 853):</strong> Rsi = 0,13 m²K/W · Rse = 0,04 m²K/W</div>
      <div><strong>2) Límite Superior RT' (trayectorias paralelas):</strong> 1 / Σ(fm / RT,m) = <strong>${th.Rt_sup.toFixed(3)} m²K/W</strong></div>
      <div><strong>3) Límite Inferior RT'' (capas isotérmicas):</strong> Rsi + Σ(Req,j) + Rse = <strong>${th.Rt_inf.toFixed(3)} m²K/W</strong></div>
      <div><strong>4) Resistencia Total RT:</strong> (${th.Rt_sup.toFixed(3)} + ${th.Rt_inf.toFixed(3)}) / 2 = <strong>${th.Rt_tot.toFixed(3)} m²K/W</strong> (Error relativo e = ${th.relErrorPct.toFixed(1)}% ${th.relErrorOk ? '≤ 20% ✔' : '> 20% ✖'})</div>
      <div><strong>5) Transmitancia Térmica U:</strong> 1 / ${th.Rt_tot.toFixed(3)} = ${th.U_raw.toFixed(3)} W/m²K${th.deltaUApplied > 0 ? ` + ΔU (${th.deltaUApplied.toFixed(3)})` : ''} → Redondeo NCh 853: <strong>U = ${th.U_final} W/m²K</strong> (Exigencia Zona ${esc(r.meta.zone)}: ≤ ${th.U_max} W/m²K)</div>
    </div>
    <div class="rt-table-wrap">
      <table class="rt-table">
        <thead>
          <tr><th>#</th><th>Material (Ext → Int)</th><th>e</th><th>λ [W/mK]</th><th>R Sec. A</th><th>R Sec. B</th><th>R eq. capa</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function renderEduGuide() {
  const r = state.lastResult;
  const th = r.thermal;
  const clim = r.hygro.julyClimate;
  document.getElementById('eduGuideHost').innerHTML = `
    <article class="rt-edu-card">
      <h3>1. ¿Qué es el Valor U y la Resistencia Térmica RT?</h3>
      <p><strong>RT (m²K/W)</strong> mide cuánto <em>frena</em> tu muro el paso del calor: mientras más grande, mejor abriga. Cada capa aporta <code>R = e / λ</code> (espesor en metros dividido por conductividad térmica).</p>
      <p><strong>Valor U (W/m²K)</strong> es el inverso (<code>U = 1 / RT</code>): mide cuánto calor se <em>escapa</em>. Para cumplir la OGUC Art. 4.1.10 en <strong>Zona ${esc(r.meta.zone)}</strong>, tu muro debe tener <strong>U ≤ ${th.U_max} W/m²K</strong> (actual: <strong>${th.U_final}</strong>).</p>
    </article>

    <article class="rt-edu-card">
      <h3>2. ¿Por qué existen Sección A y Sección B (Puente Térmico)?</h3>
      <p>Un tabique de madera o Metalcon no es solo aislante: tiene pies derechos, soleras y cadenetas donde el calor escapa más rápido. La norma <strong>NCh 853</strong> obliga a promediar el límite superior (<code>RT' = ${th.Rt_sup.toFixed(2)}</code>) y el inferior (<code>RT'' = ${th.Rt_inf.toFixed(2)}</code>).</p>
      <p>Si el error relativo entre ambos supera el <strong>20%</strong> (muy común en Metalcon sin aislación continua), el método simplificado rechaza la solución: hay que agregar aislación continua exterior (ej. EIFS).</p>
    </article>

    <article class="rt-edu-card">
      <h3>3. Condensación Superficial vs. Intersticial (Glaser)</h3>
      <p><strong>Superficial:</strong> ocurre cuando la cara interior del muro está tan fría que el vapor de la pieza (${clim.Ti}°C, ${(clim.HRi * 100).toFixed(0)}% HR) se transforma en gotas o moho (bajo ${r.hygro.sections[0].theta_si_min.toFixed(1)} °C).</p>
      <p><strong>Intersticial:</strong> el vapor atraviesa el muro desde el interior cálido hacia el exterior frío. Si la curva azul (<code>Pv</code>) toca o supera la curva roja (<code>Psat</code>) en el diagrama de Glaser, se forma agua <em>dentro</em> del muro pudriendo madera o arruinando la lana.</p>
    </article>

    <article class="rt-edu-card">
      <h3>4. La Regla de Oro Constructiva en Chile</h3>
      <p><strong>"Cerrado al vapor por dentro, respirable por fuera":</strong></p>
      <p>Coloca la <strong>barrera de vapor</strong> (polietileno / alto <code>Sd</code>) siempre en el <strong>lado caliente (interior)</strong> detrás del yeso-cartón, y una <strong>membrana hidrófuga respirable</strong> (ej. Tyvek, bajo <code>Sd</code>) por el <strong>lado frío (exterior)</strong> para frenar la lluvia sin atrapar humedad interna.</p>
    </article>
  `;
}

// ─── Recalcular y actualizar toda la UI ───
function recalculateAndRender(rebuildList = true) {
  const map = getMatMap();
  const cfg = {
    zone: state.zone,
    comuna: state.comuna,
    method: state.method,
    phiSiCr: state.phiSiCr,
    moistureClass: state.moistureClass,
    corrGapsDeltaUg2: state.corrGapsDeltaUg2,
    frameFraction: state.frameFraction,
    layers: state.layers
  };

  state.lastResult = evaluateWall(cfg, map);
  state.lastSuggestions = suggestImprovements(cfg, state.lastResult);

  // Actualizar badge de zona y clima
  const clim = state.lastResult.meta.comunaClim;
  document.getElementById('zoneClimateBadge').innerHTML = `
    <span><strong>Zona ${esc(state.zone)}</strong> · U máx. = <strong>${state.lastResult.thermal.U_max.toFixed(2)}</strong> W/m²K</span>
    <span class="pm-tech-italic">Julio: Te ${clim.Te_julio.toFixed(1)} °C · HR ${(clim.HRe_julio * 100).toFixed(0)}%</span>
  `;
  document.getElementById('lblTotalThick').textContent = `Espesor total: ${state.lastResult.thermal.totalThicknessMm} mm`;

  if (rebuildList) renderLayerList();
  wall3d.updateWall(buildSpecForViewer());
  renderSection2D();
  renderKPIs();
  renderAdvisor();
  renderHygroTab();
  renderThermalTab();
  renderEduGuide();
}

// Boot
initControls();
loadPreset(PRESETS[0]);

// Auto-altura limpia para iframe embebido en Blogger (/p/reglamentacion-termica.html)
(function initIframeAutoHeight() {
  if (window.self === window.top) return;
  let lastH = 0;
  const sendHeight = () => {
    try {
      const h = Math.ceil(document.documentElement.scrollHeight);
      if (Math.abs(h - lastH) > 6) {
        lastH = h;
        window.parent.postMessage({ type: 'pm-rt-height', height: h }, '*');
      }
    } catch (_) {}
  };
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(sendHeight).observe(document.body);
  }
  window.addEventListener('load', () => setTimeout(sendHeight, 350));
  setTimeout(sendHeight, 600);
})();
