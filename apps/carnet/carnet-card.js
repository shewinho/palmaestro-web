import { drawSignatureOnCtx, JERSEY_MAP } from './chavalito-engine.js';

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawGridBackground(ctx, w, h, bgColor, gridColor, step = 28) {
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let x = 0; x <= w; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y <= h; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
}

function drawFakeBarcode(ctx, x, y, w, h, seedText) {
  let seed = 17;
  for (let i = 0; i < seedText.length; i++) {
    seed = (seed * 31 + seedText.charCodeAt(i)) % 9973;
  }
  ctx.fillStyle = '#1F2536';
  let cx = x;
  while (cx < x + w - 4) {
    seed = (seed * 48271) % 2147483647;
    const barW = 2 + (seed % 5);
    const gap = 2 + ((seed >> 3) % 4);
    ctx.fillRect(cx, y, Math.min(barW, x + w - cx), h);
    cx += barW + gap;
  }
}

function drawStamp(ctx, cx, cy, labelTop, labelBottom) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.16);
  ctx.strokeStyle = 'rgba(201, 35, 37, 0.88)';
  ctx.fillStyle = 'rgba(201, 35, 37, 0.88)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 58, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 2);
  ctx.stroke();
  ctx.font = '900 14px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(labelTop, 0, -10);
  ctx.font = '900 12px ui-monospace, Consolas, monospace';
  ctx.fillText(labelBottom, 0, 10);
  ctx.restore();
}

