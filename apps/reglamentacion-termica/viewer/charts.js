// Gráficos Higrotérmicos Interactivos en SVG (Perfil de Temperatura + Diagrama de Glaser Psat vs Pv + Agua Mensual)

function esc(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// 1. Perfil de Temperatura θ(x) vs Punto de Rocío θ_rocío a través del muro
export function renderTempProfileSVG(hygroSection, sectionThermal, climate) {
  const glaser = hygroSection?.julyGlaser;
  if (!glaser || !glaser.interfaces.length) return '';

  const W = 560, H = 260;
  const pad = { l: 54, r: 24, t: 28, b: 42 };
  const pw = W - pad.l - pad.r;
  const ph = H - pad.t - pad.b;

  const ifaces = glaser.interfaces;
  const temps = [climate.Te, ...ifaces.map(i => i.theta), climate.Ti];
  const dews = [...ifaces.map(i => i.dewPoint)];
  const minT = Math.floor(Math.min(...temps, ...dews) - 3);
  const maxT = Math.ceil(Math.max(...temps, ...dews) + 3);
  const spanT = Math.max(5, maxT - minT);

  // Eje X por espesor acumulado (con ancho mínimo por capa para legibilidad)
  const layers = sectionThermal.layers;
  const xs = [0];
  let acc = 0;
  for (const l of layers) {
    acc += Math.max(8, Number(l.mm) || 0);
    xs.push(acc);
  }
  const totalX = Math.max(1, acc);
  const sx = x => pad.l + (x / totalX) * pw;
  const sy = t => pad.t + ph - ((t - minT) / spanT) * ph;

  let svg = `<rect width="${W}" height="${H}" fill="#fff" rx="12"/>`;

  // Bandas de capas de fondo
  for (let i = 0; i < layers.length; i++) {
    const x0 = sx(xs[i]);
    const x1 = sx(xs[i + 1]);
    svg += `<rect x="${x0.toFixed(1)}" y="${pad.t}" width="${(x1 - x0).toFixed(1)}" height="${ph}" fill="${i % 2 === 0 ? '#FFF8EE' : '#F8FAFC'}" stroke="#CBD5E1" stroke-width="0.8"/>`;
    if (x1 - x0 > 18) {
      svg += `<text x="${((x0 + x1) / 2).toFixed(1)}" y="${H - 22}" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">C${i + 1}</text>`;
    }
  }

  // Grilla horizontal temperaturas
  const stepT = spanT > 24 ? 5 : 4;
  for (let t = Math.ceil(minT / stepT) * stepT; t <= maxT; t += stepT) {
    const y = sy(t);
    svg += `<line x1="${pad.l}" y1="${y.toFixed(1)}" x2="${W - pad.r}" y2="${y.toFixed(1)}" stroke="#E2E8F0" stroke-width="1"/>`;
    svg += `<text x="${pad.l - 8}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="10" font-weight="700" fill="#64748B">${t}°C</text>`;
  }

  // Curva Temperatura real θ
  const ptsT = ifaces.map((it, k) => `${sx(xs[k]).toFixed(1)},${sy(it.theta).toFixed(1)}`).join(' ');
  svg += `<polyline points="${ptsT}" fill="none" stroke="#EF3B39" stroke-width="2.8" stroke-linejoin="round"/>`;

  // Curva Temperatura de rocío θ_rocío
  const ptsD = ifaces.map((it, k) => `${sx(xs[k]).toFixed(1)},${sy(it.dewPoint).toFixed(1)}`).join(' ');
  svg += `<polyline points="${ptsD}" fill="none" stroke="#0284C7" stroke-width="2.2" stroke-dasharray="6 4"/>`;

  // Puntos y alertas
  ifaces.forEach((it, k) => {
    const x = sx(xs[k]);
    const yT = sy(it.theta);
    const yD = sy(it.dewPoint);
    svg += `<circle cx="${x.toFixed(1)}" cy="${yT.toFixed(1)}" r="4" fill="${it.condenses ? '#EF3B39' : '#1F2536'}" stroke="#fff" stroke-width="1.5"><title>${esc(it.label)}: θ = ${it.theta.toFixed(1)} °C | Rocío = ${it.dewPoint.toFixed(1)} °C</title></circle>`;
    if (it.condenses) {
      svg += `<circle cx="${x.toFixed(1)}" cy="${yD.toFixed(1)}" r="7" fill="none" stroke="#EF3B39" stroke-width="2"/>`;
    }
  });

  // Leyenda superior
  svg += `
    <text x="${pad.l}" y="16" font-size="11" font-weight="900" fill="#1F2536">Perfil T° vs. Rocío (Sec. ${esc(hygroSection.id)} · Julio)</text>
    <line x1="${W - 196}" y1="12" x2="${W - 178}" y2="12" stroke="#EF3B39" stroke-width="2.8"/>
    <text x="${W - 173}" y="16" font-size="10" font-weight="700" fill="#1F2536">T° Muro</text>
    <line x1="${W - 108}" y1="12" x2="${W - 90}" y2="12" stroke="#0284C7" stroke-width="2.2" stroke-dasharray="5 3"/>
    <text x="${W - 85}" y="16" font-size="10" font-weight="700" fill="#1F2536">T° Rocío</text>
    <text x="${pad.l}" y="${H - 6}" font-size="10" font-weight="800" fill="#0284C7">← EXTERIOR (${climate.Te.toFixed(1)} °C)</text>
    <text x="${W - pad.r}" y="${H - 6}" text-anchor="end" font-size="10" font-weight="800" fill="#C92325">INTERIOR (${climate.Ti.toFixed(1)} °C) →</text>
  `;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" style="display:block;font-family:'Allo',system-ui,sans-serif;">${svg}</svg>`;
}

// 2. Diagrama de Glaser Oficial: Presión de Saturación Psat vs Presión de Vapor Pv en función de Sd acumulado
export function renderGlaserSVG(hygroSection, climate) {
  const glaser = hygroSection?.julyGlaser;
  if (!glaser || !glaser.interfaces.length) return '';

  const W = 560, H = 265;
  const pad = { l: 58, r: 24, t: 28, b: 42 };
  const pw = W - pad.l - pad.r;
  const ph = H - pad.t - pad.b;

  const ifaces = glaser.interfaces;
  const maxSd = Math.max(0.05, glaser.SdT);
  const maxP = Math.ceil(Math.max(...ifaces.map(i => Math.max(i.Psat, i.Pn)), climate.Pi, climate.Pe) / 250) * 250 + 150;
  const minP = 0;

  const sx = sd => pad.l + (sd / maxSd) * pw;
  const sy = p => pad.t + ph - ((p - minP) / (maxP - minP)) * ph;

  let svg = `<rect width="${W}" height="${H}" fill="#fff" rx="12"/>`;

  // Grilla presiones (Pa)
  const stepP = maxP > 2000 ? 500 : 250;
  for (let p = 0; p <= maxP; p += stepP) {
    const y = sy(p);
    svg += `<line x1="${pad.l}" y1="${y.toFixed(1)}" x2="${W - pad.r}" y2="${y.toFixed(1)}" stroke="#E2E8F0" stroke-width="1"/>`;
    svg += `<text x="${pad.l - 8}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" font-weight="700" fill="#64748B">${p} Pa</text>`;
  }

  // Líneas verticales por interfaz Sd
  ifaces.forEach((it, k) => {
    const x = sx(it.SdAcc);
    svg += `<line x1="${x.toFixed(1)}" y1="${pad.t}" x2="${x.toFixed(1)}" y2="${pad.t + ph}" stroke="${it.condenses ? '#FCA5A5' : '#E2E8F0'}" stroke-width="${it.condenses ? 1.8 : 0.9}" stroke-dasharray="${it.condenses ? '' : '3 3'}"/>`;
  });

  // Área sombreada si Pn > Psat (zona de condensación)
  const ptsPsat = ifaces.map(it => `${sx(it.SdAcc).toFixed(1)},${sy(it.Psat).toFixed(1)}`).join(' ');
  const ptsPn = ifaces.map(it => `${sx(it.SdAcc).toFixed(1)},${sy(it.Pn).toFixed(1)}`).join(' ');
  const ptsGraph = ifaces.map(it => `${sx(it.SdAcc).toFixed(1)},${sy(it.PnGraph).toFixed(1)}`).join(' ');

  // Curva Psat (límite máximo de saturación)
  svg += `<polyline points="${ptsPsat}" fill="none" stroke="#EF3B39" stroke-width="2.8"/>`;
  // Curva Pn teórica (si cruza arriba de Psat, ¡condensa!)
  svg += `<polyline points="${ptsPn}" fill="none" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="4 4"/>`;
  // Curva Pn real (Glaser)
  svg += `<polyline points="${ptsGraph}" fill="none" stroke="#0284C7" stroke-width="2.6"/>`;

  ifaces.forEach(it => {
    const x = sx(it.SdAcc);
    svg += `<circle cx="${x.toFixed(1)}" cy="${sy(it.Psat).toFixed(1)}" r="3.6" fill="#EF3B39"><title>${esc(it.label)}: Psat = ${Math.round(it.Psat)} Pa</title></circle>`;
    svg += `<circle cx="${x.toFixed(1)}" cy="${sy(it.PnGraph).toFixed(1)}" r="3.6" fill="#0284C7"><title>${esc(it.label)}: Pv = ${Math.round(it.PnGraph)} Pa (Sd = ${it.SdAcc.toFixed(2)} m)</title></circle>`;
    if (it.condenses) {
      svg += `<circle cx="${x.toFixed(1)}" cy="${sy(it.Psat).toFixed(1)}" r="8" fill="rgba(239,59,57,0.22)" stroke="#EF3B39" stroke-width="2"/>`;
    }
  });

  svg += `
    <text x="${pad.l}" y="16" font-size="11" font-weight="900" fill="#1F2536">Diagrama de Glaser · Psat vs. Pv (Sd total = ${maxSd.toFixed(2)} m)</text>
    <line x1="${W - 180}" y1="12" x2="${W - 160}" y2="12" stroke="#EF3B39" stroke-width="2.8"/>
    <text x="${W - 155}" y="16" font-size="10" font-weight="700" fill="#1F2536">Psat</text>
    <line x1="${W - 115}" y1="12" x2="${W - 95}" y2="12" stroke="#0284C7" stroke-width="2.6"/>
    <text x="${W - 90}" y="16" font-size="10" font-weight="700" fill="#1F2536">Pv real</text>
    <text x="${pad.l}" y="${H - 8}" font-size="10" font-weight="800" fill="#475569">Sd = 0 m (Ext · Pe=${Math.round(climate.Pe)} Pa)</text>
    <text x="${W - pad.r}" y="${H - 8}" text-anchor="end" font-size="10" font-weight="800" fill="#475569">Sd = ${maxSd.toFixed(2)} m (Int · Pi=${Math.round(climate.Pi)} Pa)</text>
  `;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" style="display:block;font-family:'Allo',system-ui,sans-serif;">${svg}</svg>`;
}
