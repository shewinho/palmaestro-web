// Exportador de Lámina Arquitectónica Combinada (Corte 2D + Render 3D en PNG) y Memoria de Cálculo PDF

import { renderSection2DSVG } from '../viewer/section2d.js';
import { renderTempProfileSVG, renderGlaserSVG } from '../viewer/charts.js';
import { NORMATIVE_META } from '../data/normative-data.js';

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function downloadDataUrl(dataUrl, filename) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function svgStringToImage(svgStr) {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = err => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

function dataUrlToImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = dataUrl;
  });
}

// ─── 1. Exportar Lámina 2D + 3D combinada (PNG Alta Resolución 1800×1120) ───
export async function exportCombinedSheetPNG({ spec, result, wall3d, projectTitle = 'Detalle Constructivo de Muro' }) {
  const W = 1800;
  const H = 1140;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Fondo papel técnico
  ctx.fillStyle = '#FFF8EE';
  ctx.fillRect(0, 0, W, H);

  // Marco exterior estilo plano técnico
  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  // Encabezado
  ctx.fillStyle = '#1F2536';
  ctx.fillRect(24, 24, W - 48, 84);
  ctx.fillStyle = '#FFD000';
  ctx.font = '900 30px system-ui, -apple-system, sans-serif';
  ctx.fillText('REGLAMENTACIÓN TÉRMICA PA´L MAESTRO', 52, 74);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 20px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${projectTitle} · Zona ${result.meta.zone} (${result.meta.comuna})`, W - 52, 72);
  ctx.textAlign = 'left';

  // Panel Izquierdo: Corte 2D SVG
  const svgStr = renderSection2DSVG(spec, result, { showThermalOverlay: false });
  const img2d = await svgStringToImage(svgStr);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(48, 130, 680, 690);
  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(48, 130, 680, 690);
  ctx.drawImage(img2d, 56, 146, 664, 650);

  ctx.fillStyle = '#1F2536';
  ctx.font = '800 18px system-ui, sans-serif';
  ctx.fillText('CORTE TÉCNICO 2D (EXT → INT)', 66, 160);

  // Panel Derecho: Render 3D PNG
  const png3d = wall3d.capturePNG({ transparent: false, includePins: true });
  const img3d = await dataUrlToImage(png3d);
  ctx.fillStyle = '#FFF8EE';
  ctx.fillRect(752, 130, 1000, 690);
  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(752, 130, 1000, 690);

  // Ajustar relación de aspecto del 3D sin deformar
  const ar = img3d.width / img3d.height;
  const boxW = 980, boxH = 640;
  let dw = boxW, dh = boxW / ar;
  if (dh > boxH) {
    dh = boxH;
    dw = boxH * ar;
  }
  ctx.drawImage(img3d, 752 + (1000 - dw) / 2, 168 + (boxH - dh) / 2, dw, dh);
  ctx.fillStyle = '#1F2536';
  ctx.font = '800 18px system-ui, sans-serif';
  ctx.fillText('VISTA AXONOMÉTRICA 3D ESCALONADA', 772, 160);

  // Panel Inferior: Leyenda de Capas + Cajetín de Resultados
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(48, 842, 1140, 248);
  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(48, 842, 1140, 248);

  ctx.fillStyle = '#1F2536';
  ctx.font = '900 17px system-ui, sans-serif';
  ctx.fillText('ESPECIFICACIÓN DE CAPAS (EXTERIOR → INTERIOR)', 68, 872);

  const layers = result.thermal.layerSummary;
  const colBreak = Math.ceil(layers.length / 2);
  layers.forEach((l, idx) => {
    const col = idx < colBreak ? 0 : 1;
    const row = idx < colBreak ? idx : idx - colBreak;
    const x = 68 + col * 555;
    const y = 906 + row * 38;
    // Círculo numerado
    ctx.beginPath();
    ctx.arc(x + 12, y - 5, 13, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD000';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#1F2536';
    ctx.stroke();
    ctx.fillStyle = '#1F2536';
    ctx.font = '900 14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(l.num), x + 12, y);
    ctx.textAlign = 'left';

    const label = l.matBName ? `${l.matAName} + ${l.matBName}` : l.matAName;
    const shortLabel = label.length > 44 ? label.slice(0, 42) + '…' : label;
    ctx.font = '700 14px system-ui, sans-serif';
    ctx.fillStyle = '#1F2536';
    ctx.fillText(`${shortLabel}`, x + 34, y - 5);
    ctx.font = '600 12.5px system-ui, sans-serif';
    ctx.fillStyle = '#475569';
    ctx.fillText(`e = ${l.mm} mm · R = ${l.R_eq.toFixed(2)} m²K/W · Sd = ${l.Sd_A.toFixed(2)} m`, x + 34, y + 11);
  });

  // Cajetín de Resultados (derecha inferior)
  const pass = result.allPass;
  ctx.fillStyle = pass ? '#DCFCE7' : '#FEE2E2';
  ctx.fillRect(1212, 842, 540, 248);
  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(1212, 842, 540, 248);

  ctx.fillStyle = pass ? '#15803D' : '#B91C1C';
  ctx.font = '900 22px system-ui, sans-serif';
  ctx.fillText(pass ? '✔ CUMPLE NORMATIVA VIGENTE' : '✖ REQUIERE MEJORAS', 1236, 882);

  ctx.fillStyle = '#1F2536';
  ctx.font = '700 16px system-ui, sans-serif';
  ctx.fillText(`Transmitancia U: ${result.thermal.U_final} W/m²K (Máx. ${result.thermal.U_max})`, 1236, 922);
  ctx.fillText(`Resistencia RT total: ${result.thermal.Rt_tot.toFixed(2)} m²K/W (e = ${result.thermal.totalThicknessMm} mm)`, 1236, 952);
  ctx.fillText(`Cond. Superficial: ${result.hygro.surfacePass ? 'Cumple ✔' : 'Con riesgo ✖'}`, 1236, 982);
  ctx.fillText(`Cond. Intersticial: ${result.hygro.interstitialPass ? 'Cumple ✔' : 'Con riesgo ✖'}`, 1236, 1012);

  ctx.fillStyle = '#475569';
  ctx.font = 'italic 13px system-ui, sans-serif';
  ctx.fillText('OGUC Art. 4.1.10 (DS N° 15) · Res. Ex. 1802 · NCh 853 · NCh 1973', 1236, 1052);
  ctx.fillText('Generado gratis en palmaestro.xyz', 1236, 1072);

  downloadDataUrl(canvas.toDataURL('image/png'), `lamina-muro-zona-${result.meta.zone.toLowerCase()}.png`);
}

// ─── 2. Exportar Corte 2D SVG puro ───
export function exportSectionSVG({ spec, result }) {
  const svgStr = renderSection2DSVG(spec, result, { showThermalOverlay: false });
  const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  downloadDataUrl(url, `corte-2d-muro-zona-${result.meta.zone.toLowerCase()}.svg`);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

// ─── 3. Exportar Render 3D PNG puro ───
export function exportRender3DPNG({ wall3d, result, transparent = false }) {
  const url = wall3d.capturePNG({ transparent, includePins: true });
  downloadDataUrl(url, `modelo-3d-muro-zona-${result.meta.zone.toLowerCase()}.png`);
}

// ─── 4. Exportar Memoria de Cálculo PDF (Ventana imprimible de precisión vectorial) ───
export function exportMemoryPDF({ spec, result, wall3d, projectInfo = {} }) {
  const png3d = wall3d.capturePNG({ transparent: false, includePins: true });
  const svg2d = renderSection2DSVG(spec, result, { showThermalOverlay: false });
  const secA = result.hygro.sections[0];
  const secATh = result.thermal.sections[0];
  const svgTemp = renderTempProfileSVG(secA, secATh, result.hygro.julyClimate);
  const svgGlaser = renderGlaserSVG(secA, result.hygro.julyClimate);

  const projName = projectInfo.projectName || 'Análisis Térmico e Higrotérmico de Muro Perimetral';
  const author = projectInfo.author || 'Estudiante / Proyectista';
  const today = new Date().toLocaleDateString('es-CL', { year: 'numeric', month: 'long', day: 'numeric' });

  const layerRowsHtml = result.thermal.layerSummary
    .map(l => {
      const matA = result.thermal.sections[0].layers[l.num - 1];
      const matB = result.thermal.sections[1]?.layers[l.num - 1];
      return `<tr>
        <td style="text-align:center;font-weight:800;">${l.num}</td>
        <td><strong>${esc(l.matAName)}</strong>${l.matBName ? `<br><span class="muted">Sección B: ${esc(l.matBName)}</span>` : ''}</td>
        <td class="num">${l.mm}</td>
        <td class="num">${matA.lambda > 0 ? matA.lambda.toFixed(3) : '—'}</td>
        <td class="num">${l.R_A.toFixed(3)}</td>
        <td class="num">${l.R_eq.toFixed(3)}</td>
        <td class="num">${matA.mu > 0 ? Math.round(matA.mu) : '—'}</td>
        <td class="num">${l.Sd_A.toFixed(3)}</td>
      </tr>`;
    })
    .join('');

  const sectionRowsHtml = result.thermal.sections
    .map(s => {
      const hs = result.hygro.sections.find(h => h.id === s.id);
      return `<tr>
        <td><strong>Sección ${esc(s.id)}</strong> (${esc(s.name)})</td>
        <td class="num">${(s.f * 100).toFixed(1)}%</td>
        <td class="num">${s.Rt.toFixed(3)}</td>
        <td class="num">${s.U.toFixed(2)}</td>
        <td class="num">${hs.Rt_cond.toFixed(3)}</td>
        <td class="num">${hs.Rt_min.toFixed(3)}</td>
        <td style="text-align:center;font-weight:800;color:${hs.surfacePass ? '#15803D' : '#B91C1C'}">${hs.surfacePass ? 'CUMPLE' : 'RIESGO'}</td>
        <td style="text-align:center;font-weight:800;color:${hs.interstitialPass ? '#15803D' : '#B91C1C'}">${hs.interstitialPass ? 'CUMPLE' : 'CONDENSA'}</td>
      </tr>`;
    })
    .join('');

  const glaserRowsHtml = (secA.julyGlaser?.interfaces || [])
    .map(it => `<tr class="${it.condenses ? 'row-warn' : ''}">
      <td>${it.k}</td>
      <td>${esc(it.label)}</td>
      <td class="num">${it.Rn.toFixed(3)}</td>
      <td class="num">${it.theta.toFixed(2)} °C</td>
      <td class="num">${it.dewPoint.toFixed(2)} °C</td>
      <td class="num">${it.SdAcc.toFixed(3)} m</td>
      <td class="num">${Math.round(it.Psat)} Pa</td>
      <td class="num">${Math.round(it.Pn)} Pa</td>
      <td style="text-align:center;font-weight:800;color:${it.condenses ? '#B91C1C' : '#15803D'}">${it.condenses ? 'CONDENSA' : 'OK'}</td>
    </tr>`)
    .join('');

  const html = `<!DOCTYPE html>
<html lang="es-CL">
<head>
<meta charset="UTF-8" />
<title>Memoria de Cálculo Térmico e Higrotérmico · ${esc(projName)}</title>
<style>
  @page { size: letter; margin: 14mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; color: #1F2536; margin: 0; padding: 18px; background: #f1f5f9; font-size: 11.5px; line-height: 1.45; }
  .sheet { max-width: 820px; margin: 0 auto; background: #fff; padding: 26px 30px; border: 1.5px solid #cbd5e1; border-radius: 8px; }
  .print-bar { max-width: 820px; margin: 0 auto 14px; display: flex; justify-content: space-between; align-items: center; background: #1F2536; color: #fff; padding: 10px 16px; border-radius: 10px; }
  .print-bar button { background: #FFD000; color: #1F2536; border: 2px solid #1F2536; font-weight: 800; padding: 8px 16px; border-radius: 8px; cursor: pointer; font-size: 13px; }
  header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #1F2536; padding-bottom: 12px; margin-bottom: 16px; }
  h1 { margin: 0; font-size: 19px; letter-spacing: -0.02em; }
  h2 { font-size: 13.5px; text-transform: uppercase; letter-spacing: 0.04em; background: #FFF8EE; border-left: 4px solid #EF3B39; padding: 5px 10px; margin: 18px 0 8px; }
  .badge { display: inline-block; padding: 4px 10px; border-radius: 6px; font-weight: 800; font-size: 12px; border: 1.5px solid #1F2536; }
  .badge.ok { background: #DCFCE7; color: #15803D; }
  .badge.fail { background: #FEE2E2; color: #B91C1C; }
  .meta-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; background: #F8FAFC; padding: 10px 12px; border: 1px solid #CBD5E1; border-radius: 6px; }
  .meta-grid div strong { display: block; font-size: 10px; text-transform: uppercase; color: #64748B; }
  .visuals { display: grid; grid-template-columns: 0.95fr 1.25fr; gap: 12px; margin: 10px 0 14px; align-items: center; }
  .vis-box { border: 1.5px solid #CBD5E1; border-radius: 8px; padding: 8px; background: #fff; text-align: center; }
  .vis-box img { max-width: 100%; max-height: 270px; object-fit: contain; }
  .vis-cap { font-size: 10px; font-weight: 700; color: #475569; margin-top: 4px; }
  table { width: 100%; border-collapse: collapse; margin: 8px 0 12px; font-size: 10.5px; }
  th, td { border: 1px solid #CBD5E1; padding: 5px 7px; }
  th { background: #1F2536; color: #fff; font-weight: 700; text-align: left; }
  td.num { text-align: right; font-variant-numeric: tabular-nums; }
  tr.row-warn { background: #FEF2F2; }
  .muted { color: #64748B; font-size: 9.5px; }
  .formula-box { background: #FFF8EE; border: 1.5px solid #E2E8F0; border-radius: 8px; padding: 10px 12px; font-family: 'Consolas', monospace; font-size: 10.5px; margin: 8px 0; }
  .charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 8px; }
  .chart-card { border: 1px solid #CBD5E1; border-radius: 8px; padding: 6px; }
  .disclaimer { margin-top: 16px; padding: 10px 12px; background: #F8FAFC; border-left: 3px solid #64748B; font-size: 9.8px; color: #475569; }
  .page-break { page-break-before: always; }
  @media print {
    body { background: #fff; padding: 0; }
    .print-bar { display: none !important; }
    .sheet { border: none; padding: 0; max-width: none; }
  }
</style>
</head>
<body>
  <div class="print-bar">
    <span><strong>Memoria de Cálculo lista para guardar como PDF</strong> (Ctrl+P → Guardar como PDF)</span>
    <button onclick="window.print()">Imprimir / Guardar PDF</button>
  </div>
  <div class="sheet">
    <header>
      <div>
        <h1>MEMORIA DE CÁLCULO TÉRMICO E HIGROTÉRMICO</h1>
        <div style="font-size:12.5px;font-weight:700;color:#475569;margin-top:2px;">${esc(projName)}</div>
        <div class="muted" style="margin-top:3px;">Normativa: ${NORMATIVE_META.regulations.join(' · ')}</div>
      </div>
      <div style="text-align:right;">
        <span class="badge ${result.allPass ? 'ok' : 'fail'}">${result.allPass ? '✔ CUMPLE NORMATIVA' : '✖ NO CUMPLE'}</span>
        <div class="muted" style="margin-top:5px;">Fecha: ${esc(today)}</div>
      </div>
    </header>

    <div class="meta-grid">
      <div><strong>Elemento</strong>Muro perimetral (e = ${result.thermal.totalThicknessMm} mm)</div>
      <div><strong>Ubicación / Zona</strong>${esc(result.meta.comuna)} · Zona Térmica ${esc(result.meta.zone)}</div>
      <div><strong>Proyectista / Estudiante</strong>${esc(author)}</div>
      <div><strong>Exigencia OGUC 4.1.10</strong>U máx. = ${result.thermal.U_max} W/m²K</div>
      <div><strong>Clima de diseño (${result.meta.method === 'res1802' ? 'Res. Ex. 1802 Julio' : 'NCh 1973 Anual'})</strong>Te = ${result.hygro.julyClimate.Te.toFixed(1)} °C · HRe = ${(result.hygro.julyClimate.HRe * 100).toFixed(0)}%</div>
      <div><strong>Ambiente interior</strong>Ti = ${result.hygro.julyClimate.Ti.toFixed(1)} °C · HRi = ${(result.hygro.julyClimate.HRi * 100).toFixed(0)}% (φsi,cr = ${result.meta.phiSiCr})</div>
    </div>

    <h2>1. Esquema Constructivo (Corte 2D y Modelo 3D)</h2>
    <div class="visuals">
      <div class="vis-box">${svg2d}<div class="vis-cap">Corte técnico 2D proporcional (Ext → Int)</div></div>
      <div class="vis-box"><img src="${png3d}" alt="Modelo 3D del muro"/><div class="vis-cap">Vista 3D escalonada con capas numeradas</div></div>
    </div>

    <h2>2. Composición de Capas y Propiedades Higrotérmicas</h2>
    <table>
      <thead>
        <tr>
          <th style="width:30px;">#</th>
          <th>Material (Exterior → Interior)</th>
          <th>e [mm]</th>
          <th>λ [W/mK]</th>
          <th>R Sec.A [m²K/W]</th>
          <th>R eq [m²K/W]</th>
          <th>μ [-]</th>
          <th>Sd [m]</th>
        </tr>
      </thead>
      <tbody>${layerRowsHtml}</tbody>
    </table>

    <h2>3. Verificación de Transmitancia Térmica (NCh 853)</h2>
    <div class="formula-box">
      Rsi = ${result.meta.Rsi} m²K/W | Rse = ${result.meta.Rse} m²K/W<br/>
      Límite superior RT' = 1 / Σ(fm / RT,m) = <strong>${result.thermal.Rt_sup.toFixed(3)} m²K/W</strong><br/>
      Límite inferior RT'' = Rsi + Σ(Req,j) + Rse = <strong>${result.thermal.Rt_inf.toFixed(3)} m²K/W</strong><br/>
      Resistencia térmica total RT = (RT' + RT'') / 2 = <strong>${result.thermal.Rt_tot.toFixed(3)} m²K/W</strong> · Error relativo e = <strong>${result.thermal.relErrorPct.toFixed(1)}%</strong> (máx. 20%)<br/>
      Transmitancia U = 1 / RT = ${result.thermal.U_raw.toFixed(3)} W/m²K → Redondeo oficial NCh 853: <strong>U = ${result.thermal.U_final} W/m²K</strong> (Exigencia Zona ${esc(result.meta.zone)}: U ≤ ${result.thermal.U_max} W/m²K) → <strong>${result.thermal.pass ? 'CUMPLE ✔' : 'NO CUMPLE ✖'}</strong>
    </div>

    <div class="page-break"></div>
    <h2>4. Evaluación por Secciones y Condensación Superficial / Intersticial (NCh 1973 / Res. Ex. 1802)</h2>
    <table>
      <thead>
        <tr>
          <th>Sección</th>
          <th>Fracción f</th>
          <th>RT [m²K/W]</th>
          <th>U [W/m²K]</th>
          <th>RT cond.</th>
          <th>RT mín. sup.</th>
          <th>Cond. Sup.</th>
          <th>Cond. Interst.</th>
        </tr>
      </thead>
      <tbody>${sectionRowsHtml}</tbody>
    </table>

    <h2>5. Tabla de Interfases · Método de Glaser (Sección A · Julio)</h2>
    <table>
      <thead>
        <tr>
          <th>k</th><th>Interfaz</th><th>R'n [m²K/W]</th><th>θn [°C]</th><th>θ rocío [°C]</th><th>S'd [m]</th><th>Psat [Pa]</th><th>Pv [Pa]</th><th>Estado</th>
        </tr>
      </thead>
      <tbody>${glaserRowsHtml}</tbody>
    </table>

    <div class="charts-grid">
      <div class="chart-card">${svgTemp}</div>
      <div class="chart-card">${svgGlaser}</div>
    </div>

    <div class="disclaimer">
      <strong>Nota metodológica y fuentes oficiales:</strong> Cálculos basados en la planilla oficial <em>${esc(NORMATIVE_META.sourceWorkbook)}</em>, OGUC Art. 4.1.10 (DS N° 15 MINVU), Res. Ex. N° 1802 MINVU, NCh 853 y NCh 1973. Herramienta educativa y de prediseño desarrollada por <strong>Pa´l Maestro (palmaestro.xyz)</strong>. Para ingreso formal ante Direcciones de Obras Municipales (DOM), valide siempre con la planilla oficial vigente del MINVU y un profesional competente.
    </div>
  </div>
</body>
</html>`;

  const win = window.open('', '_blank');
  if (!win) {
    alert('Tu navegador bloqueó la ventana emergente para generar el PDF. Permite ventanas emergentes en este sitio e intenta nuevamente.');
    return;
  }
  win.document.open();
  win.document.write(html);
  win.document.close();
}