function drawHazardBar(ctx, x, y, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.fillStyle = '#FFD000';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#1F2536';
  for (let i = -h; i < w + h; i += 34) {
    ctx.beginPath();
    ctx.moveTo(x + i, y);
    ctx.lineTo(x + i + 17, y);
    ctx.lineTo(x + i + 17 - h, y + h);
    ctx.lineTo(x + i - h, y + h);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export async function buildCarnetCanvas({
  portraitDataUrl,
  username,
  nickname,
  specialty,
  city,
  teamId,
  memberNumber,
  signatureStrokes,
  signatureCode,
  points,
  bgHex,
  issuedDate,
}) {
  const W = 1200;
  const H = 760;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(14, 14, W - 28, H - 28, 36);
  ctx.clip();
  drawGridBackground(ctx, W, H, '#FFF8EE', 'rgba(28, 39, 84, 0.08)', 28);

  // Encabezado oficial
  ctx.fillStyle = '#1C2754';
  ctx.fillRect(14, 14, W - 28, 122);
  drawHazardBar(ctx, 14, 136, W - 28, 14);

  // Logo PM
  ctx.fillStyle = '#FFD000';
  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(48, 36, 76, 76, 18);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1F2536';
  ctx.font = '900 36px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PM', 86, 76);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFD000';
  ctx.font = '900 16px ui-monospace, Consolas, monospace';
  ctx.fillText('CREDENCIAL OFICIAL DEL MESÓN DIGITAL · CHILE', 146, 56);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 42px system-ui, -apple-system, sans-serif';
  ctx.fillText('CARNET PA´L MAESTRO', 146, 100);

  // Número de socio
  const numLabel = memberNumber
    ? `N° ${String(memberNumber).padStart(5, '0')}`
    : 'VISTA PREVIA';
  ctx.fillStyle = '#FFD000';
  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(W - 270, 42, 222, 64, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1F2536';
  ctx.font = '900 28px ui-monospace, Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(numLabel, W - 159, 75);

  // Marco izquierdo con foto de perfil del Chavalit@ 3D
  const pX = 52;
  const pY = 186;
  const pW = 390;
  const pH = 446;

  ctx.fillStyle = '#1F2536';
  ctx.beginPath();
  ctx.roundRect(pX + 10, pY + 10, pW, pH, 26);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(pX, pY, pW, pH, 26);
  ctx.clip();
  ctx.fillStyle = bgHex || '#FFF8EE';
  ctx.fillRect(pX, pY, pW, pH);
  if (portraitDataUrl) {
    try {
      const img = await loadImage(portraitDataUrl);
      const scale = Math.max(pW / img.width, pH / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, pX + (pW - dw) / 2, pY + (pH - dh) / 2, dw, dh);
    } catch (_) {}
  }
  ctx.restore();

  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(pX, pY, pW, pH, 26);
  ctx.stroke();

  // Cinta washi superior
  ctx.save();
  ctx.translate(pX + pW / 2, pY - 2);
  ctx.rotate(-0.04);
  ctx.fillStyle = 'rgba(255, 208, 0, 0.92)';
  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 3;
  ctx.fillRect(-68, -15, 136, 28);
  ctx.strokeRect(-68, -15, 136, 28);
  ctx.restore();

  // Puntos badge abajo del retrato
  if (points) {
    ctx.fillStyle = '#1C2754';
    ctx.strokeStyle = '#1F2536';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(pX + 16, pY + pH - 46, 146, 32, 999);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFD000';
    ctx.font = '900 15px ui-monospace, Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${points} PTS MESÓN`, pX + 89, pY + pH - 29);
  }

  // Columna derecha
  const rx = 486;
  const rw = W - rx - 52;

  // Nombre + @username
  ctx.textAlign = 'left';
  ctx.fillStyle = '#64748B';
  ctx.font = '800 15px ui-monospace, Consolas, monospace';
  ctx.fillText('SOCIO DEL MESÓN', rx, 202);

  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(rx, 212, rw, 84, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1F2536';
  ctx.font = '900 32px system-ui, -apple-system, sans-serif';
  ctx.fillText(String(nickname || 'Maestro del Mesón').slice(0, 22), rx + 18, 246);

  const handle = username ? `@${String(username).replace(/^@/, '')}` : '@maestro_meson';
  ctx.fillStyle = '#C92325';
  ctx.font = '900 19px ui-monospace, Consolas, monospace';
  ctx.fillText(handle, rx + 18, 278);

  // Fila doble: Especialidad + Equipo / Afición
  const halfW = (rw - 18) / 2;
  const drawMiniField = (label, value, x, y, w) => {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748B';
    ctx.font = '800 14px ui-monospace, Consolas, monospace';
    ctx.fillText(label, x, y);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#1F2536';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.roundRect(x, y + 10, w, 52, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1F2536';
    ctx.font = '800 20px system-ui, -apple-system, sans-serif';
    ctx.fillText(String(value || '—').slice(0, 22), x + 14, y + 37);
  };

  const teamObj = teamId && teamId !== 'none' ? JERSEY_MAP[teamId] : null;
  drawMiniField('ESPECIALIDAD / RUBRO', specialty || 'Maestro Chasquilla', rx, 322, halfW);
  drawMiniField('CAMISETA / EQUIPO', teamObj ? teamObj.name : 'Equipo Pa´l Maestro', rx + halfW + 18, 322, halfW);

  // Fila doble: Ciudad + Código Firma
  drawMiniField('CIUDAD / COMUNA', city || 'Chile', rx, 404, halfW);
  drawMiniField('CÓDIGO DE FIRMA ÚNICA', signatureCode || '#PM-0000', rx + halfW + 18, 404, halfW);

  // Caja de Firma a mano alzada + Timbre oficial + Código de barras
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(rx, 488, rw, 144, 16);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#64748B';
  ctx.font = '800 13px ui-monospace, Consolas, monospace';
  ctx.fillText('FIRMA REGISTRADA DEL TITULAR', rx + 16, 510);

  // Línea base de firma
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.moveTo(rx + 18, 592);
  ctx.lineTo(rx + rw - 160, 592);
  ctx.stroke();
  ctx.setLineDash([]);

  if (Array.isArray(signatureStrokes) && signatureStrokes.length) {
    drawSignatureOnCtx(ctx, signatureStrokes, rx + 24, 516, rw - 196, 82, '#1C2754', 4.5);
  } else {
    ctx.fillStyle = '#94A3B8';
    ctx.font = 'italic 700 17px system-ui, sans-serif';
    ctx.fillText('Firma pendiente en estudio', rx + 24, 566);
  }

  const dateStr = issuedDate || new Date().toLocaleDateString('es-CL');
  ctx.fillStyle = '#475569';
  ctx.font = '700 13px ui-monospace, Consolas, monospace';
  ctx.fillText(`EMITIDO: ${dateStr}`, rx + 18, 616);

  drawFakeBarcode(ctx, rx + 210, 602, 200, 20, `${username || nickname}-${memberNumber || 1}`);

  // Timbre oficial rojo
  drawStamp(ctx, W - 128, 560, 'VERIFICADO', 'MESÓN CHILE');

  // Pie de carnet
  ctx.fillStyle = '#1F2536';
  ctx.fillRect(14, H - 72, W - 28, 58);
  ctx.fillStyle = '#FFD000';
  ctx.font = '900 19px ui-monospace, Consolas, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('WWW.PALMAESTRO.XYZ/P/CARNET.HTML', 52, H - 42);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'right';
  ctx.fillText('CUENTA PORTABLE · @PAL_MAESTRO CHILE', W - 52, H - 42);

  ctx.restore();

  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.roundRect(14, 14, W - 28, H - 28, 36);
  ctx.stroke();

  return canvas;
}

export async function buildStoryCanvas(opts) {
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  drawGridBackground(ctx, W, H, '#1C2754', 'rgba(56, 189, 248, 0.16)', 40);
  drawHazardBar(ctx, 0, 0, W, 32);
  drawHazardBar(ctx, 0, H - 32, W, 32);

  ctx.fillStyle = '#FFD000';
  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(220, 140, 640, 74, 999);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1F2536';
  ctx.font = '900 30px ui-monospace, Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('COMUNIDAD PA´L MAESTRO CHILE', W / 2, 178);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 82px system-ui, -apple-system, sans-serif';
  ctx.fillText('¡YA TENGO MI', W / 2, 310);
  ctx.fillStyle = '#FFD000';
  ctx.fillText('CARNET DEL MESÓN!', W / 2, 405);

  const carnet = await buildCarnetCanvas(opts);
  const cw = 960;
  const ch = Math.round((carnet.height / carnet.width) * cw);
  ctx.save();
  ctx.translate(W / 2, 920);
  ctx.rotate(-0.02);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.roundRect(-cw / 2 + 18, -ch / 2 + 20, cw, ch, 32);
  ctx.fill();
  ctx.drawImage(carnet, -cw / 2, -ch / 2, cw, ch);
  ctx.restore();

  ctx.fillStyle = '#FFF8EE';
  ctx.strokeStyle = '#1F2536';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(96, 1420, W - 192, 290, 32);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1F2536';
  ctx.font = '900 40px system-ui, -apple-system, sans-serif';
  ctx.fillText('Crea tu cuenta y Chavalit@ 3D gratis:', W / 2, 1502);

  ctx.fillStyle = '#C92325';
  ctx.font = '900 48px ui-monospace, Consolas, monospace';
  ctx.fillText('palmaestro.xyz/p/carnet.html', W / 2, 1580);

  ctx.fillStyle = '#475569';
  ctx.font = '800 30px system-ui, -apple-system, sans-serif';
  ctx.fillText('Etiqueta a @pal_maestro para aparecer en historias', W / 2, 1656);

  return canvas;
}

export function downloadCanvasPng(canvas, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  link.remove();
}
