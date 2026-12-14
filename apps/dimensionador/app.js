(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const fmt = (n, d = 1) => Number(n || 0).toLocaleString('es-CL', { minimumFractionDigits: d, maximumFractionDigits: d });

  const PRESETS = {
    melamina_250: { name: 'Melamina 183×250 cm', L: 250, W: 183, price: 38990 },
    melamina_244: { name: 'Melamina / MDF 183×244 cm', L: 244, W: 183, price: 36990 },
    terciado:     { name: 'Terciado / OSB 122×244 cm', L: 244, W: 122, price: 24990 },
    mdf_152:      { name: 'MDF 152×244 cm', L: 244, W: 152, price: 28990 },
    volcanita:    { name: 'Yeso-Cartón / Internit 120×240 cm', L: 240, W: 120, price: 9990 }
  };

  const PALETTE = ['#FFD000', '#38BDF8', '#4ADE80', '#FB923C', '#F472B6', '#A78BFA', '#FACC15', '#60A5FA', '#34D399', '#F87171'];

  let pieces = [
    { id: 1, name: 'Lateral mueble', l: 180, w: 35, qty: 2, eL1: true, eL2: false, eW1: true, eW2: false },
    { id: 2, name: 'Repisas',        l: 76.4, w: 34, qty: 5, eL1: true, eL2: false, eW1: false, eW2: false },
    { id: 3, name: 'Tapa y base',    l: 80, w: 35, qty: 2, eL1: true, eL2: false, eW1: true, eW2: true },
    { id: 4, name: 'Zócalo',         l: 76.4, w: 10, qty: 2, eL1: true, eL2: false, eW1: false, eW2: false }
  ];
  let seq = 5;
  let lastSummaryText = '';
  let toastTimer = null;
  let lastSentHeight = 0;

  function showToast(msg) {
    const t = $('dmToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  function postHeight() {
    if (window.parent && window.parent !== window) {
      const appEl = $('dmApp');
      const h = Math.ceil(appEl ? appEl.offsetHeight : document.body.scrollHeight) + 20;
      if (Math.abs(h - lastSentHeight) > 4) {
        lastSentHeight = h;
        window.parent.postMessage({ type: 'pm-dimensionador-height', height: h }, '*');
      }
    }
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function unitFactor() {
    return $('dUnit').value === 'mm' ? 0.1 : 1; // convierte a cm internos
  }

  function renderPieces() {
    const u = $('dUnit').value;
    const box = $('piecesList');
    box.innerHTML = pieces.map((p) => `
      <div class="dm-piece-row" data-pid="${p.id}">
        <div class="dm-piece-top">
          <label class="dm-field"><span>Pieza</span><input type="text" data-k="name" value="${esc(p.name)}" /></label>
          <label class="dm-field"><span>Largo (${u})</span><input type="number" data-k="l" min="1" step="0.1" value="${p.l}" /></label>
          <label class="dm-field"><span>Ancho (${u})</span><input type="number" data-k="w" min="1" step="0.1" value="${p.w}" /></label>
          <label class="dm-field"><span>Cant.</span><input type="number" data-k="qty" min="1" step="1" value="${p.qty}" /></label>
          <button type="button" class="dm-del-btn" data-del="${p.id}" aria-label="Eliminar pieza">&times;</button>
        </div>
        <div class="dm-piece-edges">
          <span>Tapacanto:</span>
          <div class="dm-edge-chips">
            <label class="dm-edge-chk"><input type="checkbox" data-k="eL1" ${p.eL1 ? 'checked' : ''} /> L1</label>
            <label class="dm-edge-chk"><input type="checkbox" data-k="eL2" ${p.eL2 ? 'checked' : ''} /> L2</label>
            <label class="dm-edge-chk"><input type="checkbox" data-k="eW1" ${p.eW1 ? 'checked' : ''} /> A1</label>
            <label class="dm-edge-chk"><input type="checkbox" data-k="eW2" ${p.eW2 ? 'checked' : ''} /> A2</label>
          </div>
        </div>
      </div>
    `).join('');

    box.querySelectorAll('.dm-piece-row').forEach((row) => {
      const id = Number(row.dataset.pid);
      row.querySelectorAll('input').forEach((inp) => {
        const evt = inp.type === 'checkbox' ? 'change' : 'input';
        inp.addEventListener(evt, () => {
          const item = pieces.find((x) => x.id === id);
          if (!item) return;
          const k = inp.dataset.k;
          if (inp.type === 'checkbox') item[k] = inp.checked;
          else item[k] = k === 'name' ? inp.value : Math.max(0, Number(inp.value) || 0);
          optimize();
        });
      });
      const del = row.querySelector('[data-del]');
      if (del) {
        del.addEventListener('click', () => {
          if (pieces.length <= 1) { showToast('Deja al menos una pieza'); return; }
          pieces = pieces.filter((x) => x.id !== id);
          renderPieces();
          optimize();
        });
      }
    });
    postHeight();
  }

  /**
   * Optimizador 2D Guillotina (Best Short Side Fit) en cm
   */
  function packSheets(items, usableL, usableW, kerfCm, allowRotate) {
    // Ordena de mayor área / lado mayor a menor
    const sorted = items.slice().sort((a, b) => Math.max(b.l, b.w) - Math.max(a.l, a.w) || (b.l * b.w) - (a.l * a.w));
    const sheets = [];
    const unfitted = [];

    function newSheet() {
      return {
        placed: [],
        free: [{ x: 0, y: 0, l: usableL, w: usableW }]
      };
    }

    function tryPlaceOnSheet(sheet, piece) {
      let best = null;
      for (let i = 0; i < sheet.free.length; i++) {
        const r = sheet.free[i];
        const orientations = allowRotate && Math.abs(piece.l - piece.w) > 0.01
          ? [{ l: piece.l, w: piece.w, rot: false }, { l: piece.w, w: piece.l, rot: true }]
          : [{ l: piece.l, w: piece.w, rot: false }];

        for (const o of orientations) {
          if (o.l <= r.l + 0.001 && o.w <= r.w + 0.001) {
            const remL = r.l - o.l;
            const remW = r.w - o.w;
            const score = Math.min(remL, remW) * 1000 + Math.max(remL, remW);
            if (!best || score < best.score) {
              best = { idx: i, r, l: o.l, w: o.w, rot: o.rot, score };
            }
          }
        }
      }
      if (!best) return false;

      const { idx, r, l, w, rot } = best;
      sheet.placed.push({
        x: r.x, y: r.y, l, w, rot,
        name: piece.name, origL: piece.l, origW: piece.w, color: piece.color
      });
      sheet.free.splice(idx, 1);

      // División guillotina maximizando el retazo libre más grande
      const rightL = r.l - l - kerfCm;
      const bottomW = r.w - w - kerfCm;
      if (rightL > 0.5 && bottomW > 0.5) {
        if (rightL * r.w >= bottomW * r.l) {
          // Corte vertical primero
          sheet.free.push({ x: r.x + l + kerfCm, y: r.y, l: rightL, w: r.w });
          sheet.free.push({ x: r.x, y: r.y + w + kerfCm, l: l, w: bottomW });
        } else {
          // Corte horizontal primero
          sheet.free.push({ x: r.x, y: r.y + w + kerfCm, l: r.l, w: bottomW });
          sheet.free.push({ x: r.x + l + kerfCm, y: r.y, l: rightL, w: w });
        }
      } else if (rightL > 0.5) {
        sheet.free.push({ x: r.x + l + kerfCm, y: r.y, l: rightL, w: r.w });
      } else if (bottomW > 0.5) {
        sheet.free.push({ x: r.x, y: r.y + w + kerfCm, l: r.l, w: bottomW });
      }
      return true;
    }

    for (const item of sorted) {
      const fitsNormal = item.l <= usableL + 0.001 && item.w <= usableW + 0.001;
      const fitsRot = allowRotate && item.w <= usableL + 0.001 && item.l <= usableW + 0.001;
      if (!fitsNormal && !fitsRot) {
        unfitted.push(item);
        continue;
      }
      let placed = false;
      for (const sh of sheets) {
        if (tryPlaceOnSheet(sh, item)) { placed = true; break; }
      }
      if (!placed) {
        const ns = newSheet();
        if (tryPlaceOnSheet(ns, item)) sheets.push(ns);
        else unfitted.push(item);
      }
    }
    return { sheets, unfitted };
  }

  function renderSheetSvg(sheet, idx, boardL, boardW, trimCm) {
    const usedArea = sheet.placed.reduce((s, p) => s + p.l * p.w, 0);
    const pct = Math.min(100, (usedArea / (boardL * boardW)) * 100);
    const pad = 16;
    const vbW = boardL + pad * 2;
    const vbH = boardW + pad * 2;

    let rects = `
      <rect x="${pad}" y="${pad}" width="${boardL}" height="${boardW}" fill="#CBD5E1" stroke="#1F2536" stroke-width="1.4"/>
      <rect x="${pad + trimCm}" y="${pad + trimCm}" width="${boardL - trimCm * 2}" height="${boardW - trimCm * 2}" fill="#F8FAFC" stroke="#64748B" stroke-width="0.6" stroke-dasharray="3 2"/>
    `;

    sheet.placed.forEach((p) => {
      const px = pad + trimCm + p.x;
      const py = pad + trimCm + p.y;
      const fs = Math.max(4.5, Math.min(9.5, Math.min(p.l, p.w) * 0.24));
      const dimTxt = `${fmt(p.l, p.l % 1 ? 1 : 0)}×${fmt(p.w, p.w % 1 ? 1 : 0)}${p.rot ? ' R' : ''}`;
      const shortName = p.name.length > 14 ? p.name.slice(0, 13) + '…' : p.name;
      rects += `
        <rect x="${px.toFixed(2)}" y="${py.toFixed(2)}" width="${p.l.toFixed(2)}" height="${p.w.toFixed(2)}" fill="${p.color}" fill-opacity="0.88" stroke="#1F2536" stroke-width="1.1"/>
        ${p.l >= 16 && p.w >= 10 ? `<text x="${(px + p.l / 2).toFixed(2)}" y="${(py + p.w / 2 - fs * 0.35).toFixed(2)}" text-anchor="middle" dominant-baseline="middle" fill="#1F2536" font-family="sans-serif" font-weight="900" font-size="${fs.toFixed(1)}">${esc(shortName)}</text>` : ''}
        ${p.l >= 14 && p.w >= 8 ? `<text x="${(px + p.l / 2).toFixed(2)}" y="${(py + p.w / 2 + fs * 0.72).toFixed(2)}" text-anchor="middle" dominant-baseline="middle" fill="#1F2536" font-family="sans-serif" font-weight="700" font-size="${(fs * 0.85).toFixed(1)}">${dimTxt}</text>` : ''}
      `;
    });

    // Cotas exteriores de la plancha
    rects += `
      <text x="${(pad + boardL / 2).toFixed(1)}" y="11" text-anchor="middle" fill="#1F2536" font-family="sans-serif" font-weight="900" font-size="8.5">${fmt(boardL, 0)} cm</text>
      <text x="10" y="${(pad + boardW / 2).toFixed(1)}" text-anchor="middle" fill="#1F2536" font-family="sans-serif" font-weight="900" font-size="8.5" transform="rotate(-90 10 ${(pad + boardW / 2).toFixed(1)})">${fmt(boardW, 0)} cm</text>
    `;

    return `
      <div class="dm-sheet-card">
        <div class="dm-sheet-title">
          <span>Plancha #${idx + 1} (${sheet.placed.length} piezas)</span>
          <span>Aprovechamiento: ${fmt(pct, 1)}% · Merma: ${fmt(100 - pct, 1)}%</span>
        </div>
        <svg class="dm-sheet-svg" viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="Plano de corte plancha ${idx + 1}">${rects}</svg>
      </div>
    `;
  }

  function optimize() {
    const boardL = Math.max(30, Number($('dBoardL').value) || 250);
    const boardW = Math.max(30, Number($('dBoardW').value) || 183);
    const kerfCm = Math.max(0, Number($('dKerf').value) || 0) / 10;
    const trimCm = Math.max(0, Number($('dTrim').value) || 0) / 10;
    const allowRotate = $('dGrain').value === 'free';
    const price = Math.max(0, Number($('dPrice').value) || 0);
    const factor = unitFactor();

    const usableL = Math.max(10, boardL - trimCm * 2);
    const usableW = Math.max(10, boardW - trimCm * 2);

    const expanded = [];
    let edgeCmTotal = 0;
    let totalPiecesCount = 0;

    pieces.forEach((p, idx) => {
      const lCm = (Number(p.l) || 0) * factor;
      const wCm = (Number(p.w) || 0) * factor;
      const qty = Math.max(0, Math.floor(Number(p.qty) || 0));
      if (lCm <= 0 || wCm <= 0 || qty <= 0) return;
      const color = PALETTE[idx % PALETTE.length];
      for (let q = 0; q < qty; q++) {
        expanded.push({ name: p.name || `Pieza ${idx + 1}`, l: lCm, w: wCm, color });
        if (p.eL1) edgeCmTotal += lCm;
        if (p.eL2) edgeCmTotal += lCm;
        if (p.eW1) edgeCmTotal += wCm;
        if (p.eW2) edgeCmTotal += wCm;
        totalPiecesCount++;
      }
    });

    const { sheets, unfitted } = packSheets(expanded, usableL, usableW, kerfCm, allowRotate);
    const sheetAreaM2 = (boardL * boardW) / 10000;
    const usedAreaM2 = sheets.reduce((s, sh) => s + sh.placed.reduce((a, p) => a + (p.l * p.w) / 10000, 0), 0);
    const totalAreaM2 = sheets.length * sheetAreaM2;
    const effPct = totalAreaM2 > 0 ? (usedAreaM2 / totalAreaM2) * 100 : 0;
    const edgeMeters = (edgeCmTotal / 100) * 1.1; // +10% holgura encolado
    const totalClp = Math.round(sheets.length * price);

    $('dOutSheets').textContent = `${sheets.length} ${sheets.length === 1 ? 'plancha' : 'planchas'}`;
    $('dOutEff').textContent = `${fmt(effPct, 1)}%`;
    $('dOutEdge').textContent = `${fmt(edgeMeters, 1)} m`;

    $('dOutSummary').innerHTML = `
      <strong>Resumen para barraca (${fmt(boardL, 0)} × ${fmt(boardW, 0)} cm)</strong>
      <ul class="dm-list">
        <li><span>Total de piezas ubicadas</span><b>${totalPiecesCount - unfitted.length} de ${totalPiecesCount}</b></li>
        <li><span>Área útil piezas / total planchas</span><b>${fmt(usedAreaM2, 2)} m² / ${fmt(totalAreaM2, 2)} m²</b></li>
        <li><span>Merma promedio</span><b>${fmt(Math.max(0, 100 - effPct), 1)}%</b></li>
        <li><span>Tapacanto estimado (+10% holgura)</span><b>${fmt(edgeMeters, 1)} m lineales</b></li>
        ${totalClp > 0 ? `<li><span>Costo estimado planchas</span><b>$${totalClp.toLocaleString('es-CL')} CLP</b></li>` : ''}
      </ul>`;

    const alerts = $('dOutAlerts');
    if (unfitted.length) {
      alerts.hidden = false;
      alerts.textContent = `Atención: ${unfitted.length} pieza(s) superan el tamaño útil de la plancha (${fmt(usableL, 1)} × ${fmt(usableW, 1)} cm): ${unfitted.map((u) => u.name).slice(0, 4).join(', ')}.`;
    } else {
      alerts.hidden = true;
    }

    $('dDiagrams').innerHTML = sheets.length
      ? sheets.map((sh, i) => renderSheetSvg(sh, i, boardL, boardW, trimCm)).join('')
      : '<div style="font-size:13px;color:#BAE6FD;">Agrega al menos una pieza válida para ver los planos de corte.</div>';

    const presetName = PRESETS[$('dPreset').value] ? PRESETS[$('dPreset').value].name : `Plancha ${boardL}×${boardW} cm`;
    const listLines = pieces.map((p) => {
      const edges = [p.eL1 && 'L1', p.eL2 && 'L2', p.eW1 && 'A1', p.eW2 && 'A2'].filter(Boolean).join('+');
      return `- ${p.qty}x ${p.name}: ${p.l} × ${p.w} ${$('dUnit').value}${edges ? ` [Tapacanto: ${edges}]` : ''}`;
    });
    lastSummaryText = [
      `LISTA DE CORTE BARRACA · Pa´l Maestro`,
      `Plancha: ${presetName} (sierra ${$('dKerf').value} mm, despunte ${$('dTrim').value} mm, ${allowRotate ? 'rotación libre' : 'respetar veta'})`,
      `Total: ${sheets.length} plancha(s) | Aprovechamiento: ${fmt(effPct, 1)}% | Tapacanto: ${fmt(edgeMeters, 1)} m${totalClp > 0 ? ` | Ref: $${totalClp.toLocaleString('es-CL')} CLP` : ''}`,
      `PIEZAS:`,
      ...listLines,
      `Generado en palmaestro.xyz/p/dimensionador.html`
    ].join('\n');
    postHeight();
  }

  $('dPreset').addEventListener('change', () => {
    const p = PRESETS[$('dPreset').value];
    if (p) {
      $('dBoardL').value = p.L;
      $('dBoardW').value = p.W;
      $('dPrice').value = p.price;
    }
    optimize();
  });
  ['dBoardL', 'dBoardW', 'dKerf', 'dTrim', 'dGrain', 'dPrice'].forEach((id) => {
    $(id).addEventListener('input', optimize);
    $(id).addEventListener('change', optimize);
  });
  $('dUnit').addEventListener('change', () => { renderPieces(); optimize(); });
  $('btnAddPiece').addEventListener('click', () => {
    pieces.push({ id: seq++, name: `Pieza ${seq - 1}`, l: 60, w: 35, qty: 1, eL1: true, eL2: false, eW1: false, eW2: false });
    renderPieces();
    optimize();
  });
  $('btnClearPieces').addEventListener('click', () => {
    pieces = [{ id: seq++, name: 'Pieza 1', l: 80, w: 40, qty: 1, eL1: true, eL2: false, eW1: false, eW2: false }];
    renderPieces();
    optimize();
  });
  $('btnLoadSample').addEventListener('click', () => {
    $('dPreset').value = 'melamina_250';
    $('dBoardL').value = 250; $('dBoardW').value = 183; $('dPrice').value = 38990;
    $('dUnit').value = 'cm';
    pieces = [
      { id: 1, name: 'Lateral mueble', l: 180, w: 35, qty: 2, eL1: true, eL2: false, eW1: true, eW2: false },
      { id: 2, name: 'Repisas',        l: 76.4, w: 34, qty: 5, eL1: true, eL2: false, eW1: false, eW2: false },
      { id: 3, name: 'Tapa y base',    l: 80, w: 35, qty: 2, eL1: true, eL2: false, eW1: true, eW2: true },
      { id: 4, name: 'Zócalo',         l: 76.4, w: 10, qty: 2, eL1: true, eL2: false, eW1: false, eW2: false }
    ];
    seq = 5;
    renderPieces();
    optimize();
    showToast('Ejemplo de estantería cargado');
  });
  $('btnCopyCut').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(lastSummaryText); showToast('Lista de corte copiada para barraca / WhatsApp'); }
    catch (_) { showToast('No se pudo copiar automáticamente'); }
  });
  $('btnPrintCut').addEventListener('click', () => window.print());

  renderPieces();
  optimize();
  setTimeout(postHeight, 300);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(postHeight).observe($('dmApp'));
  window.addEventListener('resize', postHeight);
})();
