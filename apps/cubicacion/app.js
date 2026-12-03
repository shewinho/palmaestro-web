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

  // Inicialización + lectura opcional de ?tab=ceramicos o ?tab=hormigon
  renderWalls();
  calcPaint();
  renderTileSurfaces();
  calcTiles();
  syncGeomBoxes();
  const params = new URLSearchParams(window.location.search);
  if (params.get('tab') === 'ceramicos') $('tabBtnCeramicos').click();
  else if (params.get('tab') === 'hormigon') $('tabBtnHormigon').click();
  postHeight();
  setTimeout(postHeight, 300);
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(postHeight).observe($('cmApp'));
  }
  window.addEventListener('resize', postHeight);
})();
