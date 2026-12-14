(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  // Partidas referenciales Chile 2026-2027 (Base RM / Estándar / Trato neto)
  const ITEMS = [
    {
      id: 'pint-int', cat: 'Pintura', name: 'Pintura interior muros y cielos (sellador + 2 manos)', unit: 'm²',
      moMin: 4000, moMax: 8000, tcMin: 9500, tcMax: 13500,
      desc: 'Incluye protección básica, lijado suave, 1 mano de sellador/imprimante y 2 manos de látex o esmalte al agua. No incluye empaste completo ni andamios sobre 3 m.',
      calcUrl: '../cubicacion/index.html?tab=pintura', calcLabel: 'Cubicar pintura'
    },
    {
      id: 'pint-ext', cat: 'Pintura', name: 'Pintura exterior fachadas (2 manos + sellado fisuras)', unit: 'm²',
      moMin: 6000, moMax: 12000, tcMin: 13000, tcMax: 18500,
      desc: 'Considera lavado/escobillado, sellado de fisuras menores y 2 manos de pintura acrílica exterior. Altura sobre 1 piso o andamio tubular se cotiza aparte.',
      calcUrl: '../cubicacion/index.html?tab=pintura', calcLabel: 'Cubicar pintura'
    },
    {
      id: 'pint-empaste', cat: 'Pintura', name: 'Empaste fino y lijado de muros nuevos (2 manos)', unit: 'm²',
      moMin: 5500, moMax: 9500, tcMin: 9000, tcMax: 14000,
      desc: 'Aplicación de pasta muro interior en 2 manos con llana y lijado listo para pintura. Ideal sobre yeso-cartón o estuco rugoso.',
      calcUrl: '../cubicacion/index.html?tab=pintura', calcLabel: 'Cubicar m²'
    },
    {
      id: 'cer-piso', cat: 'Pisos y Cerámicos', name: 'Instalación de cerámica estándar en piso o muro', unit: 'm²',
      moMin: 18000, moMax: 32000, tcMin: 34000, tcMax: 52000,
      desc: 'Trazado, pegado con adhesivo C1/C2, separadores y fraguado. Sube si hay retiro de cerámica vieja, nivelación de radier o cortes en diagonal.',
      calcUrl: '../cubicacion/index.html?tab=ceramicos', calcLabel: 'Cubicar cerámicos'
    },
    {
      id: 'porc-rect', cat: 'Pisos y Cerámicos', name: 'Instalación de porcelanato rectificado / gran formato', unit: 'm²',
      moMin: 26000, moMax: 45000, tcMin: 48000, tcMax: 78000,
      desc: 'Exige disco diamantado de precisión, doble encolado con adhesivo flexible (AC/C2) y sistema nivelador de cuñas. Incluye fragüe fino.',
      calcUrl: '../cubicacion/index.html?tab=ceramicos', calcLabel: 'Cubicar porcelanato'
    },
    {
      id: 'piso-flot', cat: 'Pisos y Cerámicos', name: 'Instalación piso flotante / vinílico SPC + espuma', unit: 'm²',
      moMin: 6500, moMax: 11500, tcMin: 19500, tcMax: 32000,
      desc: 'Colocación de manta niveladora, piso click y cubrejuntas básicos. Guardapolvos y rebaje de puertas se cobran por unidad o metro lineal.',
      calcUrl: '', calcLabel: ''
    },
    {
      id: 'tab-metalcon', cat: 'Tabiquería y Cielos', name: 'Tabique Metalcon 0,5 mm forrado 2 caras (Volcanita)', unit: 'm²',
      moMin: 11000, moMax: 18500, tcMin: 36000, tcMax: 58000,
      desc: 'Armado de canales/montantes cada 40–60 cm y planchas yeso-cartón 10–12,5 mm por ambas caras (sin empaste final ni pintura). Con lana mineral o placa RH/RF sube el costo de material.',
      calcUrl: '../cubicacion/index.html?tab=metalcon', calcLabel: 'Cubicar Metalcon'
    },
    {
      id: 'tab-cielo', cat: 'Tabiquería y Cielos', name: 'Cielo raso falso (portantes + Volcanita 10 mm + junta)', unit: 'm²',
      moMin: 11500, moMax: 19000, tcMin: 28000, tcMax: 42000,
      desc: 'Entramado nivelado con portantes/omegas, planchas de yeso-cartón 10 mm, huincha de fibra y 1.ª mano de masilla base.',
      calcUrl: '../cubicacion/index.html?tab=metalcon', calcLabel: 'Cubicar planchas'
    },
    {
      id: 'tab-siding', cat: 'Tabiquería y Cielos', name: 'Revestimiento exterior fibrocemento / Siding + membrana', unit: 'm²',
      moMin: 12000, moMax: 20000, tcMin: 32000, tcMax: 49000,
      desc: 'Instalación de membrana hidrófuga, tinglado o siding fibrocemento con esquineros y fijaciones galvanizadas.',
      calcUrl: '../dimensionador/index.html', calcLabel: 'Optimizar planchas'
    },
    {
      id: 'og-radier', cat: 'Obra Gruesa y Hormigón', name: 'Radier de hormigón 8–10 cm (cama ripio + polietileno + malla)', unit: 'm²',
      moMin: 12000, moMax: 22000, tcMin: 35000, tcMax: 64000,
      desc: 'Compactación manual, cama de ripio, polietileno 0,2 mm, malla Acma/electrosoldada, hormigonado G15/G20 y platachado. Excavación profunda aparte.',
      calcUrl: '../cubicacion/index.html?tab=hormigon', calcLabel: 'Dosificar IDIEM'
    },
    {
      id: 'og-estuco', cat: 'Obra Gruesa y Hormigón', name: 'Estuco cemento-arena muros exteriores/interiores (2 cm)', unit: 'm²',
      moMin: 10000, moMax: 17000, tcMin: 21000, tcMax: 32000,
      desc: 'Incluye puntereo/puente adherente, maestras a plomo, chicoteo, carga de mortero 1:3 a 1:4 y platachado.',
      calcUrl: '../cubicacion/index.html?tab=hormigon', calcLabel: 'Dosificar mortero'
    },
    {
      id: 'og-alba', cat: 'Obra Gruesa y Hormigón', name: 'Albañilería ladrillo fiscal o princesa (muro armado)', unit: 'm²',
      moMin: 18000, moMax: 29000, tcMin: 46000, tcMax: 68000,
      desc: 'Pegado a plomo con mortero dosificado y escalerillas cada 3–4 hiladas. Pilares y cadenas de hormigón armado se cubican por separado.',
      calcUrl: '../cubicacion/index.html?tab=fierro', calcLabel: 'Cubicar fierro'
    },
    {
      id: 'og-fierro', cat: 'Obra Gruesa y Hormigón', name: 'Armado y colocación de enfierradura (pilares/cadenas)', unit: 'kg',
      moMin: 950, moMax: 1650, tcMin: 2400, tcMax: 3500,
      desc: 'Corte, doblado de estribos sísmicos 135°, amarre con alambre N°18 y montaje en obra. También suele cobrarse por metro lineal de pilar/cadena armada.',
      calcUrl: '../cubicacion/index.html?tab=fierro', calcLabel: 'Cubicar enfierradura'
    },
    {
      id: 'tech-zinc', cat: 'Techumbre', name: 'Techumbre completa (cerchas/costaneras + fieltro + Zinc 5V)', unit: 'm²',
      moMin: 15000, moMax: 25000, tcMin: 41000, tcMax: 64000,
      desc: 'Armado de estructura en pino IPV o Metalcon estructural, membrana hidrófuga y planchas Zinc-Alum 0,35 mm con fijaciones y caballete.',
      calcUrl: '../cubicacion/index.html?tab=techos', calcLabel: 'Cubicar techos'
    },
    {
      id: 'tech-cambio', cat: 'Techumbre', name: 'Cambio solo cubierta (retiro zinc viejo + plancha nueva)', unit: 'm²',
      moMin: 9500, moMax: 16000, tcMin: 24000, tcMax: 36000,
      desc: 'Desarme de planchas deterioradas, revisión de costaneras existentes e instalación de cubierta nueva con sellos. No incluye retiro en tolva.',
      calcUrl: '../cubicacion/index.html?tab=techos', calcLabel: 'Cubicar techos'
    },
    {
      id: 'tech-teja', cat: 'Techumbre', name: 'Cubierta Teja Asfáltica (base OSB 11,1 mm + fieltro + teja)', unit: 'm²',
      moMin: 16000, moMax: 26000, tcMin: 46000, tcMax: 68000,
      desc: 'Instalación de tablero OSB estructural con dilatación, fieltro #15 y teja asfáltica clavada con cumbreras.',
      calcUrl: '../cubicacion/index.html?tab=techos', calcLabel: 'Cubicar teja'
    },
    {
      id: 'carp-puerta', cat: 'Carpintería y Terminaciones', name: 'Instalación puerta interior con marco y cerradura', unit: 'u.',
      moMin: 35000, moMax: 60000, tcMin: 95000, tcMax: 165000,
      desc: 'Armado y aplomado de marco, fijación de 3 bisagras, cepillado de ajuste, instalación de cerradura y pilastras.',
      calcUrl: '', calcLabel: ''
    },
    {
      id: 'carp-mueble', cat: 'Carpintería y Terminaciones', name: 'Mueble de cocina o clóset en melamina 18 mm (m lineal)', unit: 'ml',
      moMin: 95000, moMax: 160000, tcMin: 230000, tcMax: 390000,
      desc: 'Diseño, armado con herrajes cierre suave e instalación en muro. Cubierta de cuarzo o granito se cotiza aparte.',
      calcUrl: '../dimensionador/index.html', calcLabel: 'Dimensionar planchas'
    },
    {
      id: 'inst-elec', cat: 'Instalaciones (SEC / Gasfitería)', name: 'Punto eléctrico nuevo (enchufe o centro de luz embutido)', unit: 'punto',
      moMin: 22000, moMax: 42000, tcMin: 38000, tcMax: 65000,
      desc: 'Canalización PVC/EMT, cableado libre de halógeno EVA/THHN, caja y artefacto. Para ampliaciones mayores exigir instalador autorizado SEC (TE1).',
      calcUrl: '', calcLabel: ''
    },
    {
      id: 'inst-gasf', cat: 'Instalaciones (SEC / Gasfitería)', name: 'Punto de agua fría/caliente (PPR o cobre) + descarga PVC', unit: 'punto',
      moMin: 35000, moMax: 65000, tcMin: 60000, tcMax: 105000,
      desc: 'Trazado, termofusión PPR o soldadura cobre, prueba de presión y salida sanitaria PVC. Picado y retape de muro aparte si es albañilería.',
      calcUrl: '', calcLabel: ''
    },
    {
      id: 'inst-wc', cat: 'Instalaciones (SEC / Gasfitería)', name: 'Instalación artefacto sanitario (WC o vanitorio con grifería)', unit: 'u.',
      moMin: 35000, moMax: 58000, tcMin: 120000, tcMax: 210000,
      desc: 'Montaje con sello de cera/goma, flexibles, silicona fungicida y prueba de estanqueidad sin fugas.',
      calcUrl: '', calcLabel: ''
    },
    {
      id: 'inst-calefont', cat: 'Instalaciones (SEC / Gasfitería)', name: 'Instalación / cambio calefont ionizado (autorizado SEC)', unit: 'u.',
      moMin: 55000, moMax: 95000, tcMin: 230000, tcMax: 350000,
      desc: 'Incluye conexión de agua, gas, ducto de evacuación según normativa SEC y prueba de fugas con detector. Siempre exigir instalador Clase 3.',
      calcUrl: '', calcLabel: ''
    }
  ];

  const ZONE_FACTORS = {
    centro: { k: 1.00, label: 'RM y Zona Central (base ×1,00)' },
    norte: { k: 1.18, label: 'Norte Grande / Minería (+18% logística y mano de obra)' },
    sur: { k: 1.12, label: 'Sur y Austral (+12% flete y exigencia climática)' },
    regiones: { k: 0.95, label: 'Ciudades Intermedias Centro-Sur (-5% referencia local)' }
  };
  const TIER_FACTORS = {
    basica: { k: 0.92, label: 'Terminación Básica (-8%)' },
    estandar: { k: 1.00, label: 'Estándar Chile (×1,00)' },
    pro: { k: 1.22, label: 'Alta Exigencia / Pro (+22%)' }
  };
  const TAX_FACTORS = {
    trato: { k: 1.00, label: 'Trato directo neto' },
    boleta: { k: 1.1525, label: 'Con retención Boleta de Honorarios (+15,25%)' },
    empresa: { k: 1.30, label: 'Cuadrilla formal / cargas sociales (+30%)' }
  };

  let activeCat = 'Todas';
  let quote = [
    { id: 'pint-int', qty: 45, customPrice: null },
    { id: 'cer-piso', qty: 18, customPrice: null }
  ];

  function fmtCLP(n) {
    return '$' + Math.round(n || 0).toLocaleString('es-CL');
  }
  function round500(n) {
    return Math.round(n / 500) * 500;
  }
  function showToast(msg) {
    const t = $('tmToast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove('show'), 2600);
  }
  function postHeight() {
    if (window.parent === window) return;
    const h = Math.max(600, Math.ceil(($('tmApp').offsetHeight || 800) + 22));
    window.parent.postMessage({ type: 'pm-tarifario-height', height: h }, '*');
  }

  function getMultiplier() {
    const z = ZONE_FACTORS[$('tmZone').value] || ZONE_FACTORS.centro;
    const t = TIER_FACTORS[$('tmTier').value] || TIER_FACTORS.estandar;
    const tx = TAX_FACTORS[$('tmTax').value] || TAX_FACTORS.trato;
    return { total: z.k * t.k * tx.k, z, t, tx };
  }

  function getAdjustedRange(item) {
    const mode = $('tmMode').value;
    const mult = getMultiplier().total;
    const bMin = mode === 'tc' ? item.tcMin : item.moMin;
    const bMax = mode === 'tc' ? item.tcMax : item.moMax;
    const min = round500(bMin * mult);
    const max = round500(bMax * mult);
    const avg = round500((min + max) / 2);
    return { min, max, avg };
  }

  function renderCats() {
    const cats = ['Todas'].concat(Array.from(new Set(ITEMS.map(i => i.cat))));
    $('tmCats').innerHTML = cats.map(c =>
      '<button type="button" class="tm-cat-btn' + (c === activeCat ? ' active' : '') + '" data-cat="' + c + '">' + c + '</button>'
    ).join('');
    $('tmCats').querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        renderCats();
        renderItems();
      });
    });
  }

  function renderJornales() {
    const mult = (ZONE_FACTORS[$('tmZone').value]?.k || 1) * (TAX_FACTORS[$('tmTax').value]?.k || 1);
    const rows = [
      ['Maestro Mayor / Especialista (día)', round500(45000 * mult), round500(75000 * mult)],
      ['Maestro de Segunda (día)', round500(35000 * mult), round500(46000 * mult)],
      ['Ayudante / Jornalero (día)', round500(22000 * mult), round500(32000 * mult)]
    ];
    $('tmJornales').innerHTML = rows.map(r =>
      '<div class="tm-jornal-row"><span>' + r[0] + '</span><strong>' + fmtCLP(r[1]) + ' – ' + fmtCLP(r[2]) + '</strong></div>'
    ).join('');
  }

  function renderItems() {
    const q = ($('tmSearch').value || '').trim().toLowerCase();
    const modeLabel = $('tmMode').value === 'tc' ? 'Todo Costo (MO + material estándar)' : 'Solo Mano de Obra';
    const m = getMultiplier();
    $('tmFactorNote').innerHTML =
      '<strong>Criterio aplicado:</strong> ' + modeLabel + ' · ' + m.z.label + ' · ' + m.t.label + ' · ' + m.tx.label +
      ' (factor combinado <strong>×' + m.total.toFixed(2).replace('.', ',') + '</strong>).';

    const filtered = ITEMS.filter(it => {
      if (activeCat !== 'Todas' && it.cat !== activeCat) return false;
      if (!q) return true;
      return (it.name + ' ' + it.cat + ' ' + it.desc).toLowerCase().includes(q);
    });

    $('tmCountTitle').textContent = filtered.length + ' partidas de referencia (' + ($('tmMode').value === 'tc' ? 'Todo Costo' : 'Mano de Obra') + ')';
    $('tmCards').innerHTML = filtered.map(it => {
      const r = getAdjustedRange(it);
      const calcHtml = it.calcUrl
        ? '<a class="tm-link-calc" href="' + it.calcUrl + '">' + it.calcLabel + '</a>'
        : '<span style="font-size:0.75rem;color:#64748B;">Referencia de obra</span>';
      return (
        '<article class="tm-item">' +
          '<div class="tm-item-top">' +
            '<div class="tm-item-title-box">' +
              '<span class="tm-item-cat">' + it.cat + '</span>' +
              '<h3 class="tm-item-name">' + it.name + '</h3>' +
            '</div>' +
            '<div class="tm-price-box">' +
              '<span class="tm-price-range">' + fmtCLP(r.min) + ' – ' + fmtCLP(r.max) + '</span>' +
              '<span class="tm-price-unit">por ' + it.unit + ' · prom. ' + fmtCLP(r.avg) + '</span>' +
            '</div>' +
          '</div>' +
          '<p class="tm-item-desc">' + it.desc + '</p>' +
          '<div class="tm-item-foot">' +
            calcHtml +
            '<div class="tm-add-row">' +
              '<input type="number" class="tm-qty-in" min="1" step="any" value="10" aria-label="Cantidad en ' + it.unit + '" data-qty-for="' + it.id + '" />' +
              '<button type="button" class="tm-btn-add" data-add="' + it.id + '">+ Cotizar (' + it.unit + ')</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('') || '<div class="tm-card">No encontramos partidas con esa búsqueda. Prueba con "pintura", "cerámica", "metalcon" o "techo".</div>';

    $('tmCards').querySelectorAll('[data-add]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.add;
        const qtyInput = $('tmCards').querySelector('[data-qty-for="' + id + '"]');
        const qty = Math.max(0.5, Number(qtyInput?.value) || 1);
        const existing = quote.find(x => x.id === id);
        if (existing) existing.qty = Number((existing.qty + qty).toFixed(2));
        else quote.push({ id, qty, customPrice: null });
        renderQuote();
        showToast('Partida agregada a tu presupuesto');
      });
    });

    renderJornales();
    postHeight();
  }

  function renderQuote() {
    const wrap = $('tmQuoteItems');
    if (!quote.length) {
      wrap.innerHTML = '<div class="tm-q-empty">Aún no agregas partidas. Toca <strong>+ Cotizar</strong> en cualquier ítem de la lista para armar tu presupuesto y bajarlo a Excel con fórmulas.</div>';
      $('tmTotals').innerHTML = '<div class="tm-tot-row tm-tot-grand"><span>Total estimado</span><span>$0</span></div>';
      postHeight();
      return;
    }

    let subtotal = 0;
    wrap.innerHTML = quote.map((qItem, idx) => {
      const it = ITEMS.find(x => x.id === qItem.id);
      if (!it) return '';
      const defPrice = getAdjustedRange(it).avg;
      const unitPrice = qItem.customPrice !== null ? qItem.customPrice : defPrice;
      const rowTot = unitPrice * qItem.qty;
      subtotal += rowTot;
      return (
        '<div class="tm-q-row">' +
          '<div class="tm-q-top">' +
            '<span class="tm-q-name">' + it.name + ' (' + it.unit + ')</span>' +
            '<button type="button" class="tm-q-del" data-del="' + idx + '" aria-label="Quitar partida">&times;</button>' +
          '</div>' +
          '<div class="tm-q-nums">' +
            '<input type="number" min="0.1" step="any" value="' + qItem.qty + '" data-q-qty="' + idx + '" aria-label="Cantidad" title="Cantidad (' + it.unit + ')" />' +
            '<input type="number" min="0" step="500" value="' + unitPrice + '" data-q-price="' + idx + '" aria-label="Precio unitario CLP" title="Precio unitario CLP" />' +
            '<span class="tm-q-sub">' + fmtCLP(rowTot) + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    const hasCont = $('tmAddContingency').checked;
    const contVal = hasCont ? Math.round(subtotal * 0.10) : 0;
    const grand = subtotal + contVal;

    $('tmTotals').innerHTML =
      '<div class="tm-tot-row"><span>Subtotal partidas</span><strong>' + fmtCLP(subtotal) + '</strong></div>' +
      (hasCont ? '<div class="tm-tot-row"><span>Imprevistos y traslados (10%)</span><strong>' + fmtCLP(contVal) + '</strong></div>' : '') +
      '<div class="tm-tot-row tm-tot-grand"><span>TOTAL ESTIMADO</span><span>' + fmtCLP(grand) + '</span></div>';

    wrap.querySelectorAll('[data-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        quote.splice(Number(btn.dataset.del), 1);
        renderQuote();
      });
    });
    wrap.querySelectorAll('[data-q-qty]').forEach(inp => {
      inp.addEventListener('input', () => {
        const idx = Number(inp.dataset.qQty);
        quote[idx].qty = Math.max(0, Number(inp.value) || 0);
        renderQuote();
      });
    });
    wrap.querySelectorAll('[data-q-price]').forEach(inp => {
      inp.addEventListener('input', () => {
        const idx = Number(inp.dataset.qPrice);
        quote[idx].customPrice = Math.max(0, Number(inp.value) || 0);
        renderQuote();
      });
    });
    postHeight();
  }

  function escXml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function buildSpreadsheetML(sheetName, title, subtitle, headers, rowsXml, footerRowsXml, colWidths) {
    const cols = colWidths.map(w => '<Column ss:AutoFitWidth="0" ss:Width="' + w + '"/>').join('');
    const headCells = headers.map(h => '<Cell ss:StyleID="sHead"><Data ss:Type="String">' + escXml(h) + '</Data></Cell>').join('');
    return (
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<?mso-application progid="Excel.Sheet"?>\n' +
      '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">\n' +
      ' <Styles>\n' +
      '  <Style ss:ID="Default" ss:Name="Normal"><Font ss:FontName="Calibri" ss:Size="11" ss:Color="#1F2536"/></Style>\n' +
      '  <Style ss:ID="sTitle"><Font ss:FontName="Calibri" ss:Size="15" ss:Bold="1" ss:Color="#FFF8EE"/><Interior ss:Color="#1C2754" ss:Pattern="Solid"/></Style>\n' +
      '  <Style ss:ID="sSub"><Font ss:FontName="Calibri" ss:Size="10" ss:Italic="1" ss:Color="#1F2536"/><Interior ss:Color="#FFF3B0" ss:Pattern="Solid"/></Style>\n' +
      '  <Style ss:ID="sHead"><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#1F2536"/><Interior ss:Color="#FFD000" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="2"/></Borders></Style>\n' +
      '  <Style ss:ID="sTxt"><Alignment ss:WrapText="1" ss:Vertical="Center"/></Style>\n' +
      '  <Style ss:ID="sNum"><NumberFormat ss:Format="#,##0.##"/><Alignment ss:Horizontal="Right" ss:Vertical="Center"/></Style>\n' +
      '  <Style ss:ID="sClp"><NumberFormat ss:Format="&quot;$ &quot;#,##0"/><Alignment ss:Horizontal="Right" ss:Vertical="Center"/></Style>\n' +
      '  <Style ss:ID="sInput"><NumberFormat ss:Format="#,##0.##"/><Interior ss:Color="#ECFDF3" ss:Pattern="Solid"/><Font ss:Bold="1" ss:Color="#1C2754"/><Alignment ss:Horizontal="Right" ss:Vertical="Center"/></Style>\n' +
      '  <Style ss:ID="sTotLbl"><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#1F2536"/><Interior ss:Color="#FFD000" ss:Pattern="Solid"/></Style>\n' +
      '  <Style ss:ID="sTotClp"><Font ss:FontName="Calibri" ss:Size="12" ss:Bold="1" ss:Color="#1F2536"/><Interior ss:Color="#FFD000" ss:Pattern="Solid"/><NumberFormat ss:Format="&quot;$ &quot;#,##0"/></Style>\n' +
      ' </Styles>\n' +
      ' <Worksheet ss:Name="' + escXml(sheetName) + '">\n' +
      '  <Table>\n' +
      cols + '\n' +
      '   <Row ss:Height="28"><Cell ss:MergeAcross="' + (headers.length - 1) + '" ss:StyleID="sTitle"><Data ss:Type="String">' + escXml(title) + '</Data></Cell></Row>\n' +
      '   <Row ss:Height="20"><Cell ss:MergeAcross="' + (headers.length - 1) + '" ss:StyleID="sSub"><Data ss:Type="String">' + escXml(subtitle) + '</Data></Cell></Row>\n' +
      '   <Row ss:Height="22">' + headCells + '</Row>\n' +
      rowsXml + '\n' +
      footerRowsXml + '\n' +
      '  </Table>\n' +
      ' </Worksheet>\n' +
      '</Workbook>'
    );
  }

  function triggerDownload(filename, content) {
    const blob = new Blob([content], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadFullCatalogXls() {
    const m = getMultiplier();
    const modeLabel = $('tmMode').value === 'tc' ? 'Todo Costo' : 'Solo Mano de Obra';
    const headers = ['Categoría', 'Partida de Obra', 'Unidad', 'Mínimo CLP', 'Promedio CLP', 'Máximo CLP', 'Tu Cantidad (editar)', 'Subtotal Promedio (Fórmula)'];
    const rowsXml = ITEMS.map(it => {
      const r = getAdjustedRange(it);
      return (
        '   <Row>' +
          '<Cell ss:StyleID="sTxt"><Data ss:Type="String">' + escXml(it.cat) + '</Data></Cell>' +
          '<Cell ss:StyleID="sTxt"><Data ss:Type="String">' + escXml(it.name) + '</Data></Cell>' +
          '<Cell ss:StyleID="sTxt"><Data ss:Type="String">' + escXml(it.unit) + '</Data></Cell>' +
          '<Cell ss:StyleID="sClp"><Data ss:Type="Number">' + r.min + '</Data></Cell>' +
          '<Cell ss:StyleID="sClp"><Data ss:Type="Number">' + r.avg + '</Data></Cell>' +
          '<Cell ss:StyleID="sClp"><Data ss:Type="Number">' + r.max + '</Data></Cell>' +
          '<Cell ss:StyleID="sInput"><Data ss:Type="Number">0</Data></Cell>' +
          '<Cell ss:StyleID="sClp" ss:Formula="=RC[-3]*RC[-1]"><Data ss:Type="Number">0</Data></Cell>' +
        '</Row>'
      );
    }).join('\n');
    const n = ITEMS.length;
    const footerRows =
      '   <Row ss:Height="24">' +
        '<Cell ss:MergeAcross="6" ss:StyleID="sTotLbl"><Data ss:Type="String">TOTAL PRESUPUESTO SEGÚN CANTIDADES INGRESADAS (FÓRMULA AUTOMÁTICA)</Data></Cell>' +
        '<Cell ss:StyleID="sTotClp" ss:Formula="=SUM(R[-' + n + ']C:R[-1]C)"><Data ss:Type="Number">0</Data></Cell>' +
      '</Row>' +
      '   <Row><Cell ss:MergeAcross="7" ss:StyleID="sSub"><Data ss:Type="String">Fuente: Pa´l Maestro Chile (palmaestro.xyz/p/tarifario.html) · Edita la columna verde "Tu Cantidad" para cotizar al instante.</Data></Cell></Row>';

    const xml = buildSpreadsheetML(
      'Tarifario 2027',
      'TARIFARIO MAESTRO 2027 CHILE · PA\'L MAESTRO (' + modeLabel.toUpperCase() + ')',
      'Ajuste aplicado: ' + m.z.label + ' | ' + m.t.label + ' | ' + m.tx.label,
      headers,
      rowsXml,
      footerRows,
      [125, 290, 55, 95, 95, 95, 115, 140]
    );
    triggerDownload('Tarifario-Maestro-2027-Chile.xls', xml);
    showToast('Excel descargado con fórmulas automáticas');
  }

  function downloadQuoteXls() {
    if (!quote.length) {
      showToast('Agrega al menos una partida primero');
      return;
    }
    const client = ($('tmClient').value || 'Cliente / Obra').trim();
    const modeLabel = $('tmMode').value === 'tc' ? 'Todo Costo' : 'Solo Mano de Obra';
    const hasCont = $('tmAddContingency').checked;
    const headers = ['Ítem', 'Partida', 'Unidad', 'Cantidad', 'Precio Unitario CLP', 'Subtotal (Fórmula)'];
    let sumVal = 0;
    const rowsXml = quote.map((qItem, idx) => {
      const it = ITEMS.find(x => x.id === qItem.id);
      const price = qItem.customPrice !== null ? qItem.customPrice : getAdjustedRange(it).avg;
      const sub = Math.round(price * qItem.qty);
      sumVal += sub;
      return (
        '   <Row>' +
          '<Cell ss:StyleID="sNum"><Data ss:Type="Number">' + (idx + 1) + '</Data></Cell>' +
          '<Cell ss:StyleID="sTxt"><Data ss:Type="String">' + escXml(it.name) + '</Data></Cell>' +
          '<Cell ss:StyleID="sTxt"><Data ss:Type="String">' + escXml(it.unit) + '</Data></Cell>' +
          '<Cell ss:StyleID="sInput"><Data ss:Type="Number">' + qItem.qty + '</Data></Cell>' +
          '<Cell ss:StyleID="sClp"><Data ss:Type="Number">' + price + '</Data></Cell>' +
          '<Cell ss:StyleID="sClp" ss:Formula="=RC[-2]*RC[-1]"><Data ss:Type="Number">' + sub + '</Data></Cell>' +
        '</Row>'
      );
    }).join('\n');

    const n = quote.length;
    const contVal = hasCont ? Math.round(sumVal * 0.10) : 0;
    const footerRows =
      '   <Row>' +
        '<Cell ss:MergeAcross="4" ss:StyleID="sTotLbl"><Data ss:Type="String">SUBTOTAL PARTIDAS</Data></Cell>' +
        '<Cell ss:StyleID="sClp" ss:Formula="=SUM(R[-' + n + ']C:R[-1]C)"><Data ss:Type="Number">' + sumVal + '</Data></Cell>' +
      '</Row>' +
      (hasCont
        ? '   <Row><Cell ss:MergeAcross="4" ss:StyleID="sSub"><Data ss:Type="String">IMPREVISTOS Y TRASLADOS (10%)</Data></Cell><Cell ss:StyleID="sClp" ss:Formula="=R[-1]C*0.1"><Data ss:Type="Number">' + contVal + '</Data></Cell></Row>' +
          '   <Row ss:Height="24"><Cell ss:MergeAcross="4" ss:StyleID="sTotLbl"><Data ss:Type="String">TOTAL ESTIMADO PRESUPUESTO</Data></Cell><Cell ss:StyleID="sTotClp" ss:Formula="=R[-2]C+R[-1]C"><Data ss:Type="Number">' + (sumVal + contVal) + '</Data></Cell></Row>'
        : '   <Row ss:Height="24"><Cell ss:MergeAcross="4" ss:StyleID="sTotLbl"><Data ss:Type="String">TOTAL ESTIMADO PRESUPUESTO</Data></Cell><Cell ss:StyleID="sTotClp" ss:Formula="=R[-1]C"><Data ss:Type="Number">' + sumVal + '</Data></Cell></Row>');

    const xml = buildSpreadsheetML(
      'Presupuesto',
      'PRESUPUESTO DE OBRA · ' + client.toUpperCase(),
      'Modalidad: ' + modeLabel + ' · Generado en Tarifario Maestro 2027 (palmaestro.xyz/p/tarifario.html)',
      headers,
      rowsXml,
      footerRows,
      [45, 295, 55, 80, 120, 130]
    );
    triggerDownload('Presupuesto-Pal-Maestro-2027.xls', xml);
    showToast('Tu presupuesto Excel (.xls) fue descargado');
  }

  function copyQuoteWhatsApp() {
    if (!quote.length) {
      showToast('Agrega al menos una partida primero');
      return;
    }
    const client = ($('tmClient').value || '').trim();
    const modeLabel = $('tmMode').value === 'tc' ? 'Todo Costo' : 'Solo Mano de Obra';
    let sub = 0;
    const lines = quote.map((qItem, idx) => {
      const it = ITEMS.find(x => x.id === qItem.id);
      const price = qItem.customPrice !== null ? qItem.customPrice : getAdjustedRange(it).avg;
      const row = Math.round(price * qItem.qty);
      sub += row;
      return (idx + 1) + '. ' + it.name + ': ' + qItem.qty + ' ' + it.unit + ' × ' + fmtCLP(price) + ' = ' + fmtCLP(row);
    });
    const hasCont = $('tmAddContingency').checked;
    const cont = hasCont ? Math.round(sub * 0.10) : 0;
    const text =
      'PRESUPUESTO REFERENCIAL · Pa´l Maestro 2027\n' +
      (client ? 'Obra / Cliente: ' + client + '\n' : '') +
      'Modalidad: ' + modeLabel + '\n\n' +
      lines.join('\n') + '\n\n' +
      'Subtotal: ' + fmtCLP(sub) + '\n' +
      (hasCont ? 'Imprevistos (10%): ' + fmtCLP(cont) + '\n' : '') +
      'TOTAL ESTIMADO: ' + fmtCLP(sub + cont) + '\n' +
      'Armado en https://www.palmaestro.xyz/p/tarifario.html';
    navigator.clipboard.writeText(text).then(() => showToast('Presupuesto copiado para WhatsApp')).catch(() => showToast('Copia manual bloqueada en este navegador'));
  }

  ['tmMode', 'tmZone', 'tmTier', 'tmTax'].forEach(id => {
    $(id).addEventListener('change', () => {
      renderItems();
      renderQuote();
    });
  });
  $('tmSearch').addEventListener('input', renderItems);
  $('tmAddContingency').addEventListener('change', renderQuote);
  $('btnClearQuote').addEventListener('click', () => { quote = []; renderQuote(); showToast('Presupuesto limpio'); });
  $('btnDownloadCatalogXls').addEventListener('click', downloadFullCatalogXls);
  $('btnDownloadQuoteXls').addEventListener('click', downloadQuoteXls);
  $('btnCopyQuoteWa').addEventListener('click', copyQuoteWhatsApp);

  renderCats();
  renderItems();
  renderQuote();
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(postHeight).observe($('tmApp'));
  window.addEventListener('resize', postHeight);
})();
