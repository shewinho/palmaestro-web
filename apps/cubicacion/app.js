(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const fmt = (n, d = 1) => Number(n || 0).toLocaleString('es-CL', { minimumFractionDigits: d, maximumFractionDigits: d });
  const fmtInt = (n) => Math.round(Number(n || 0)).toLocaleString('es-CL');

  let toastTimer = null;
  function showToast(msg) {
    const t = $('cmToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  let lastSentHeight = 0;
  function postHeight() {
    if (window.parent && window.parent !== window) {
      const appEl = $('cmApp');
      const h = Math.ceil((appEl ? appEl.offsetHeight : document.body.scrollHeight)) + 20;
      if (Math.abs(h - lastSentHeight) > 4) {
        lastSentHeight = h;
        window.parent.postMessage({ type: 'pm-cubicacion-height', height: h }, '*');
      }
    }
  }

  // ==================== TABS ====================
  document.querySelectorAll('.cm-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.cm-tab').forEach((b) => {
        const active = b.dataset.tab === target;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      document.querySelectorAll('.cm-panel').forEach((p) => {
        const show = p.id === 'panel-' + target;
        p.classList.toggle('active', show);
        p.hidden = !show;
      });
      postHeight();
    });
  });

  // ==================== MÓDULO 1: PINTURA ====================
  const PAINT_SPECS = {
    latex:    { name: 'Látex interior', rend: 10, unit: 'L', tools: 'Rodillo chiporro/antigota 18 cm (pelo medio) + brocha de 2,5" para recortes + cinta masking azul.' },
    esmalte:  { name: 'Esmalte al agua', rend: 11, unit: 'L', tools: 'Rodillo microfibra 18 cm (pelo corto, acabado parejo) + brocha sintética 2" para esquinas.' },
    oleo:     { name: 'Óleo opaco / brillante', rend: 12, unit: 'L', tools: 'Rodillo espuma alta densidad o felpa corta + aguarrás mineral para limpieza y dilución según envase.' },
    fachada:  { name: 'Fachada elastomérica', rend: 8, unit: 'L', tools: 'Rodillo pelo largo (18–22 mm) especial para estucos rugosos + brocha gruesa de 3".' },
    sellador: { name: 'Sellador / Primer acrílico', rend: 12, unit: 'L', tools: 'Rodillo chiporro 18 cm para imprimar muros nuevos o con pasta muro recién lijada.' },
    pasta:    { name: 'Pasta muro', rend: 1 / 1.5, unit: 'kg', tools: 'Llana lisa metálica + espátula de 4" y 6" + lija al agua o madera grano #180–#220.' }
  };

  let walls = [
    { id: 1, name: 'Muro living A', w: 4.5, h: 2.4, qty: 2 },
    { id: 2, name: 'Muro living B', w: 3.5, h: 2.4, qty: 2 }
  ];
  let wallSeq = 3;
  let lastPaintSummary = '';

  function renderWalls() {
    const box = $('wallsList');
    box.innerHTML = walls.map((w) => `
      <div class="cm-wall-row" data-wid="${w.id}">
        <label class="cm-field"><span>Nombre</span><input type="text" data-k="name" value="${w.name.replace(/"/g, '&quot;')}" /></label>
        <label class="cm-field"><span>Ancho (m)</span><input type="number" data-k="w" min="0.1" step="0.1" value="${w.w}" /></label>
        <label class="cm-field"><span>Alto (m)</span><input type="number" data-k="h" min="0.1" step="0.1" value="${w.h}" /></label>
        <label class="cm-field"><span>Cant.</span><input type="number" data-k="qty" min="1" step="1" value="${w.qty}" /></label>
        <button type="button" class="cm-wall-del" data-del="${w.id}" title="Quitar superficie" aria-label="Quitar superficie">&times;</button>
      </div>
    `).join('');

    box.querySelectorAll('.cm-wall-row').forEach((row) => {
      const id = Number(row.dataset.wid);
      row.querySelectorAll('input').forEach((inp) => {
        inp.addEventListener('input', () => {
          const item = walls.find((x) => x.id === id);
          if (!item) return;
          const k = inp.dataset.k;
          item[k] = k === 'name' ? inp.value : Math.max(0, Number(inp.value) || 0);
          calcPaint();
        });
      });
      const del = row.querySelector('[data-del]');
      if (del) {
        del.addEventListener('click', () => {
          if (walls.length <= 1) { showToast('Deja al menos una superficie'); return; }
          walls = walls.filter((x) => x.id !== id);
          renderWalls();
          calcPaint();
        });
      }
    });
    postHeight();
  }

  function optimizePaintContainers(liters) {
    const TIN = 18.925; // Tineta 5 galones Chile
    const GAL = 3.785;  // Galón estándar Chile
    const QRT = 0.946;  // 1/4 galón
    let rem = Math.max(0, liters);
    let tinetas = Math.floor(rem / TIN);
    rem -= tinetas * TIN;
    if (rem > GAL * 3.8) { tinetas += 1; rem = 0; }
    let galones = Math.floor(rem / GAL);
    rem -= galones * GAL;
    if (rem > QRT * 2.6) { galones += 1; rem = 0; }
    let cuartos = rem > 0.05 ? Math.ceil(rem / QRT) : 0;
    if (cuartos >= 4) { galones += 1; cuartos = 0; }
    if (galones >= 5) { tinetas += 1; galones -= 5; }
    const parts = [];
    if (tinetas) parts.push(`${tinetas} ${tinetas === 1 ? 'tineta (5 gal)' : 'tinetas (5 gal)'}`);
    if (galones) parts.push(`${galones} ${galones === 1 ? 'galón' : 'galones'}`);
    if (cuartos) parts.push(`${cuartos} × ¼ gal`);
    if (!parts.length) parts.push('1 × ¼ gal');
    const boughtLiters = tinetas * TIN + galones * GAL + cuartos * QRT;
    return { text: parts.join(' + '), tinetas, galones, cuartos, boughtLiters };
  }

  function calcPaint() {
    const grossArea = walls.reduce((acc, w) => acc + (Number(w.w) || 0) * (Number(w.h) || 0) * Math.max(1, Number(w.qty) || 1), 0);
    const doors = Math.max(0, Number($('pDoors').value) || 0) * 1.6;
    const windows = Math.max(0, Number($('pWindows').value) || 0) * 1.44;
    const extra = Math.max(0, Number($('pExtraDeduct').value) || 0);
    const deduct = doors + windows + extra;
    const netArea = Math.max(0, grossArea - deduct);

    const spec = PAINT_SPECS[$('pType').value] || PAINT_SPECS.latex;
    const texFactor = Number($('pTexture').value) || 1;
    const coats = Math.max(1, Number($('pCoats').value) || 2);
    const waste = Math.max(0, Number($('pWaste').value) || 0) / 100;

    const totalAreaPainted = netArea * coats;
    const rawQty = (totalAreaPainted / spec.rend) * texFactor * (1 + waste);

    $('pOutNetArea').textContent = `${fmt(netArea, 1)} m²`;
    $('pOutUnitLbl').textContent = spec.unit === 'kg' ? 'Kilos totales' : 'Litros totales';
    $('pOutTotalQty').textContent = `${fmt(rawQty, 1)} ${spec.unit}`;

    let buyStr = '';
    let breakdownHtml = '';
    if (spec.unit === 'kg') {
      const tinetas25 = Math.floor(rawQty / 25);
      const remKg = rawQty - tinetas25 * 25;
      const gal6 = remKg > 0.2 ? Math.ceil(remKg / 6) : 0;
      const p = [];
      if (tinetas25) p.push(`${tinetas25} tineta 25 kg`);
      if (gal6) p.push(`${gal6} galón 6 kg`);
      buyStr = p.join(' + ') || '1 galón 6 kg';
      $('pOutBuyMain').textContent = buyStr;
      breakdownHtml = `
        <strong>Desglose de cubicación (${spec.name})</strong>
        <ul class="cm-list">
          <li><span>Superficie bruta muros</span><b>${fmt(grossArea, 1)} m²</b></li>
          <li><span>Descuento vanos (puertas/ventanas)</span><b>-${fmt(deduct, 1)} m²</b></li>
          <li><span>Área neta × ${coats} manos</span><b>${fmt(totalAreaPainted, 1)} m²</b></li>
          <li><span>Cantidad con merma (${Math.round(waste * 100)}%)</span><b>${fmt(rawQty, 1)} kg</b></li>
        </ul>`;
    } else {
      const opt = optimizePaintContainers(rawQty);
      buyStr = opt.text;
      $('pOutBuyMain').textContent = buyStr;
      breakdownHtml = `
        <strong>Desglose de cubicación (${spec.name})</strong>
        <ul class="cm-list">
          <li><span>Superficie bruta muros</span><b>${fmt(grossArea, 1)} m²</b></li>
          <li><span>Descuento puertas y ventanas</span><b>-${fmt(deduct, 1)} m²</b></li>
          <li><span>Área neta × ${coats} manos</span><b>${fmt(totalAreaPainted, 1)} m²</b></li>
          <li><span>Litros necesarios (+${Math.round(waste * 100)}% merma)</span><b>${fmt(rawQty, 2)} L</b></li>
          <li><span>Litros reales al comprar envases</span><b>${fmt(opt.boughtLiters, 1)} L</b></li>
        </ul>`;
    }

    $('pOutBreakdown').innerHTML = breakdownHtml;
    $('pOutTools').innerHTML = `<strong>Herramienta sugerida:</strong> ${spec.tools}`;

    lastPaintSummary = [
      `CUBICACIÓN DE PINTURA · Pa´l Maestro`,
      `Producto: ${spec.name} (${coats} manos)`,
      `Área bruta: ${fmt(grossArea, 1)} m² | Descuentos: -${fmt(deduct, 1)} m² | Neta: ${fmt(netArea, 1)} m²`,
      `Total requerido (+${Math.round(waste * 100)}% merma): ${fmt(rawQty, 1)} ${spec.unit}`,
      `Compra óptima: ${buyStr}`,
      `Calculado en palmaestro.xyz/p/cubicacion.html`
    ].join('\n');
    postHeight();
  }

  $('btnAddWall').addEventListener('click', () => {
    walls.push({ id: wallSeq++, name: `Muro ${wallSeq - 1}`, w: 3.5, h: 2.4, qty: 1 });
    renderWalls();
    calcPaint();
  });
  ['pDoors', 'pWindows', 'pExtraDeduct', 'pType', 'pTexture', 'pCoats', 'pWaste'].forEach((id) => {
    $(id).addEventListener('input', calcPaint);
    $(id).addEventListener('change', calcPaint);
  });
  $('btnCopyPaint').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(lastPaintSummary); showToast('Resumen de pintura copiado para WhatsApp'); }
    catch (_) { showToast('No se pudo copiar automáticamente'); }
  });

  // ==================== MÓDULO 2: HORMIGÓN IDIEM (NCh 170 · SACOS 25 KG) ====================
  // Dosificaciones referenciales por 1 m³ (método Faury–IDIEM, cemento grado corriente, Dn=20 mm, cono 6-8 cm)
  const MIXES = {
    G15:          { name: 'Hormigón G15 (ex H15)', isMortar: false, ac: 0.68, cement: 275, water: 187, sand: 790, gravel: 1090, use: 'Radieres livianos, emplantillados y cimientos corridos' },
    G20:          { name: 'Hormigón G20 (ex H20)', isMortar: false, ac: 0.58, cement: 320, water: 185, sand: 755, gravel: 1085, use: 'Radieres vehiculares, sobrecimientos, cadenas y fundaciones' },
    G25:          { name: 'Hormigón G25 (ex H25)', isMortar: false, ac: 0.50, cement: 370, water: 185, sand: 710, gravel: 1075, use: 'Pilares, vigas y losas estructurales de vivienda' },
    G30:          { name: 'Hormigón G30 (ex H30)', isMortar: false, ac: 0.44, cement: 420, water: 185, sand: 670, gravel: 1065, use: 'Elementos estructurales de mayor exigencia sísmica' },
    MORTERO_PEGA: { name: 'Mortero Pega 1:3',      isMortar: true,  ac: 0.53, cement: 425, water: 225, sand: 1350, gravel: 0,   use: 'Pegado de ladrillos fiscales, princesa y bloques' },
    ESTUCO:       { name: 'Estuco / Revoque 1:4',  isMortar: true,  ac: 0.61, cement: 350, water: 215, sand: 1430, gravel: 0,   use: 'Estuco exterior/interior y nivelación de muros' }
  };

  let concreteMode = 'obra';
  let lastConcreteSummary = '';

  function setConcreteMode(mode) {
    concreteMode = mode;
    $('btnModeObra').classList.toggle('active', mode === 'obra');
    $('btnModeTec').classList.toggle('active', mode === 'tecnico');
    $('cViewObra').hidden = mode !== 'obra';
    $('cViewTec').hidden = mode !== 'tecnico';
    $('cModeBadge').textContent = mode === 'obra' ? 'Modo Obra · Carretillas y Baldes' : 'Modo Técnico · Faury–IDIEM / NCh 170';
    calcConcrete();
  }
  $('btnModeObra').addEventListener('click', () => setConcreteMode('obra'));
  $('btnModeTec').addEventListener('click', () => setConcreteMode('tecnico'));

  function syncGeomBoxes() {
    const g = $('cGeom').value;
    ['radier', 'pilar', 'directo', 'mortero_m2'].forEach((k) => {
      $('geom-' + k).hidden = k !== g;
    });
    calcConcrete();
  }
  $('cGeom').addEventListener('change', syncGeomBoxes);

  function calcConcrete() {
    const mix = MIXES[$('cGrade').value] || MIXES.G20;
    const geom = $('cGeom').value;
    let netVol = 0;
    if (geom === 'radier') {
      netVol = (Number($('cRadL').value) || 0) * (Number($('cRadA').value) || 0) * ((Number($('cRadE').value) || 0) / 100);
    } else if (geom === 'pilar') {
      netVol = ((Number($('cPilA').value) || 0) / 100) * ((Number($('cPilB').value) || 0) / 100) * (Number($('cPilH').value) || 0) * Math.max(1, Number($('cPilN').value) || 1);
    } else if (geom === 'directo') {
      netVol = Number($('cVolDirect').value) || 0;
    } else {
      netVol = (Number($('cMortArea').value) || 0) * ((Number($('cMortMm').value) || 0) / 1000);
    }

    const waste = Math.max(0, Number($('cWaste').value) || 0) / 100;
    const totalVol = Math.max(0, netVol * (1 + waste));

    // Ajustes Faury–IDIEM por Dn y Cono de Abrams (manteniendo a/c constante)
    const dn = $('cDn').value;
    const slump = $('cSlump').value;
    let waterM3 = mix.water;
    if (!mix.isMortar && dn === '40') waterM3 -= 10; // Ripio 40 mm requiere menos agua
    if (slump === 'fluida') waterM3 += 14;          // Cono 10-12 cm aumenta agua + cemento proporcional

    const cementM3 = Math.round(waterM3 / mix.ac);
    // Ajuste de volúmenes absolutos de áridos para completar 1000 L (con ~1.8% aire atrapado)
    const pasteL = (cementM3 / 3.1) + waterM3 + (mix.isMortar ? 35 : 18);
    const aggVolL = Math.max(400, 1000 - pasteL);
    const baseSandRatio = mix.isMortar ? 1 : (dn === '40' ? 0.38 : 0.42);
    const sandM3 = Math.round(aggVolL * baseSandRatio * 2.65);
    const gravelM3 = mix.isMortar ? 0 : Math.round(aggVolL * (1 - baseSandRatio) * 2.65);
    const freshDensity = cementM3 + waterM3 + sandM3 + gravelM3;

    // Totales para la obra
    const totCementKg = cementM3 * totalVol;
    const totBags25 = Math.ceil(totCementKg / 25);
    const totWaterL = waterM3 * totalVol;
    const totSandKg = sandM3 * totalVol;
    const totGravelKg = gravelM3 * totalVol;

    // Conversión a medidas de obra chilenas (densidad aparente suelta: arena 1500 kg/m³, gravilla 1480 kg/m³)
    const totSandM3 = totSandKg / 1500;
    const totGravelM3 = totGravelKg / 1480;
    const sandWheel = (totSandM3 * 1000) / 90;       // Carretillas concreteras 90 L
    const gravelWheel = (totGravelM3 * 1000) / 90;
    const sandBuckets = (totSandM3 * 1000) / 20;     // Baldes de obra 20 L
    const gravelBuckets = (totGravelM3 * 1000) / 20;

    // Receta exacta POR CADA 1 SACO DE 25 KG
    const bagsPerM3 = cementM3 / 25;
    const waterPerBag = waterM3 / bagsPerM3;
    const sandBucketsPerBag = ((sandM3 / 1500) * 1000 / 20) / bagsPerM3;
    const gravelBucketsPerBag = ((gravelM3 / 1480) * 1000 / 20) / bagsPerM3;
    const sandShovelsPerBag = sandBucketsPerBag * 4;     // ~5 L por palada colmada
    const gravelShovelsPerBag = gravelBucketsPerBag * 4;

    $('cOutVol').textContent = `${fmt(totalVol, 2)} m³`;
    $('cOutBags').textContent = `${fmtInt(totBags25)} sacos`;
    $('cOutWater').textContent = `${fmtInt(totWaterL)} L`;

    // Render Modo Obra
    $('cObraTotals').innerHTML = `
      <strong>Materiales totales a pedir (${mix.name})</strong>
      <ul class="cm-list">
        <li><span>Cemento (sacos de 25 kg)</span><b>${fmtInt(totBags25)} sacos (${fmtInt(totCementKg)} kg)</b></li>
        <li><span>Arena gruesa lavada</span><b>${fmt(totSandM3, 2)} m³ · ${fmt(sandWheel, 1)} carret. · ${fmtInt(sandBuckets)} baldes</b></li>
        ${!mix.isMortar ? `<li><span>${dn === '40' ? 'Ripio 40 mm' : 'Gravilla 20 mm'}</span><b>${fmt(totGravelM3, 2)} m³ · ${fmt(gravelWheel, 1)} carret. · ${fmtInt(gravelBuckets)} baldes</b></li>` : ''}
        <li><span>Agua limpia total</span><b>${fmtInt(totWaterL)} L (${fmt(totWaterL / 20, 1)} baldes de 20 L)</b></li>
      </ul>`;

    $('cObraPerBag').innerHTML = `
      <strong>Receta fácil en betonera (por cada 1 saco de 25 kg):</strong>
      <ul class="cm-list">
        <li><span>1 saco de cemento (25 kg)</span><b>Base</b></li>
        <li><span>Arena</span><b>${fmt(sandBucketsPerBag, 1)} baldes de 20 L (~${fmtInt(sandShovelsPerBag)} paladas)</b></li>
        ${!mix.isMortar ? `<li><span>${dn === '40' ? 'Ripio' : 'Gravilla'}</span><b>${fmt(gravelBucketsPerBag, 1)} baldes de 20 L (~${fmtInt(gravelShovelsPerBag)} paladas)</b></li>` : ''}
        <li><span>Agua (ajustar si arena está húmeda)</span><b>${fmt(waterPerBag, 1)} litros</b></li>
      </ul>`;

    // Render Modo Técnico IDIEM
    $('cTecTable').innerHTML = `
      <strong>Tabla técnica Faury–IDIEM / NCh 170 (${mix.name})</strong>
      <table class="cm-table">
        <thead><tr><th>Material</th><th>Por 1 m³</th><th>Total (${fmt(totalVol, 2)} m³)</th></tr></thead>
        <tbody>
          <tr><td>Cemento grado corriente</td><td>${fmtInt(cementM3)} kg (${fmt(bagsPerM3, 1)} sacos)</td><td>${fmtInt(totCementKg)} kg (${fmtInt(totBags25)} sacos)</td></tr>
          <tr><td>Agua efectiva</td><td>${fmtInt(waterM3)} L</td><td>${fmtInt(totWaterL)} L</td></tr>
          <tr><td>Arena seca (SSS)</td><td>${fmtInt(sandM3)} kg (${fmt(sandM3 / 1500, 2)} m³)</td><td>${fmtInt(totSandKg)} kg (${fmt(totSandM3, 2)} m³)</td></tr>
          ${!mix.isMortar ? `<tr><td>${dn === '40' ? 'Ripio Dn 40 mm' : 'Gravilla Dn 20 mm'}</td><td>${fmtInt(gravelM3)} kg (${fmt(gravelM3 / 1480, 2)} m³)</td><td>${fmtInt(totGravelKg)} kg (${fmt(totGravelM3, 2)} m³)</td></tr>` : ''}
        </tbody>
      </table>`;

    $('cTecMeta').innerHTML = `
      <strong>Parámetros de control técnico:</strong>
      <ul class="cm-list">
        <li><span>Razón agua / cemento (a/c)</span><b>${fmt(mix.ac, 2)}</b></li>
        <li><span>Docilidad (Cono de Abrams)</span><b>${slump === 'fluida' ? '10 – 12 cm' : '6 – 8 cm'}</b></li>
        <li><span>Densidad fresca teórica</span><b>${fmtInt(freshDensity)} kg/m³</b></li>
        <li><span>Uso recomendado</span><b>${mix.use}</b></li>
      </ul>`;

    if (concreteMode === 'obra') {
      lastConcreteSummary = [
        `DOSIFICACIÓN OBRA · ${mix.name} (Sacos 25 kg)`,
        `Volumen con ${Math.round(waste * 100)}% pérdida: ${fmt(totalVol, 2)} m³`,
        `TOTALES: ${fmtInt(totBags25)} sacos cemento 25 kg | Arena: ${fmt(totSandM3, 2)} m³ (${fmt(sandWheel, 1)} carret.)${!mix.isMortar ? ` | ${dn === '40' ? 'Ripio' : 'Gravilla'}: ${fmt(totGravelM3, 2)} m³ (${fmt(gravelWheel, 1)} carret.)` : ''} | Agua: ${fmtInt(totWaterL)} L`,
        `POR CADA 1 SACO: ${fmt(sandBucketsPerBag, 1)} baldes arena${!mix.isMortar ? ` + ${fmt(gravelBucketsPerBag, 1)} baldes ${dn === '40' ? 'ripio' : 'gravilla'}` : ''} + ${fmt(waterPerBag, 1)} L agua`,
        `Calculado en palmaestro.xyz/p/cubicacion.html`
      ].join('\n');
    } else {
      lastConcreteSummary = [
        `DOSIFICACIÓN TÉCNICA IDIEM / NCh 170 · ${mix.name}`,
        `Volumen total: ${fmt(totalVol, 2)} m³ | a/c = ${fmt(mix.ac, 2)} | Dn = ${dn} mm | Cono: ${slump === 'fluida' ? '10-12' : '6-8'} cm`,
        `Por m³: Cemento ${fmtInt(cementM3)} kg | Agua ${fmtInt(waterM3)} L | Arena ${fmtInt(sandM3)} kg${!mix.isMortar ? ` | Árido grueso ${fmtInt(gravelM3)} kg` : ''} | Densidad ${fmtInt(freshDensity)} kg/m³`,
        `Total obra: ${fmtInt(totBags25)} sacos 25 kg (${fmtInt(totCementKg)} kg) | Arena ${fmt(totSandM3, 2)} m³${!mix.isMortar ? ` | Grueso ${fmt(totGravelM3, 2)} m³` : ''} | Agua ${fmtInt(totWaterL)} L`,
        `Calculado en palmaestro.xyz/p/cubicacion.html`
      ].join('\n');
    }
    postHeight();
  }

  ['cGrade', 'cRadL', 'cRadA', 'cRadE', 'cPilA', 'cPilB', 'cPilH', 'cPilN', 'cVolDirect', 'cMortArea', 'cMortMm', 'cDn', 'cSlump', 'cWaste'].forEach((id) => {
    $(id).addEventListener('input', calcConcrete);
    $(id).addEventListener('change', calcConcrete);
  });
  $('btnCopyConcrete').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(lastConcreteSummary); showToast('Dosificación copiada para WhatsApp'); }
    catch (_) { showToast('No se pudo copiar automáticamente'); }
  });

  // ==================== MÓDULO 2: CERÁMICOS Y PORCELANATOS ====================
  const TILE_PRESETS = {
    '30x30':  { w: 30, l: 30,  boxM2: 1.80, thickMm: 7.5 },
    '30x60':  { w: 30, l: 60,  boxM2: 1.44, thickMm: 8.5 },
    '45x45':  { w: 45, l: 45,  boxM2: 2.02, thickMm: 8.5 },
    '60x60':  { w: 60, l: 60,  boxM2: 1.44, thickMm: 9.5 },
    '60x120': { w: 60, l: 120, boxM2: 1.44, thickMm: 10.0 },
    '20x120': { w: 20, l: 120, boxM2: 1.44, thickMm: 9.5 }
  };

  let tileSurfaces = [
    { id: 1, name: 'Muro baño A', w: 2.4, h: 2.3, qty: 2 },
    { id: 2, name: 'Muro baño B', w: 1.8, h: 2.3, qty: 2 }
  ];
  let tileSeq = 3;
  let lastTilesSummary = '';

  function renderTileSurfaces() {
    const box = $('tileSurfacesList');
    box.innerHTML = tileSurfaces.map((s) => `
      <div class="cm-wall-row" data-tid="${s.id}">
        <label class="cm-field"><span>Muro / Piso</span><input type="text" data-k="name" value="${s.name.replace(/"/g, '&quot;')}" /></label>
        <label class="cm-field"><span>Ancho (m)</span><input type="number" data-k="w" min="0.1" step="0.1" value="${s.w}" /></label>
        <label class="cm-field"><span>Alto/Largo (m)</span><input type="number" data-k="h" min="0.1" step="0.1" value="${s.h}" /></label>
        <label class="cm-field"><span>Cant.</span><input type="number" data-k="qty" min="1" step="1" value="${s.qty}" /></label>
        <button type="button" class="cm-wall-del" data-tdel="${s.id}" title="Quitar superficie" aria-label="Quitar superficie">&times;</button>
      </div>
    `).join('');

    box.querySelectorAll('.cm-wall-row').forEach((row) => {
      const id = Number(row.dataset.tid);
      row.querySelectorAll('input').forEach((inp) => {
        inp.addEventListener('input', () => {
          const item = tileSurfaces.find((x) => x.id === id);
          if (!item) return;
          const k = inp.dataset.k;
          item[k] = k === 'name' ? inp.value : Math.max(0, Number(inp.value) || 0);
          calcTiles();
        });
      });
      const del = row.querySelector('[data-tdel]');
      if (del) {
        del.addEventListener('click', () => {
          if (tileSurfaces.length <= 1) { showToast('Deja al menos una superficie'); return; }
          tileSurfaces = tileSurfaces.filter((x) => x.id !== id);
          renderTileSurfaces();
          calcTiles();
        });
      }
    });
    postHeight();
  }

  function calcTiles() {
    const grossArea = tileSurfaces.reduce((acc, s) => acc + (Number(s.w) || 0) * (Number(s.h) || 0) * Math.max(1, Number(s.qty) || 1), 0);
    const doors = Math.max(0, Number($('tDoors').value) || 0) * 1.6;
    const windows = Math.max(0, Number($('tWindows').value) || 0) * 1.44;
    const extra = Math.max(0, Number($('tExtraDeduct').value) || 0);
    const deduct = doors + windows + extra;
    const netArea = Math.max(0, grossArea - deduct);

    const material = $('tMaterial').value; // ceramica | porcelanato
    const fmtKey = $('tFormat').value;
    const preset = TILE_PRESETS[fmtKey];
    $('tCustomDimRow').hidden = fmtKey !== 'custom';
    const tileW = preset ? preset.w : Math.max(5, Number($('tCustomW').value) || 30);
    const tileL = preset ? preset.l : Math.max(5, Number($('tCustomL').value) || 60);
    const thickMm = preset ? preset.thickMm : (material === 'porcelanato' ? 9.5 : 8.0);
    const maxSide = Math.max(tileW, tileL);

    const boxM2 = Math.max(0.2, Number($('tBoxM2').value) || 1.44);
    const wastePct = Math.max(0, Number($('tPattern').value) || 10);
    const areaWithWaste = netArea * (1 + wastePct / 100);
    const boxes = areaWithWaste > 0 ? Math.ceil(areaWithWaste / boxM2) : 0;
    const boughtM2 = boxes * boxM2;

    const tileAreaM2 = (tileW / 100) * (tileL / 100);
    const totalTiles = boughtM2 > 0 ? Math.ceil(boughtM2 / tileAreaM2) : 0;

    // Llana dentada y rendimiento adhesivo (Guía Maestra de Bolsillo Chile)
    let trowelMm = 8;
    let adhKgPerM2 = 5.0;
    let doubleButter = false;
    if (maxSide <= 30) { trowelMm = 6; adhKgPerM2 = 4.0; }
    else if (maxSide <= 45) { trowelMm = 8; adhKgPerM2 = 5.0; }
    else if (maxSide <= 60) { trowelMm = 10; adhKgPerM2 = 6.2; doubleButter = material === 'porcelanato'; }
    else { trowelMm = 12; adhKgPerM2 = 7.5; doubleButter = true; }
    if (doubleButter && maxSide <= 60) adhKgPerM2 = 6.8;

    const substrate = $('tSubstrate').value;
    let adhType = material === 'porcelanato'
      ? 'Adhesivo flexible porcelanato (tipo C2 / AC especial)'
      : 'Adhesivo cerámico estándar (tipo AC / C1)';
    if (substrate === 'tabique') {
      adhType = 'Adhesivo en pasta o flexible DA / C2 (apto para tabique yeso-cartón RH / fibrocemento)';
    }

    const totalAdhKg = netArea * adhKgPerM2 * 1.05; // +5% pérdida mezcla
    const adhBags25 = totalAdhKg > 0 ? Math.ceil(totalAdhKg / 25) : 0;

    // Fragüe (kg/m²) = ((L + A) / (L * A)) * espesor_mm * junta_mm * 1.6 / 10 (con L,A en cm)
    const jointMm = Math.max(1, Number($('tJoint').value) || 3);
    const groutKgPerM2 = ((tileL + tileW) / (tileL * tileW)) * thickMm * jointMm * 0.16;
    const totalGroutKg = netArea * groutKgPerM2 * 1.15; // +15% pérdida en aplicación
    const groutBags1kg = totalGroutKg > 0 ? Math.ceil(totalGroutKg) : 0;

    // Crucetas / separadores (~3 por palmeta en muro/piso)
    const spacers = totalTiles > 0 ? Math.ceil((totalTiles * 3) / 50) * 50 : 0;

    // Costo referencial opcional en CLP
    const priceM2 = Math.max(0, Number($('tPriceM2').value) || 0);
    const estCostClp = Math.round(boughtM2 * priceM2);

    $('tOutNetArea').textContent = `${fmt(netArea, 1)} m²`;
    $('tOutBoxes').textContent = `${fmtInt(boxes)} cajas`;
    $('tOutAdhBags').textContent = `${fmtInt(adhBags25)} sacos`;

    $('tOutBreakdown').innerHTML = `
      <strong>Lista de compra (${material === 'porcelanato' ? 'Porcelanato' : 'Cerámica'} ${tileW}×${tileL} cm)</strong>
      <ul class="cm-list">
        <li><span>Superficie bruta / descuentos</span><b>${fmt(grossArea, 1)} m² / -${fmt(deduct, 1)} m²</b></li>
        <li><span>Área con ${wastePct}% merma cortes</span><b>${fmt(areaWithWaste, 2)} m²</b></li>
        <li><span>Cajas a comprar (${fmt(boxM2, 2)} m²/caja)</span><b>${fmtInt(boxes)} cajas (${fmt(boughtM2, 2)} m² · ~${fmtInt(totalTiles)} palmetas)</b></li>
        <li><span>Adhesivo (sacos de 25 kg)</span><b>${fmtInt(adhBags25)} sacos (~${fmt(totalAdhKg, 1)} kg)</b></li>
        <li><span>Fragüe (junta ${jointMm} mm)</span><b>${fmt(totalGroutKg, 1)} kg (pedir ${fmtInt(groutBags1kg)} kg)</b></li>
        <li><span>Crucetas / separadores (${jointMm} mm)</span><b>~${fmtInt(spacers)} unidades</b></li>
        ${estCostClp > 0 ? `<li><span>Costo estimado revestimiento</span><b>$${estCostClp.toLocaleString('es-CL')} CLP</b></li>` : ''}
      </ul>`;

    $('tOutSpecs').innerHTML = `
      <strong>Especificación técnica de pegado:</strong>
      <ul class="cm-list">
        <li><span>Adhesivo recomendado</span><b>${adhType}</b></li>
        <li><span>Llana dentada sugerida</span><b>${trowelMm} × ${trowelMm} mm${doubleButter ? ' + doble encolado' : ''}</b></li>
        <li><span>Corte recomendado</span><b>${material === 'porcelanato' ? 'Disco diamantado borde continuo / turbo fino porcelanato' : 'Cortadora manual o disco continuo cerámica'}</b></li>
      </ul>`;

    $('tOutTip').innerHTML = material === 'porcelanato'
      ? '<strong>Dato de obra:</strong> El porcelanato absorbe menos de 0,5% de agua — nunca uses adhesivo estándar de cerámica porque se despega. En palmetas de 60×60 cm o más aplica <strong>doble encolado</strong> (muro/piso + reverso de palmeta).'
      : '<strong>Dato de obra:</strong> Revisa que todas las cajas sean del mismo <strong>lote y tono</strong> antes de pegar, y deja mínimo 24 horas antes de fraguar.';

    lastTilesSummary = [
      `CUBICACIÓN CERÁMICOS / PORCELANATO · Pa´l Maestro`,
      `Material: ${material === 'porcelanato' ? 'Porcelanato' : 'Cerámica'} ${tileW}×${tileL} cm`,
      `Área neta: ${fmt(netArea, 1)} m² | Con ${wastePct}% merma: ${fmt(areaWithWaste, 2)} m²`,
      `Cajas a comprar (${fmt(boxM2, 2)} m²/caja): ${fmtInt(boxes)} cajas (${fmt(boughtM2, 2)} m²)${estCostClp > 0 ? ` · Ref: $${estCostClp.toLocaleString('es-CL')} CLP` : ''}`,
      `Adhesivo: ${fmtInt(adhBags25)} sacos 25 kg (${adhType}) · Llana ${trowelMm} mm${doubleButter ? ' + doble encolado' : ''}`,
      `Fragüe junta ${jointMm} mm: ${fmtInt(groutBags1kg)} kg | Separadores: ~${fmtInt(spacers)} u.`,
      `Calculado en palmaestro.xyz/p/cubicacion.html`
    ].join('\n');
    postHeight();
  }

  $('tFormat').addEventListener('change', () => {
    const p = TILE_PRESETS[$('tFormat').value];
    if (p) $('tBoxM2').value = p.boxM2;
    calcTiles();
  });
  $('btnAddTileSurf').addEventListener('click', () => {
    tileSurfaces.push({ id: tileSeq++, name: `Superficie ${tileSeq - 1}`, w: 2.4, h: 2.3, qty: 1 });
    renderTileSurfaces();
    calcTiles();
  });
  $('btnImportWallsFromPaint').addEventListener('click', () => {
    tileSurfaces = walls.map((w, i) => ({ id: i + 1, name: w.name, w: w.w, h: w.h, qty: w.qty }));
    tileSeq = tileSurfaces.length + 1;
    $('tDoors').value = $('pDoors').value;
    $('tWindows').value = $('pWindows').value;
    $('tExtraDeduct').value = $('pExtraDeduct').value;
    renderTileSurfaces();
    calcTiles();
    showToast('Muros y descuentos importados desde Pintura');
  });
  ['tDoors', 'tWindows', 'tExtraDeduct', 'tMaterial', 'tCustomW', 'tCustomL', 'tBoxM2', 'tPattern', 'tJoint', 'tPriceM2', 'tSubstrate'].forEach((id) => {
    $(id).addEventListener('input', calcTiles);
    $(id).addEventListener('change', calcTiles);
  });
  $('btnCopyTiles').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(lastTilesSummary); showToast('Cubicación de cerámicos copiada para WhatsApp'); }
    catch (_) { showToast('No se pudo copiar automáticamente'); }
  });

  // ==================== MÓDULO 4: ENFIERRADURA Y ALAMBRE N°18 (NCh 204 / NCh 430) ====================
  const REBAR_KG_M = { 6: 0.222, 8: 0.395, 10: 0.617, 12: 0.888, 16: 1.578 };
  let lastFierroSummary = '';

  function renderRebarSectionSvg(bCm, hCm, coverCm, numBars, mainDia, stirDia) {
    const svg = $('fSectionSvg');
    if (!svg) return;
    const maxDim = Math.max(bCm, hCm, 10);
    const scale = 132 / maxDim;
    const rw = bCm * scale;
    const rh = hCm * scale;
    const rx = (260 - rw) / 2;
    const ry = (190 - rh) / 2;
    const cpx = Math.max(8, Math.min(rw * 0.28, coverCm * scale));
    const sx = rx + cpx, sy = ry + cpx, sw = Math.max(20, rw - cpx * 2), sh = Math.max(20, rh - cpx * 2);

    const pts = [
      [sx + 5, sy + 5], [sx + sw - 5, sy + 5],
      [sx + 5, sy + sh - 5], [sx + sw - 5, sy + sh - 5]
    ];
    if (numBars >= 6) {
      pts.push([sx + 5, sy + sh / 2], [sx + sw - 5, sy + sh / 2]);
    }
    if (numBars >= 8) {
      pts.push([sx + sw / 2, sy + 5], [sx + sw / 2, sy + sh - 5]);
    }

    const barsSvg = pts.slice(0, numBars).map(([cx, cy]) =>
      `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.8" fill="#C92325" stroke="#1F2536" stroke-width="1.5"/>`
    ).join('');

    svg.innerHTML = `
      <rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" rx="3" fill="#CBD5E1" stroke="#1F2536" stroke-width="2.2"/>
      <rect x="${sx.toFixed(1)}" y="${sy.toFixed(1)}" width="${sw.toFixed(1)}" height="${sh.toFixed(1)}" rx="5" fill="none" stroke="#1C2754" stroke-width="2.4"/>
      <path d="M ${(sx + sw - 4).toFixed(1)} ${(sy + 4).toFixed(1)} l -10 10" stroke="#1C2754" stroke-width="2.2" stroke-linecap="round"/>
      ${barsSvg}
      <text x="130" y="${(ry - 7).toFixed(1)}" text-anchor="middle" fill="#1F2536" font-family="sans-serif" font-size="11" font-weight="900">b = ${bCm} cm · Recubr. ${coverCm} cm</text>
      <text x="130" y="${(ry + rh + 16).toFixed(1)}" text-anchor="middle" fill="#1C2754" font-family="sans-serif" font-size="10.5" font-weight="800">${numBars}Ø${mainDia} + EØ${stirDia} (gancho 135°)</text>
    `;
  }

  function calcFierro() {
    const elemNames = { pilar: 'Pilar', cadena: 'Cadena / Viga', sobrecimiento: 'Sobrecimiento armado' };
    const elem = elemNames[$('fElem').value] || 'Pilar';
    const barLen = Number($('fBarLen').value) || 6;
    const b = Math.max(10, Number($('fB').value) || 20);
    const h = Math.max(10, Number($('fH').value) || 20);
    const len = Math.max(0.3, Number($('fLen').value) || 2.5);
    const qty = Math.max(1, Math.floor(Number($('fQty').value) || 1));
    const numBars = Number($('fNumBars').value) || 4;
    const mainDia = Number($('fMainDia').value) || 10;
    const cover = Math.max(1.5, Number($('fCover').value) || 2.5);
    const stirDia = Number($('fStirDia').value) || 6;
    const stirSpCm = Math.max(5, Number($('fStirSp').value) || 15);
    const extraEndCm = Math.max(0, Number($('fExtraEnd').value) || 0);

    // 1. Barras longitudinales (incluye patas/empalmes en extremos + 5% despunte)
    const singleBarLenM = len + (extraEndCm / 100);
    const totalMainM = singleBarLenM * numBars * qty;
    const mainTiras = Math.ceil((totalMainM * 1.05) / barLen);
    const mainKg = totalMainM * (REBAR_KG_M[mainDia] || 0.617);

    // 2. Estribos (núcleo interior + 2 ganchos sísmicos de 10 cm a 135°)
    const coreB = Math.max(5, b - 2 * cover);
    const coreH = Math.max(5, h - 2 * cover);
    const hookCm = 20; // 2 ganchos sísmicos de 10 cm c/u
    const stirDevCm = 2 * (coreB + coreH) + hookCm;
    const stirDevM = stirDevCm / 100;
    const stirsPerElem = Math.floor((len * 100) / stirSpCm) + 1;
    const totalStirs = stirsPerElem * qty;
    const totalStirM = totalStirs * stirDevM;
    const stirTiras = Math.ceil((totalStirM * 1.08) / barLen);
    const stirKg = totalStirM * (REBAR_KG_M[stirDia] || 0.222);

    // 3. Alambre negro recocido N°18 (~14 g por amarra doble + 15% pérdida en obra)
    const totalTies = totalStirs * numBars;
    const wireKg = Math.max(0.5, (totalTies * 0.014) * 1.15);
    const totalSteelKg = mainKg + stirKg;
    const overlapCm = Math.round((40 * mainDia) / 10);

    $('fOutMainLbl').textContent = `Ø${mainDia} (${barLen} m)`;
    $('fOutStirLbl').textContent = `Ø${stirDia} (${barLen} m)`;
    $('fOutMainTiras').textContent = `${fmtInt(mainTiras)} tiras`;
    $('fOutStirTiras').textContent = `${fmtInt(stirTiras)} tiras`;
    $('fOutWire').textContent = `${fmt(wireKg, 1)} kg`;

    renderRebarSectionSvg(b, h, cover, numBars, mainDia, stirDia);

    $('fExplainConfig').innerHTML = `
      <strong>Qué estás configurando:</strong> ${qty} ${elem.toLowerCase()}(s) de <strong>${b} × ${h} cm</strong> y <strong>${fmt(len, 2)} m</strong> de largo, armado con <strong>${numBars} barras Ø${mainDia} mm</strong> y estribos <strong>Ø${stirDia} mm cada ${stirSpCm} cm</strong> (recubrimiento libre ${cover} cm). Longitud de traslape mínimo referencial (40·Ø): <strong>${overlapCm} cm</strong>.`;

    $('fOutBreakdown').innerHTML = `
      <strong>Materiales totales a comprar (tiras de ${barLen} m)</strong>
      <ul class="cm-list">
        <li><span>Fierro longitudinal Ø${mainDia} mm</span><b>${fmtInt(mainTiras)} tiras (${fmt(totalMainM, 1)} m · ${fmt(mainKg, 1)} kg)</b></li>
        <li><span>Fierro estribos Ø${stirDia} mm</span><b>${fmtInt(stirTiras)} tiras (${fmtInt(totalStirs)} estribos · ${fmt(stirKg, 1)} kg)</b></li>
        <li><span>Alambre negro recocido N°18</span><b>${fmt(wireKg, 1)} kg (${fmtInt(totalTies)} amarras dobles)</b></li>
        <li><span>Peso total aproximado de acero</span><b>${fmt(totalSteelKg, 1)} kg</b></li>
      </ul>`;

    $('fOutExplainResult').innerHTML = `
      <strong>Cómo se obtuvo este resultado (paso a paso):</strong>
      <ul class="cm-list">
        <li><span>Núcleo interior del estribo</span><b>${fmt(coreB, 1)} × ${fmt(coreH, 1)} cm (descontando 2×${cover} cm)</b></li>
        <li><span>Desarrollo de 1 estribo (+2 ganchos 135°)</span><b>${fmt(stirDevCm, 0)} cm (${fmt(stirDevM, 2)} m)</b></li>
        <li><span>Estribos por elemento</span><b>${stirsPerElem} u. (cada ${stirSpCm} cm en ${fmt(len, 2)} m)</b></li>
        <li><span>Largo por barra principal (+patas/empalme)</span><b>${fmt(singleBarLenM, 2)} m × ${numBars} barras × ${qty} u.</b></li>
      </ul>`;

    lastFierroSummary = [
      `CUBICACIÓN ENFIERRADURA · Pa´l Maestro`,
      `Elemento: ${qty}x ${elem} (${b}×${h} cm, largo ${fmt(len, 2)} m)`,
      `Configuración: ${numBars}Ø${mainDia} + Estribos Ø${stirDia}@${stirSpCm} cm (recubrimiento ${cover} cm)`,
      `Fierro Ø${mainDia} mm: ${fmtInt(mainTiras)} tiras de ${barLen} m (${fmt(mainKg, 1)} kg)`,
      `Fierro Ø${stirDia} mm (estribos): ${fmtInt(stirTiras)} tiras de ${barLen} m (${fmtInt(totalStirs)} estribos de ${fmt(stirDevCm, 0)} cm)`,
      `Alambre recocido N°18: ${fmt(wireKg, 1)} kg (${fmtInt(totalTies)} amarras)`,
      `Calculado en palmaestro.xyz/p/cubicacion.html?tab=fierro`
    ].join('\n');
    postHeight();
  }

  ['fElem', 'fBarLen', 'fB', 'fH', 'fLen', 'fQty', 'fNumBars', 'fMainDia', 'fCover', 'fStirDia', 'fStirSp', 'fExtraEnd'].forEach((id) => {
    $(id).addEventListener('input', calcFierro);
    $(id).addEventListener('change', calcFierro);
  });
  $('btnCopyFierro').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(lastFierroSummary); showToast('Cubicación de enfierradura copiada para WhatsApp'); }
    catch (_) { showToast('No se pudo copiar automáticamente'); }
  });

  // ==================== MÓDULO 5: TABIQUERÍA METALCON ====================
  let lastMetalconSummary = '';
  const BOARD_NAMES = {
    ST: 'Yeso-Cartón ST (gris estándar)',
    RH: 'Yeso-Cartón RH (verde · húmedo)',
    RF: 'Yeso-Cartón RF (rojo · cortafuego)',
    FC: 'Fibrocemento / Internit'
  };

  function calcMetalcon() {
    const l = Math.max(0.5, Number($('mL').value) || 4.2);
    const h = Math.max(1, Number($('mH').value) || 2.4);
    const qty = Math.max(1, Math.floor(Number($('mQty').value) || 1));
    const doors = Math.max(0, Number($('mDoors').value) || 0);
    const windows = Math.max(0, Number($('mWindows').value) || 0);
    const spacing = Number($('mSpacing').value) || 0.4;
    const faces = Number($('mFaces').value) || 2;
    const boardKey = $('mBoard').value;
    const insul = $('mInsul').value === 'yes';

    const totalL = l * qty;
    const grossArea = totalL * h;
    const deduct = doors * 1.6 + windows * 1.44;
    const netArea = Math.max(0.5, grossArea - deduct);

    // Canales U (piso + cielo, tiras de 3 m + 10% pérdida)
    const canalesTiras = Math.ceil(((totalL * 2) * 1.1) / 3);
    // Montantes C (cada spacing + 1 cierre por muro + 2 refuerzos por puerta/ventana)
    const studsPerWall = Math.ceil(l / spacing) + 1;
    const totalStuds = studsPerWall * qty + (doors + windows) * 2;
    const studLen = h <= 2.4 ? '2,40 m' : '3,00 m';

    // Planchas 1,20 × 2,40 m (2,88 m² c/u + 10% cortes)
    const boardAreaTotal = netArea * faces * 1.1;
    const boardsCount = Math.ceil(boardAreaTotal / 2.88);

    // Tornillos y terminación
    const screwsFraming = Math.ceil(totalStuds * 6 * 1.15); // cabeza lenteja metal-metal
    const screwsBoard = Math.ceil(boardsCount * 38 * 1.1);  // trompeta punta fina CRS
    const tapeM = Math.ceil(netArea * faces * 1.6);
    const compoundKg = Math.ceil(netArea * faces * 0.85);
    const insulRolls = insul ? Math.ceil((netArea * 1.05) / 14.4) : 0;

    $('mOutArea').textContent = `${fmt(netArea, 1)} m²`;
    $('mOutBoards').textContent = `${fmtInt(boardsCount)} planchas`;
    $('mOutStuds').textContent = `${fmtInt(totalStuds)} mont.`;

    $('mOutBreakdown').innerHTML = `
      <strong>Lista de materiales (${BOARD_NAMES[boardKey]})</strong>
      <ul class="cm-list">
        <li><span>Canales U (tiras de 3 m · piso/cielo)</span><b>${fmtInt(canalesTiras)} tiras</b></li>
        <li><span>Montantes C (${studLen} · c/${Math.round(spacing * 100)} cm + vanos)</span><b>${fmtInt(totalStuds)} tiras</b></li>
        <li><span>Planchas ${boardKey} (1,20 × 2,40 m · ${faces} cara/s)</span><b>${fmtInt(boardsCount)} planchas</b></li>
        <li><span>Tornillos lenteja 8×1/2" (estructura)</span><b>~${fmtInt(screwsFraming)} u.</b></li>
        <li><span>Tornillos trompeta CRS 6×1" (plancha)</span><b>~${fmtInt(screwsBoard)} u.</b></li>
        ${insul ? `<li><span>Lana mineral/vidrio (rollo ~14,4 m²)</span><b>${fmtInt(insulRolls)} rollo(s) (${fmt(netArea, 1)} m²)</b></li>` : ''}
        <li><span>Cinta junta + masilla base</span><b>${fmtInt(tapeM)} m cinta · ${fmtInt(compoundKg)} kg masilla</b></li>
      </ul>`;

    $('mOutTip').innerHTML = boardKey === 'RH'
      ? '<strong>Dato de obra (baño/cocina):</strong> Usa siempre plancha <strong>RH (verde)</strong>, montantes cada <strong>40 cm</strong> si pegarás cerámica y sello impermeable en encuentros con ducha.'
      : '<strong>Dato de obra:</strong> Para perfiles livianos (0,5 mm) usa tornillo <strong>punta fina hilo fino (CRS)</strong>; el punta broca es solo para acero estructural más grueso (≥ 0,85 mm).';

    lastMetalconSummary = [
      `CUBICACIÓN TABIQUERÍA METALCON · Pa´l Maestro`,
      `Tabique: ${qty}x (${l} × ${h} m) | Área neta: ${fmt(netArea, 1)} m² | ${faces} cara(s) | Montantes c/${Math.round(spacing * 100)} cm`,
      `Canales U (3 m): ${fmtInt(canalesTiras)} tiras | Montantes C (${studLen}): ${fmtInt(totalStuds)} tiras`,
      `Planchas ${BOARD_NAMES[boardKey]} (1,20×2,40 m): ${fmtInt(boardsCount)} planchas`,
      `Tornillos: ~${fmtInt(screwsFraming)} lenteja + ~${fmtInt(screwsBoard)} trompeta CRS`,
      `${insul ? `Aislación: ${fmtInt(insulRolls)} rollo(s) | ` : ''}Cinta junta: ${fmtInt(tapeM)} m | Masilla: ${fmtInt(compoundKg)} kg`,
      `Calculado en palmaestro.xyz/p/cubicacion.html?tab=metalcon`
    ].join('\n');
    postHeight();
  }

  ['mL', 'mH', 'mQty', 'mDoors', 'mWindows', 'mSpacing', 'mFaces', 'mBoard', 'mInsul'].forEach((id) => {
    $(id).addEventListener('input', calcMetalcon);
    $(id).addEventListener('change', calcMetalcon);
  });
  $('btnCopyMetalcon').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(lastMetalconSummary); showToast('Lista Metalcon copiada para WhatsApp'); }
    catch (_) { showToast('No se pudo copiar automáticamente'); }
  });

  // ==================== MÓDULO 6: CONVERSOR DE UNIDADES DE OBRA ====================
  const UNIT_SETS = {
    length: {
      base: 'mm',
      units: [
        { k: 'mm', name: 'Milímetros (mm)', toBase: 1 },
        { k: 'cm', name: 'Centímetros (cm)', toBase: 10 },
        { k: 'm',  name: 'Metros (m)', toBase: 1000 },
        { k: 'in', name: 'Pulgadas (")', toBase: 25.4 },
        { k: 'ft', name: 'Pies (ft)', toBase: 304.8 }
      ],
      chips: [
        { lbl: '1/4"', u: 'in', v: 0.25 }, { lbl: '3/8"', u: 'in', v: 0.375 },
        { lbl: '1/2"', u: 'in', v: 0.5 },  { lbl: '3/4"', u: 'in', v: 0.75 },
        { lbl: '1"', u: 'in', v: 1 },      { lbl: '2"', u: 'in', v: 2 },
        { lbl: '4"', u: 'in', v: 4 }
      ]
    },
    volume: {
      base: 'L',
      units: [
        { k: 'm3',     name: 'Metros cúbicos (m³)', toBase: 1000 },
        { k: 'L',      name: 'Litros (L)', toBase: 1 },
        { k: 'carret', name: 'Carretillas concreteras (90 L)', toBase: 90 },
        { k: 'balde',  name: 'Baldes de obra (20 L)', toBase: 20 },
        { k: 'palada', name: 'Paladas colmadas (~5 L)', toBase: 5 },
        { k: 'gal',    name: 'Galones Chile (3,785 L)', toBase: 3.785 }
      ],
      chips: [
        { lbl: '1 m³', u: 'm3', v: 1 }, { lbl: '1 carret.', u: 'carret', v: 1 },
        { lbl: '1 balde', u: 'balde', v: 1 }, { lbl: '1 tineta (5 gal)', u: 'gal', v: 5 }
      ]
    },
    mass: {
      base: 'kg',
      units: [
        { k: 'saco25', name: 'Sacos de cemento (25 kg)', toBase: 25 },
        { k: 'kg',     name: 'Kilogramos (kg)', toBase: 1 },
        { k: 'ton',    name: 'Toneladas (t)', toBase: 1000 },
        { k: 'm3ar',   name: 'm³ arena suelta (~1500 kg)', toBase: 1500 },
        { k: 'm3gr',   name: 'm³ gravilla suelta (~1480 kg)', toBase: 1480 }
      ],
      chips: [
        { lbl: '1 saco 25 kg', u: 'saco25', v: 1 }, { lbl: '10 sacos', u: 'saco25', v: 10 },
        { lbl: '1 m³ arena', u: 'm3ar', v: 1 },     { lbl: '1 ton', u: 'ton', v: 1 }
      ]
    }
  };

  function populateUnitSelect() {
    const set = UNIT_SETS[$('uCat').value] || UNIT_SETS.length;
    $('uFrom').innerHTML = set.units.map((u) => `<option value="${u.k}">${u.name}</option>`).join('');
    if ($('uCat').value === 'length') $('uFrom').value = 'in';
    $('uQuickChips').innerHTML = set.chips.map((c, idx) =>
      `<button type="button" class="cm-btn-mini" style="background:#FFD000;padding:5px 8px;font-size:11.5px;" data-uchip="${idx}">${c.lbl}</button>`
    ).join('');
    $('uQuickChips').querySelectorAll('[data-uchip]').forEach((b) => {
      b.addEventListener('click', () => {
        const ch = set.chips[Number(b.dataset.uchip)];
        if (ch) { $('uFrom').value = ch.u; $('uVal').value = ch.v; calcUnits(); }
      });
    });
    calcUnits();
  }

  function calcUnits() {
    const set = UNIT_SETS[$('uCat').value] || UNIT_SETS.length;
    const fromKey = $('uFrom').value;
    const fromObj = set.units.find((u) => u.k === fromKey) || set.units[0];
    const val = Number($('uVal').value) || 0;
    const baseVal = val * fromObj.toBase;

    $('uResults').innerHTML = `
      <strong>${fmt(val, val % 1 ? 2 : 0)} ${fromObj.name} equivale a:</strong>
      <ul class="cm-list">
        ${set.units.map((u) => {
          const out = baseVal / u.toBase;
          const dec = out >= 100 ? 1 : (out >= 1 ? 2 : 4);
          return `<li><span>${u.name}</span><b>${fmt(out, dec)}</b></li>`;
        }).join('')}
      </ul>`;
    postHeight();
  }

  $('uCat').addEventListener('change', populateUnitSelect);
  $('uFrom').addEventListener('change', calcUnits);
  $('uVal').addEventListener('input', calcUnits);

  // ==========================================================
  // MÓDULO 7: TECHOS Y CUBIERTAS (ZINC 5V, ACANALADO, TEJA, POLICARBONATO)
  // ==========================================================
  const ROOF_SPECS = {
    zinc5v: {
      name: 'Zinc-Alum 5V (0,35 mm)',
      usefulW: 0.80,
      grossW: 0.895,
      minSlope: 15,
      latLapLabel: '1 onda (9,5 cm)',
      fixPerM2: 6,
      fixName: 'Tornillos techo cabeza hex. + golilla neopreno (2")',
      usesSheets: true
    },
    zincOnd: {
      name: 'Zinc-Alum Acanalado (0,35 mm)',
      usefulW: 0.76,
      grossW: 0.851,
      minSlope: 18,
      latLapLabel: '1,5 ondas (9,1 cm)',
      fixPerM2: 6,
      fixName: 'Tornillos techo cabeza hex. + golilla neopreno (2")',
      usesSheets: true
    },
    teja: {
      name: 'Teja Asfáltica (paquete 3,0 m²)',
      usefulW: 1.0,
      grossW: 1.0,
      minSlope: 25,
      latLapLabel: 'traslape propio de lengüeta',
      fixPerM2: 40,
      fixName: 'Clavos techeros galvanizados 1 1/4" (o 4 por teja)',
      usesSheets: false
    },
    policarb: {
      name: 'Policarbonato Alveolar 6–8 mm (2,10 × 2,90 m)',
      usefulW: 2.10,
      grossW: 2.10,
      minSlope: 10,
      latLapLabel: 'unión con perfil conector H',
      fixPerM2: 5,
      fixName: 'Tornillos autoperforantes con golilla EPDM',
      usesSheets: false
    }
  };

  let lastRoofText = '';

  function renderRoofSvg(layout, spanTotal, halfRun, eave, slopePct, rafterLen, ridgeH) {
    const svg = $('rRoofSvg');
    if (!svg) return;
    const baseY = 122;
    const maxW = 240;
    const maxH = 74;
    const drawSpan = Math.max(spanTotal + (layout === '2aguas' ? eave * 2 : eave), 1);
    const visualH = Math.max(22, Math.min(maxH, (ridgeH / drawSpan) * maxW * 1.35));
    let html = '';
    if (layout === '2aguas') {
      const cx = 180;
      const lx = 60;
      const rx = 300;
      const wallL = lx + 20;
      const wallR = rx - 20;
      const topY = baseY - visualH;
      html +=
        '<rect x="' + wallL + '" y="' + baseY + '" width="' + (wallR - wallL) + '" height="22" fill="rgba(255,255,255,0.08)" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<line x1="' + lx + '" y1="' + baseY + '" x2="' + cx + '" y2="' + topY + '" stroke="#FFD000" stroke-width="5" stroke-linecap="round"/>' +
        '<line x1="' + cx + '" y1="' + topY + '" x2="' + rx + '" y2="' + baseY + '" stroke="#FFD000" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="' + cx + '" cy="' + topY + '" r="4.5" fill="#C92325" stroke="#FFF8EE" stroke-width="2"/>' +
        '<line x1="' + cx + '" y1="' + topY + '" x2="' + cx + '" y2="' + baseY + '" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="4 3"/>' +
        '<text x="' + (cx + 6) + '" y="' + (topY + visualH * 0.55) + '" fill="#38BDF8" font-size="11" font-weight="800">H=' + fmt(ridgeH, 2) + ' m</text>' +
        '<text x="' + (lx + 30) + '" y="' + (topY + visualH * 0.42 - 6) + '" fill="#FFD000" font-size="11" font-weight="900">Faldón ' + fmt(rafterLen, 2) + ' m</text>' +
        '<text x="' + cx + '" y="138" text-anchor="middle" fill="#FFF8EE" font-size="11" font-weight="700">Planta ' + fmt(spanTotal, 2) + ' m + 2 aleros de ' + fmt(eave, 2) + ' m (' + fmt(slopePct, 0) + '%)</text>';
    } else {
      const lx = 64;
      const rx = 296;
      const topY = baseY - visualH;
      html +=
        '<rect x="' + (lx + 10) + '" y="' + baseY + '" width="' + (rx - lx - 34) + '" height="22" fill="rgba(255,255,255,0.08)" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<line x1="' + lx + '" y1="' + topY + '" x2="' + rx + '" y2="' + baseY + '" stroke="#FFD000" stroke-width="5" stroke-linecap="round"/>' +
        '<line x1="' + lx + '" y1="' + topY + '" x2="' + lx + '" y2="' + baseY + '" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="4 3"/>' +
        '<text x="' + (lx + 6) + '" y="' + (topY + visualH * 0.55) + '" fill="#38BDF8" font-size="11" font-weight="800">ΔH=' + fmt(ridgeH, 2) + ' m</text>' +
        '<text x="186" y="' + (topY + visualH * 0.38 - 6) + '" fill="#FFD000" font-size="11" font-weight="900">Faldón real ' + fmt(rafterLen, 2) + ' m</text>' +
        '<text x="180" y="138" text-anchor="middle" fill="#FFF8EE" font-size="11" font-weight="700">Planta ' + fmt(spanTotal, 2) + ' m + alero ' + fmt(eave, 2) + ' m (' + fmt(slopePct, 0) + '%)</text>';
    }
    svg.innerHTML = html;
  }

  function calcTechos() {
    const typeKey = $('rType').value;
    const spec = ROOF_SPECS[typeKey] || ROOF_SPECS.zinc5v;
    const layout = $('rLayout').value;
    const front = Math.max(0.5, Number($('rFront').value) || 6.0);
    const span = Math.max(0.5, Number($('rSpan').value) || 4.0);
    const eave = Math.max(0, Number($('rEave').value) || 0);
    const slopePct = Math.max(5, Math.min(100, Number($('rSlope').value) || 25));
    const sheetLen = Number($('rSheetLen').value) || 3.0;
    const lapM = Math.max(0.10, (Number($('rLapCm').value) || 15) / 100);
    const wastePct = (Number($('rWaste').value) || 8) / 100;
    const membrane = $('rMembrane').value;

    $('rSheetLenBox').hidden = !spec.usesSheets;

    const faces = layout === '2aguas' ? 2 : 1;
    const horizRunPerFace = (layout === '2aguas' ? span / 2 : span) + eave;
    const slopeFactor = Math.sqrt(1 + Math.pow(slopePct / 100, 2));
    const angleDeg = Math.atan(slopePct / 100) * (180 / Math.PI);
    const rafterLen = horizRunPerFace * slopeFactor;
    const ridgeH = (layout === '2aguas' ? span / 2 : span) * (slopePct / 100);
    const realArea = front * rafterLen * faces;
    const areaWithWaste = realArea * (1 + wastePct);

    renderRoofSvg(layout, span, horizRunPerFace, eave, slopePct, rafterLen, ridgeH);

    const lowSlope = slopePct < spec.minSlope;
    $('rConfigSummary').innerHTML =
      '<strong>Geometría real calculada:</strong> Pendiente <strong>' + fmt(slopePct, 0) + '%</strong> (' + fmt(angleDeg, 1) + '° · factor inclinación ×' + fmt(slopeFactor, 3) + '). Cada faldón mide <strong>' + fmt(rafterLen, 2) + ' m</strong> inclinados con altura de cumbrera/desnivel de <strong>' + fmt(ridgeH, 2) + ' m</strong>.' +
      (lowSlope ? ' <strong style="color:#C92325;">OJO:</strong> para ' + spec.name + ' se recomienda mínimo <strong>' + spec.minSlope + '%</strong> de pendiente; con menor inclinación sube el traslape a 20–25 cm y aplica sellante en cada unión.' : ' Cumple la pendiente mínima recomendada (' + spec.minSlope + '%).');

    const lines = [];
    let mainUnits = 0;
    let mainLabel = 'Planchas totales';
    let fixCount = Math.ceil(realArea * spec.fixPerM2 * 1.1);
    let fixLabel = 'Tornillos techo';
    let tipHtml = '';

    if (spec.usesSheets) {
      const colsPerFace = Math.ceil(front / spec.usefulW);
      let rowsPerFace = 1;
      if (rafterLen > sheetLen) {
        rowsPerFace = 1 + Math.ceil((rafterLen - sheetLen) / Math.max(0.5, sheetLen - lapM));
      }
      const sheetsNet = colsPerFace * rowsPerFace * faces;
      mainUnits = Math.ceil(sheetsNet * (1 + wastePct));
      mainLabel = 'Planchas ' + fmt(sheetLen, 2) + ' m';
      const ridgePieces = layout === '2aguas' ? Math.ceil((front * 1.08) / 2.0) : Math.ceil((front * 1.08) / 2.0);
      const ridgeName = layout === '2aguas' ? 'Caballetes / cumbreras de 2 m' : 'Hojalatería remate contra muro (tiras 2 m)';
      const sealTubes = Math.max(1, Math.ceil((front * faces) / 8));

      lines.push(['Cubierta ' + spec.name, mainUnits + ' planchas de ' + fmt(sheetLen, 2) + ' m']);
      lines.push(['Distribución por faldón', colsPerFace + ' col. × ' + rowsPerFace + ' hilada(s) × ' + faces + ' agua(s)']);
      lines.push(['Traslapes aplicados', 'Lateral ' + spec.latLapLabel + ' · Longitudinal ' + Math.round(lapM * 100) + ' cm']);
      lines.push([ridgeName, ridgePieces + ' tiras (2,0 m c/u)']);
      lines.push([spec.fixName, fixCount + ' unidades (~' + Math.ceil(fixCount / 100) + ' caja(s) de 100)']);
      lines.push(['Sellante poliuretano / silicona neutra', sealTubes + ' cartucho(s)']);
      tipHtml = '<strong>Tip de techador:</strong> En Zinc-Alum atornilla siempre sobre la <strong>cresta (onda alta)</strong> sin aplastar la golilla de neopreno. Instala desde abajo hacia la cumbrera y en contra del viento predominante para evitar filtraciones.';
    } else if (typeKey === 'teja') {
      const mainPacks = Math.ceil(areaWithWaste / 3.0);
      const starterPacks = Math.max(1, Math.ceil((front * faces + (layout === '2aguas' ? front : 0)) / 9.0));
      mainUnits = mainPacks + starterPacks;
      mainLabel = 'Paquetes teja';
      fixLabel = 'Clavos techeros';
      const osbSheets = Math.ceil((realArea * 1.08) / (1.22 * 2.44));
      const nailKg = Math.max(1, Math.ceil(realArea / 10));
      const asphaltGlue = Math.max(1, Math.ceil(realArea / 25));

      lines.push(['Teja Asfáltica (cuerpo + arranque/cumbrera)', mainUnits + ' paquetes (' + mainPacks + ' cuerpo + ' + starterPacks + ' inicio/cumbrera)']);
      lines.push(['Base estructural OSB 11,1 mm (1,22×2,44 m)', osbSheets + ' planchas']);
      lines.push([spec.fixName, fixCount + ' clavos (~' + nailKg + ' kg)']);
      lines.push(['Pegamento asfáltico para remates/viento', asphaltGlue + ' tarro(s)']);
      tipHtml = '<strong>Tip de techador:</strong> La teja asfáltica <strong>exige base continua de OSB 11,1 mm</strong> (dejando 3 mm de dilatación entre planchas) y fieltro asfáltico #15 traslapado 10 cm. Nunca la instales directo sobre costaneras.';
    } else {
      const sheetLenPoly = rafterLen <= 2.9 ? 2.9 : 5.8;
      const cols = Math.ceil(front / spec.usefulW);
      const rows = Math.ceil(rafterLen / sheetLenPoly);
      mainUnits = Math.ceil(cols * rows * faces * (1 + wastePct));
      mainLabel = 'Planchas ' + fmt(sheetLenPoly, 1) + ' m';
      const hProfiles = Math.max(0, (cols - 1) * faces * Math.ceil(rafterLen / 5.8));
      const uProfiles = Math.ceil((front * 2 * faces) / 2.1);
      const tapeMeters = Math.ceil(front * 2 * faces);

      lines.push(['Policarbonato Alveolar 6–8 mm (2,10 × ' + fmt(sheetLenPoly, 1) + ' m)', mainUnits + ' planchas']);
      lines.push(['Perfil conector H (unión entre planchas)', hProfiles + ' tira(s) de 5,8 m']);
      lines.push(['Perfil cierre U (borde superior e inferior)', uProfiles + ' tira(s) de 2,1 m']);
      lines.push(['Cinta aluminio (arriba) + cinta respirable (abajo)', tapeMeters + ' m lineales totales']);
      lines.push([spec.fixName, fixCount + ' unidades']);
      tipHtml = '<strong>Tip de techador:</strong> Instala siempre los <strong>alvéolos en sentido de la caída del agua</strong> y la cara con protección UV hacia el sol. Sella arriba con cinta aluminio ciega y abajo con cinta microperforada + perfil U para que no junte hongos adentro.';
    }

    if (membrane !== 'no') {
      const rollUseful = membrane === 'tyvek' ? 68 : 36;
      const rolls = Math.ceil(realArea / rollUseful);
      const memLabel = membrane === 'tyvek' ? 'Membrana hidrófuga respirable (rollo 75 m²)' : 'Fieltro asfáltico #15 (rollo 40 m²)';
      lines.push([memLabel, rolls + ' rollo(s) (incluye 10% traslape)']);
    }

    $('rOutArea').textContent = fmt(realArea, 1) + ' m²';
    $('rOutUnits').textContent = mainUnits + ' u.';
    $('rOutUnitsLbl').textContent = mainLabel;
    $('rOutFix').textContent = fixCount + ' u.';
    $('rOutFixLbl').textContent = fixLabel;
    $('rOutBreakdown').innerHTML = lines.map(function (l) {
      return '<div class="cm-detail-row"><span>' + l[0] + '</span><strong>' + l[1] + '</strong></div>';
    }).join('');
    $('rOutTip').innerHTML = tipHtml;

    lastRoofText =
      'CUBICACIÓN TECHOS Y CUBIERTAS · Pa´l Maestro\n' +
      'Cubierta: ' + spec.name + ' (' + (layout === '2aguas' ? '2 aguas' : '1 agua') + ')\n' +
      'Planta: ' + fmt(front, 2) + ' × ' + fmt(span, 2) + ' m · Alero: ' + fmt(eave, 2) + ' m · Pendiente: ' + fmt(slopePct, 0) + '% (' + fmt(angleDeg, 1) + '°)\n' +
      'Faldón real: ' + fmt(rafterLen, 2) + ' m · Área real: ' + fmt(realArea, 1) + ' m²\n' +
      lines.map(function (l) { return '- ' + l[0] + ': ' + l[1]; }).join('\n') +
      '\nCalculado en https://www.palmaestro.xyz/p/cubicacion.html';
    postHeight();
  }

  ['rType', 'rLayout', 'rFront', 'rSpan', 'rEave', 'rSlope', 'rSheetLen', 'rLapCm', 'rWaste', 'rMembrane'].forEach(function (id) {
    const el = $(id);
    if (!el) return;
    el.addEventListener('input', calcTechos);
    el.addEventListener('change', calcTechos);
  });
  $('btnCopyTechos').addEventListener('click', function () {
    copyText(lastRoofText, 'Lista de techumbre copiada para WhatsApp');
  });

  // Inicialización + lectura opcional de ?tab=ceramicos|hormigon|fierro|metalcon|techos|unidades
  renderWalls();
  calcPaint();
  renderTileSurfaces();
  calcTiles();
  syncGeomBoxes();
  calcFierro();
  calcMetalcon();
  calcTechos();
  populateUnitSelect();
  const params = new URLSearchParams(window.location.search);
  const tabMap = { ceramicos: 'tabBtnCeramicos', hormigon: 'tabBtnHormigon', fierro: 'tabBtnFierro', metalcon: 'tabBtnMetalcon', techos: 'tabBtnTechos', unidades: 'tabBtnUnidades' };
  if (tabMap[params.get('tab')]) $(tabMap[params.get('tab')]).click();
  postHeight();
  setTimeout(postHeight, 300);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(postHeight).observe($('cmApp'));
  }
  window.addEventListener('resize', postHeight);
})();
