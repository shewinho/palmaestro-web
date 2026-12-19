// Corte Técnico 2D Arquitectónico en SVG (sincronizado con el 3D y cálculo higrotérmico)
// Reproduce fielmente el estilo de detalle constructivo chileno (Sustrato Superior/Inferior, Ext/Int, llamadas numeradas y cotas)

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderSection2DSVG(spec, result, { showThermalOverlay = false, selectedLayerIndex = -1 } = {}) {
  const layers = spec.layers || [];
  const W = 440;
  const H = 430;
  const wallTop = 62;
  const wallBot = 356;
  const wallH = wallBot - wallTop;

  // Anchos visuales proporcionales con mínimo legible para membranas/barreras
  const widths = layers.map(l => {
    const mm = Math.max(0.1, Number(l.mm) || 0);
    if (mm < 2) return 7; // membranas / barreras
    return Math.max(12, Math.min(82, mm * 0.72));
  });
  const totalW = widths.reduce((a, b) => a + b, 0) || 60;
  const scale = totalW > 180 ? 180 / totalW : 1;
  const drawW = widths.map(w => w * scale);
  const wallDrawW = drawW.reduce((a, b) => a + b, 0);
  const startX = (W - wallDrawW) / 2;

  // Interfases de condensación (sección A en julio)
  const julyIfaces = result?.hygro?.sections?.[0]?.julyGlaser?.interfaces || [];

  // Gradiente de temperatura por capa (si overlay activo)
  const tempColor = t => {
    // -5°C azul -> 20°C naranja cálido
    const f = Math.max(0, Math.min(1, (t + 5) / 26));
    const r = Math.round(56 + f * (239 - 56));
    const g = Math.round(189 - Math.abs(f - 0.5) * 80);
    const b = Math.round(248 - f * (248 - 68));
    return `rgba(${r},${g},${b},0.42)`;
  };

  let defs = `
    <pattern id="patConcrete" width="12" height="12" patternUnits="userSpaceOnUse">
      <rect width="12" height="12" fill="#e5e7eb"/>
      <circle cx="3" cy="3" r="0.9" fill="#64748b"/>
      <circle cx="9" cy="8" r="1.1" fill="#475569"/>
      <path d="M2 10 L5 9 L3 7 Z" fill="#94a3b8"/>
    </pattern>
    <pattern id="patWool" width="24" height="22" patternUnits="userSpaceOnUse">
      <rect width="24" height="22" fill="#fef08a"/>
      <path d="M0 11 Q6 2 12 11 T24 11" fill="none" stroke="#ca8a04" stroke-width="1.4"/>
      <path d="M0 20 Q6 11 12 20 T24 20" fill="none" stroke="#eab308" stroke-width="1"/>
    </pattern>
    <pattern id="patEps" width="14" height="14" patternUnits="userSpaceOnUse">
      <rect width="14" height="14" fill="#f8fafc"/>
      <circle cx="4" cy="4" r="2.6" fill="none" stroke="#94a3b8" stroke-width="0.8"/>
      <circle cx="10.5" cy="10.5" r="2.6" fill="none" stroke="#94a3b8" stroke-width="0.8"/>
    </pattern>
    <pattern id="patBrick" width="20" height="14" patternUnits="userSpaceOnUse">
      <rect width="20" height="14" fill="#c2593f"/>
      <path d="M0 0 H20 M0 7 H20 M10 0 V7 M0 7 V14 M20 7 V14" stroke="#e5e7eb" stroke-width="1.3"/>
    </pattern>
    <pattern id="patOsb" width="12" height="12" patternUnits="userSpaceOnUse">
      <rect width="12" height="12" fill="#d9aa6c"/>
      <path d="M1 3 L6 2 M5 8 L11 6 M2 11 L8 10" stroke="#925e28" stroke-width="1.1"/>
    </pattern>
    <pattern id="patAir" width="12" height="18" patternUnits="userSpaceOnUse">
      <rect width="12" height="18" fill="#e0f2fe"/>
      <path d="M6 15 V4 M3 7 L6 4 L9 7" fill="none" stroke="#0284c7" stroke-width="1.1"/>
    </pattern>
  `;

  let body = '';

  // Sustrato Superior e Inferior (losa hormigón como la referencia)
  body += `
    <rect x="${startX - 24}" y="${wallTop - 26}" width="${wallDrawW + 48}" height="26" fill="url(#patConcrete)" stroke="#1F2536" stroke-width="1.6"/>
    <text x="${W / 2}" y="${wallTop - 32}" text-anchor="middle" font-size="11" font-weight="800" fill="#1F2536">Sustrato Superior</text>
    <rect x="${startX - 24}" y="${wallBot}" width="${wallDrawW + 48}" height="26" fill="url(#patConcrete)" stroke="#1F2536" stroke-width="1.6"/>
    <text x="${W / 2}" y="${wallBot + 40}" text-anchor="middle" font-size="11" font-weight="800" fill="#1F2536">Sustrato Inferior</text>
  `;

  // Dibujar cada capa
  let cx = startX;
  const layerCenters = [];
  layers.forEach((l, i) => {
    const lw = drawW[i];
    const tex = l.matAInfo?.tex || 'concrete';
    const isSel = i === selectedLayerIndex;
    let fill = l.matAInfo?.color || '#cbd5e1';
    if (tex === 'wool') fill = 'url(#patWool)';
    else if (tex === 'eps') fill = 'url(#patEps)';
    else if (tex === 'brick') fill = 'url(#patBrick)';
    else if (tex === 'osb') fill = 'url(#patOsb)';
    else if (tex === 'concrete') fill = 'url(#patConcrete)';
    else if (tex === 'air') fill = 'url(#patAir)';

    const strokeDash = tex === 'membrane' || tex === 'vapor' ? 'stroke-dasharray="4 2"' : '';
    body += `
      <g class="s2d-layer" data-layer-idx="${i}" style="cursor:pointer;">
        <rect x="${cx.toFixed(1)}" y="${wallTop}" width="${lw.toFixed(1)}" height="${wallH}"
              fill="${fill}" stroke="${isSel ? '#0284c7' : '#1F2536'}" stroke-width="${isSel ? 2.4 : 1.2}" ${strokeDash}/>
    `;

    // Si tiene estructura (madera o metalcon), dibujar solera superior e inferior en corte (cruzadas con X como el plano de referencia!)
    const hasFrame = Boolean(l.matBInfo && l.matBInfo.id !== l.matAInfo?.id);
    if (hasFrame && (l.matBInfo.tex === 'wood' || l.matBInfo.tex === 'metal')) {
      const sh = 24;
      const fCol = l.matBInfo.tex === 'metal' ? '#94a3b8' : '#b4693a';
      body += `
        <rect x="${cx.toFixed(1)}" y="${wallTop}" width="${lw.toFixed(1)}" height="${sh}" fill="${fCol}" stroke="#1F2536" stroke-width="1.3"/>
        <line x1="${cx.toFixed(1)}" y1="${wallTop}" x2="${(cx + lw).toFixed(1)}" y2="${wallTop + sh}" stroke="#1F2536" stroke-width="0.9"/>
        <line x1="${(cx + lw).toFixed(1)}" y1="${wallTop}" x2="${cx.toFixed(1)}" y2="${wallTop + sh}" stroke="#1F2536" stroke-width="0.9"/>
        <rect x="${cx.toFixed(1)}" y="${wallBot - sh}" width="${lw.toFixed(1)}" height="${sh}" fill="${fCol}" stroke="#1F2536" stroke-width="1.3"/>
        <line x1="${cx.toFixed(1)}" y1="${wallBot - sh}" x2="${(cx + lw).toFixed(1)}" y2="${wallBot}" stroke="#1F2536" stroke-width="0.9"/>
        <line x1="${(cx + lw).toFixed(1)}" y1="${wallBot - sh}" x2="${cx.toFixed(1)}" y2="${wallBot}" stroke="#1F2536" stroke-width="0.9"/>
        <line x1="${(cx + lw / 2).toFixed(1)}" y1="${wallTop - 16}" x2="${(cx + lw / 2).toFixed(1)}" y2="${wallTop + sh + 8}" stroke="#1F2536" stroke-width="2.6"/>
        <line x1="${(cx + lw / 2).toFixed(1)}" y1="${wallBot - sh - 8}" x2="${(cx + lw / 2).toFixed(1)}" y2="${wallBot + 16}" stroke="#1F2536" stroke-width="2.6"/>
      `;
    }

    // Overlay térmico (color por temperatura media de la capa)
    if (showThermalOverlay && julyIfaces[i] && julyIfaces[i + 1]) {
      const tMid = (julyIfaces[i].theta + julyIfaces[i + 1].theta) / 2;
      body += `<rect x="${cx.toFixed(1)}" y="${wallTop}" width="${lw.toFixed(1)}" height="${wallH}" fill="${tempColor(tMid)}" pointer-events="none"/>`;
    }

    body += `</g>`;

    layerCenters.push({ idx: i, num: i + 1, x: cx + lw / 2, xRight: cx + lw, mm: l.mm });
    cx += lw;
  });

  // Marcas de condensación intersticial (escalonadas en tercio superior para no tapar EXT/INT)
  if (julyIfaces.length > 1) {
    let condRank = 0;
    for (let k = 1; k < julyIfaces.length; k++) {
      if (julyIfaces[k].condenses) {
        const ix = layerCenters[k - 1]?.xRight;
        if (ix !== undefined) {
          const cy = wallTop + 56 + (condRank % 3) * 26;
          condRank++;
          body += `
            <line x1="${ix.toFixed(1)}" y1="${wallTop}" x2="${ix.toFixed(1)}" y2="${wallBot}" stroke="#EF3B39" stroke-width="2.4" stroke-dasharray="6 4"/>
            <circle cx="${ix.toFixed(1)}" cy="${cy.toFixed(1)}" r="8.5" fill="#EF3B39" stroke="#fff" stroke-width="2"/>
            <text x="${ix.toFixed(1)}" y="${(cy + 3.5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">!</text>
          `;
        }
      }
    }
  }

  // Indicadores Ext / Int (igual que la referencia)
  const midY = wallTop + wallH * 0.56;
  body += `
    <g>
      <rect x="${startX - 66}" y="${midY - 12}" width="46" height="24" rx="6" fill="#38BDF8" stroke="#1F2536" stroke-width="1.8"/>
      <text x="${startX - 43}" y="${midY + 4}" text-anchor="middle" font-size="11" font-weight="900" fill="#1F2536">EXT</text>
      <rect x="${startX + wallDrawW + 20}" y="${midY - 12}" width="46" height="24" rx="6" fill="#FFD000" stroke="#1F2536" stroke-width="1.8"/>
      <text x="${startX + wallDrawW + 43}" y="${midY + 4}" text-anchor="middle" font-size="11" font-weight="900" fill="#1F2536">INT</text>
    </g>
  `;

  // Llamadas numeradas ①, ②, ③... alternadas izquierda y derecha (limpias, sin solaparse)
  const leftItems = [];
  const rightItems = [];
  layerCenters.forEach((lc, i) => {
    if (i < Math.ceil(layerCenters.length / 2)) leftItems.push(lc);
    else rightItems.push(lc);
  });

  const drawCallouts = (items, side) => {
    const count = items.length;
    items.forEach((it, idx) => {
      const yPos = wallTop + 34 + (idx * (wallH - 68)) / Math.max(1, count - 1);
      const badgeX = side === 'left' ? 30 : W - 30;
      const elbowX = side === 'left' ? badgeX + 16 : badgeX - 16;
      const isSel = it.idx === selectedLayerIndex;
      body += `
        <g class="s2d-callout" data-layer-idx="${it.idx}" style="cursor:pointer;">
          <line x1="${elbowX}" y1="${yPos.toFixed(1)}" x2="${it.x.toFixed(1)}" y2="${yPos.toFixed(1)}" stroke="#1F2536" stroke-width="1.3"/>
          <circle cx="${it.x.toFixed(1)}" cy="${yPos.toFixed(1)}" r="2.8" fill="#1F2536"/>
          <circle cx="${badgeX}" cy="${yPos.toFixed(1)}" r="12" fill="${isSel ? '#38BDF8' : '#FFD000'}" stroke="#1F2536" stroke-width="2"/>
          <text x="${badgeX}" y="${(yPos + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="900" fill="#1F2536">${it.num}</text>
          <text x="${side === 'left' ? badgeX : badgeX}" y="${(yPos + 21).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">${esc(it.mm)} mm</text>
        </g>
      `;
    });
  };
  drawCallouts(leftItems, 'left');
  drawCallouts(rightItems, 'right');

  // Cota de espesor total abajo
  const totMm = result?.thermal?.totalThicknessMm ?? layers.reduce((a, l) => a + Number(l.mm || 0), 0);
  body += `
    <g>
      <line x1="${startX}" y1="${H - 16}" x2="${startX + wallDrawW}" y2="${H - 16}" stroke="#1F2536" stroke-width="1.6"/>
      <line x1="${startX}" y1="${H - 22}" x2="${startX}" y2="${H - 10}" stroke="#1F2536" stroke-width="1.6"/>
      <line x1="${startX + wallDrawW}" y1="${H - 22}" x2="${startX + wallDrawW}" y2="${H - 10}" stroke="#1F2536" stroke-width="1.6"/>
      <text x="${W / 2}" y="${H - 20}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1F2536">Espesor total = ${Number(totMm).toFixed(1)} mm</text>
    </g>
  `;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block;font-family:'Allo',system-ui,sans-serif;">
    <defs>${defs}</defs>
    <rect width="${W}" height="${H}" fill="#FFFFFF" rx="12"/>
    ${body}
  </svg>`;
}
