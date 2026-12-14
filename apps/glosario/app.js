(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  const FICHAS = [
    {
      id: 'cemento-25', cat: 'Hormigón y Obra Gruesa', name: 'Cemento Portland Puzolánico (Saco 25 kg)',
      alias: 'Polpaico, Melón, CBB · Grado Corriente o Alta Resistencia', norm: 'NCh 148 / Ley 20.949',
      format: 'Saco de 25 kg (formato legal vigente en Chile)', price: '$5.000 – $5.700 / saco',
      use: 'Aglomerante base para hormigón (radieres, pilares, sobrecimientos) y morteros de estuco o pega.',
      mistake: 'Guardar sacos directo en el suelo húmedo o agregar agua de más cuando la mezcla endurece (arruina la resistencia).',
      link: '../cubicacion/index.html?tab=hormigon', linkLabel: 'Dosificar hormigón'
    },
    {
      id: 'grado-hormigon', cat: 'Hormigón y Obra Gruesa', name: 'Grado de Hormigón G15, G20, G25, G30',
      alias: 'Antes llamados H15, H20, H25, H30', norm: 'NCh 170:2016 / IDIEM',
      format: 'Dosificación por m³ (sacos 25 kg + ripio + arena + agua)', price: '$95.000 – $135.000 / m³ (hecho en obra)',
      use: 'G15 para radieres livianos y emplantillados; G20 para radieres vehiculares y sobrecimientos; G25–G30 para pilares, vigas y losas estructurales.',
      mistake: 'Dejar que el radier se seque al sol sin curado húmedo los primeros 7 días (produce fisuras y polvo superficial).',
      link: '../cubicacion/index.html?tab=hormigon', linkLabel: 'Dosificador IDIEM'
    },
    {
      id: 'fierro-estriado', cat: 'Hormigón y Obra Gruesa', name: 'Acero / Fierro Estriado A630-420H',
      alias: 'Fierro del 8, 10, 12, 16 mm (tira de 6 m o 12 m)', norm: 'NCh 204',
      format: 'Barras de 6 m (retail) o 12 m (distribuidor) · Ø6 a Ø16 mm', price: '$3.800 – $11.500 / tira 6 m (según Ø)',
      use: 'Armadura longitudinal de pilares, cadenas, vigas y fundaciones; Ø6 mm (liso o estriado) para estribos.',
      mistake: 'Cerrar estribos con gancho a 90° en vez de gancho sísmico a 135° o dejar el fierro pegado al moldaje sin separadores.',
      link: '../cubicacion/index.html?tab=fierro', linkLabel: 'Cubicar enfierradura'
    },
    {
      id: 'alambre-18', cat: 'Hormigón y Obra Gruesa', name: 'Alambre Negro Recocido N°18',
      alias: 'Alambre de amarre para enfierradura', norm: 'Uso estructural NCh',
      format: 'Rollo de 1 kg, 5 kg o 25 kg (calibre 1,24 mm)', price: '$2.400 – $3.200 / kg',
      use: 'Amarrar estribos a barras longitudinales y traslapes de malla antes de hormigonar. Rinde aprox. 10–15 kg por tonelada de fierro.',
      mistake: 'Usar alambre galvanizado tieso en vez de recocido (se corta al torcer con el alicate tortol).',
      link: '../cubicacion/index.html?tab=fierro', linkLabel: 'Calcular kilos'
    },
    {
      id: 'malla-acma', cat: 'Hormigón y Obra Gruesa', name: 'Malla Acma / Electrosoldada (C-92 / C-139)',
      alias: 'Malla para radier y losas', norm: 'NCh 218',
      format: 'Paño de 2,60 × 5,00 m (13 m² nominal / ~11,5 m² útil con traslape)', price: '$24.000 – $36.000 / paño',
      use: 'Controla retracción por fraguado en radieres (C-92) y refuerza pisos de mayor carga (C-139).',
      mistake: 'Dejar la malla tirada en el fondo pegada al polietileno sin calugas: debe quedar en el tercio superior del radier.',
      link: '../tarifario/index.html', linkLabel: 'Ver tarifa radier'
    },
    {
      id: 'polietileno-02', cat: 'Hormigón y Obra Gruesa', name: 'Polietileno Barrera de Humedad (0,2 mm)',
      alias: 'Manga plástica negra/transparente para radier', norm: 'MITO MINVU DS 85',
      format: 'Rollo ancho 2 m a 4 m (espesor 0,15 a 0,20 mm)', price: '$1.100 – $1.800 / m²',
      use: 'Corta la humedad por capilaridad desde el terreno hacia el radier y evita salitre/eflorescencias en muros.',
      mistake: 'Usar plástico delgado de pintura que se rompe con la grava o no traslapar al menos 20 cm con cinta.',
      link: '../tarifario/index.html', linkLabel: 'Ver tarifa radier'
    },
    {
      id: 'volcanita', cat: 'Tabiquería y Maderas', name: 'Yeso-Cartón / Volcanita (ST, RH y RF)',
      alias: 'Plancha gris (ST), verde (RH baño/cocina), roja (RF fuego)', norm: 'NCh 146',
      format: 'Plancha 1,20 × 2,40 m (2,88 m²) · espesores 10 / 12,5 / 15 mm', price: '$6.700 – $7.300 (ST 10 mm) · $11.500–$13.500 (RH)',
      use: 'Revestimiento interior de tabiques y cielos secos, zonas húmedas (RH) y muros cortafuego (RF).',
      mistake: 'Instalar ST gris dentro de duchas o pegar planchas tocando el radier (dejar 1 cm de holgura abajo contra humedad).',
      link: '../cubicacion/index.html?tab=metalcon', linkLabel: 'Cubicar tabique'
    },
    {
      id: 'metalcon', cat: 'Tabiquería y Maderas', name: 'Perfilería Metalcon (Canal U y Montante C)',
      alias: 'Tabique 0,5 mm vs Estructural 0,85 mm', norm: 'NCh 427 / AISI',
      format: 'Tiras de 2,40 / 3,00 m (tabique) y 6,00 m (estructural)', price: '$2.200 – $4.000 (tabique) · $10.400 – $11.200 (est. 6 m)',
      use: 'Estructura galvanizada liviana para tabiques interiores (0,5 mm cada 40/60 cm) o ampliaciones soportantes (0,85 mm+).',
      mistake: 'Usar perfiles 0,5 mm de tabique para soportar techumbre o segundo piso: no tienen capacidad estructural.',
      link: '../cubicacion/index.html?tab=metalcon', linkLabel: 'Cubicar Metalcon'
    },
    {
      id: 'osb-estructural', cat: 'Tabiquería y Maderas', name: 'Tablero OSB Estructural (9,5 y 11,1 mm)',
      alias: 'Plancha OSB APA / LP para muros y techos', norm: 'APA / PS2',
      format: 'Plancha 1,22 × 2,44 m (2,98 m²)', price: '$9.500 – $11.500 (9,5 mm) · $11.000 – $13.500 (11,1 mm)',
      use: 'Arriostramiento estructural de muros (9,5 mm) y base obligatoria continua para teja asfáltica (11,1 mm).',
      mistake: 'Instalar planchas pegadas a tope sin los 3 mm de dilatación perimetral (se soplan con la humedad).',
      link: '../dimensionador/index.html', linkLabel: 'Optimizar cortes'
    },
    {
      id: 'terciado-est', cat: 'Tabiquería y Maderas', name: 'Terciado Estructural Pino Radiata',
      alias: 'Placa terciada 9, 12, 15, 18 mm', norm: 'NCh 724',
      format: 'Plancha 1,22 × 2,44 m', price: '$13.000 – $15.000 (9 mm) · $19.000 – $24.500 (15–18 mm)',
      use: 'Entrepisos (18 mm), moldajes de hormigón, bases de cubierta y muebles estructurales de taller.',
      mistake: 'Usar terciado ranurado decorativo o de 9 mm como piso de segundo nivel (se flecta y cruje).',
      link: '../dimensionador/index.html', linkLabel: 'Dimensionar planchas'
    },
    {
      id: 'pino-ipv', cat: 'Tabiquería y Maderas', name: 'Pino Impregnado al Vacío (IPV)',
      alias: 'Madera verde impregnada CCA / CuAz', norm: 'NCh 819',
      format: 'Piezas 2×2", 2×3", 2×4", 2×6" en largo 3,20 m', price: '$3.200 – $11.500 / pieza 3,20 m (según escuadría)',
      use: 'Estructuras exteriores, soleras inferiores en contacto con radier, cobertizos, cierros y cerchas.',
      mistake: 'Cortar puntas de madera impregnada y dejarlas sin sellar con preservante al apoyarlas en tierra o humedad.',
      link: '../tarifario/index.html', linkLabel: 'Ver tarifas'
    },
    {
      id: 'melamina-18', cat: 'Tabiquería y Maderas', name: 'Melamina 15 / 18 mm + Tapacanto PVC',
      alias: 'Tablero mueblería 183×250 o 183×244 cm', norm: 'EN 14322',
      format: 'Plancha 1,83 × 2,50 m (Arauco/Vesto) o 1,83 × 2,44 m', price: '$34.000 – $58.000 / plancha (según color/textura)',
      use: 'Muebles de cocina, clósets, vanitorios (preferir sustrato RH hidrofugo en zonas húmedas).',
      mistake: 'Pedir cortes en la barraca sin indicar qué cantos llevan tapacanto ni la dirección de la veta.',
      link: '../dimensionador/index.html', linkLabel: 'Dimensionador 2D'
    },
    {
      id: 'zinc-5v', cat: 'Techumbre y Aislación', name: 'Plancha Zinc-Alum 5V y Acanalada (0,35 mm)',
      alias: 'Plancha de techo 5V / Zinc ondulado AZM150', norm: 'ASTM A792 / AZM150',
      format: 'Ancho útil 0,80 m (5V) o 0,76 m (acanalada) · largos 2,5 / 3,0 / 3,66 m', price: '$8.150 – $12.000 / plancha (según largo)',
      use: 'Cubierta metálica liviana para viviendas, cobertizos y galpones. Pendiente mínima 15% (5V) / 18% (acanalada).',
      mistake: 'Atornillar en el valle (donde corre el agua) en vez de la cresta o usar espesor 0,25 mm que se abolla al pisar.',
      link: '../cubicacion/index.html?tab=techos', linkLabel: 'Cubicar techos'
    },
    {
      id: 'teja-asfaltica', cat: 'Techumbre y Aislación', name: 'Teja Asfáltica (Paquete 3 m²)',
      alias: 'Teja chilena asfáltica / Shingle 3 lengüetas o arquitectónica', norm: 'ASTM D3462',
      format: 'Paquete cubre ~3,0 m² útiles (peso aprox. 28–32 kg)', price: '$26.000 – $38.000 / paquete',
      use: 'Cubierta silenciosa con lluvia, ideal para pendientes sobre 25% instalada sobre OSB 11,1 mm y fieltro #15.',
      mistake: 'No sumar paquetes extra para la hilada de arranque y la cumbrera, o instalar sin base de OSB continua.',
      link: '../cubicacion/index.html?tab=techos', linkLabel: 'Cubicar teja'
    },
    {
      id: 'fieltro-membrana', cat: 'Techumbre y Aislación', name: 'Fieltro Asfáltico #15 vs Membrana Hidrófuga',
      alias: 'Papel fieltro / Tyvek respirable', norm: 'OGUC Art. 4.1.10',
      format: 'Fieltro rollo 40 m² · Membrana respirable rollo 75 m²', price: '$15.000 – $22.000 (fieltro) · $48.000 – $68.000 (membrana)',
      use: 'Segunda barrera contra condensación y lluvia impulsada por viento en techumbres y muros perimetrales.',
      mistake: 'Traslapar de arriba hacia abajo (el agua se mete entre las capas): siempre se instala desde el alero hacia arriba.',
      link: '../cubicacion/index.html?tab=techos', linkLabel: 'Calcular rollos'
    },
    {
      id: 'lana-mineral', cat: 'Techumbre y Aislación', name: 'Lana Mineral / Lana de Vidrio Aislante (R100)',
      alias: 'Aislapol / Lana en rollo 50 mm o 80 mm', norm: 'OGUC Reglamentación Térmica',
      format: 'Rollo libre 1,20 × 12 m (~14,4 m²)', price: '$24.000 – $38.000 / rollo',
      use: 'Aislación térmica y acústica interior en tabiques Metalcon/madera y entretechos según zona térmica de Chile.',
      mistake: 'Aplastar la lana dentro del tabique para que entre a la fuerza: pierde la cámara de aire y baja su poder aislante.',
      link: '../cubicacion/index.html?tab=metalcon', linkLabel: 'Cubicar aislación'
    },
    {
      id: 'policarbonato', cat: 'Techumbre y Aislación', name: 'Policarbonato Alveolar con Filtro UV (6–8 mm)',
      alias: 'Plancha translúcida para cobertizo / terraza', norm: 'Protección UV coextruida',
      format: 'Plancha 2,10 × 2,90 m o 2,10 × 5,80 m', price: '$32.000 – $54.000 (2,10×2,90 m)',
      use: 'Cobertizos luminosos, loggias y terrazas. Requiere perfil conector H, perfil de cierre U y cinta aluminio/respirable.',
      mistake: 'Instalar la cara UV hacia abajo o sellar ambos extremos con silicona común (junta humedad y se pone verde por dentro).',
      link: '../cubicacion/index.html?tab=techos', linkLabel: 'Cubicar policarbonato'
    },
    {
      id: 'adhesivo-c2', cat: 'Cerámicos y Pintura', name: 'Adhesivo Cerámico C1 vs Porcelanato C2 / AC',
      alias: 'Bekron DA / AC / Pegamento en polvo 25 kg', norm: 'NCh / ISO 13007',
      format: 'Saco 25 kg (rinde 4 a 6 m² según llana y doble encolado)', price: '$5.500 – $7.500 (C1) · $9.500 – $14.500 (AC/C2)',
      use: 'C1 para cerámica absorbente sobre hormigón/estuco; C2/AC flexible obligatorio para porcelanato, pisos sobre madera/fibrocemento o gran formato.',
      mistake: 'Pegar porcelanato grande con adhesivo C1 barato o hacer "manchones" en las puntas en vez de usar llana dentada.',
      link: '../cubicacion/index.html?tab=ceramicos', linkLabel: 'Cubicar adhesivo'
    },
    {
      id: 'frague', cat: 'Cerámicos y Pintura', name: 'Fragüe / Boquilla (Con o sin arena)',
      alias: 'Fragüe bolsa 1 kg o 5 kg', norm: 'ISO 13007 CG2',
      format: 'Bolsa 1 kg / 5 kg (colores estándar y antihongos)', price: '$2.200 – $3.500 / kg',
      use: 'Sella las juntas entre palmetas evitando filtraciones y absorbiendo dilatación térmica.',
      mistake: 'Fraguado inmediato antes de que tire el adhesivo (24 h) o dejar junta 0 mm en cerámica que no es rectificada.',
      link: '../cubicacion/index.html?tab=ceramicos', linkLabel: 'Calcular fragüe'
    },
    {
      id: 'esmalte-latex', cat: 'Cerámicos y Pintura', name: 'Látex vs Esmalte al Agua + Sellador',
      alias: 'Galón (3,78 L) o Tineta (15–19 L)', norm: 'Pinturas base agua bajo VOC',
      format: 'Galón ~3,78 L (30–40 m²/mano) · Tineta ~18–19 L', price: '$14.000 – $26.000 / galón · $52.000 – $95.000 / tineta',
      use: 'Látex para cielos y muros secos de bajo roce; Esmalte al agua lavable para pasillos, cocinas, baños y fachadas.',
      mistake: 'Pintar directo sobre yeso-cartón o estuco nuevo sin sellador acrílico (chupa el doble de pintura y queda veteado).',
      link: '../cubicacion/index.html?tab=pintura', linkLabel: 'Cubicar pintura'
    },
    {
      id: 'tarugo-mariposa', cat: 'Fijaciones y Ferretería', name: 'Tarugo Fischer vs Anclaje Mariposa / Paloma',
      alias: 'Tarugo plástico para muro sólido vs anclaje hueco', norm: 'Fijaciones mecánicas',
      format: 'Caja o bolsa de 25–100 unidades (Ø6, Ø8, Ø10 mm)', price: '$1.800 – $6.500 / bolsa',
      use: 'Tarugo de nylon (Ø6–10 mm) para concreto/ladrillo; tarugo tipo paloma, mariposa o helicoidal para colgar peso en yeso-cartón sin montante.',
      mistake: 'Usar tarugo común de concreto en Volcanita: al colgar un mueble o TV se arranca con pedazo de plancha.',
      link: '../cachai-o-no.html', linkLabel: 'Jugar ¿Cachai o no?'
    },
    {
      id: 'tornillo-crs', cat: 'Fijaciones y Ferretería', name: 'Tornillo Volcanita CRS (Punta Fina vs Broca) y Lenteja',
      alias: 'Tornillo negro 6×1 1/4" y tornillo framer 8×1/2"', norm: 'ASTM C1002 / C954',
      format: 'Caja 100 / 500 / 1.000 unidades', price: '$3.500 – $9.500 / caja',
      use: 'Punta fina para Metalcon 0,5 mm y madera; punta broca para Metalcon estructural 0,85 mm+; cabeza lenteja para unir perfiles.',
      mistake: 'Hundir la cabeza del CRS rompiendo el papel de la Volcanita (pierde el 70% del agarre de la plancha).',
      link: '../cubicacion/index.html?tab=metalcon', linkLabel: 'Calcular tornillos'
    },
    {
      id: 'tornillo-techo', cat: 'Fijaciones y Ferretería', name: 'Tornillo Techo Hexagonal con Golilla Neopreno',
      alias: 'Autoperforante de techo 12×2" o 12×2 1/2"', norm: 'Zincado / Clase 3',
      format: 'Bolsa o caja de 100 unidades (punta madera o punta metal)', price: '$5.500 – $9.500 / 100 u.',
      use: 'Fija planchas de Zinc-Alum a costaneras de madera o Metalcon sellando la perforación contra lluvia.',
      mistake: 'Apretar hasta aplastar y reventar la goma de neopreno (a los 6 meses empieza la gotera por el tornillo).',
      link: '../cubicacion/index.html?tab=techos', linkLabel: 'Calcular tornillos'
    },
    {
      id: 'golilla', cat: 'Fijaciones y Ferretería', name: 'Golilla Plana y Golilla de Presión',
      alias: 'En otros países "arandela" — en Chile se pide "golilla"', norm: 'DIN 125 / DIN 127',
      format: 'Por unidad o caja según diámetro de perno (1/4" a 3/4")', price: '$80 – $350 / unidad',
      use: 'Reparte la presión del perno/tuerca sobre madera o metal evitando que se hunda; la de presión frena el aflojamiento por vibración.',
      mistake: 'Apretar pernos coche o tirafondos directo contra madera blanda sin golilla plana.',
      link: '../cubicacion/index.html?tab=unidades', linkLabel: 'Conversor pulgadas'
    }
  ];

  let activeCat = 'Todas';

  function showToast(msg) {
    const t = $('glToast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove('show'), 2400);
  }

  function postHeight() {
    if (window.parent === window) return;
    const h = Math.max(600, Math.ceil(($('glApp').offsetHeight || 800) + 22));
    window.parent.postMessage({ type: 'pm-glosario-height', height: h }, '*');
  }

  function renderCats() {
    const cats = ['Todas'].concat(Array.from(new Set(FICHAS.map(f => f.cat))));
    $('glCats').innerHTML = cats.map(c =>
      '<button type="button" class="gl-cat-btn' + (c === activeCat ? ' active' : '') + '" data-cat="' + c + '">' + c + '</button>'
    ).join('');
    $('glCats').querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        renderCats();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    const q = ($('glSearch').value || '').trim().toLowerCase();
    const list = FICHAS.filter(f => {
      if (activeCat !== 'Todas' && f.cat !== activeCat) return false;
      if (!q) return true;
      return (f.name + ' ' + f.alias + ' ' + f.cat + ' ' + f.norm + ' ' + f.use + ' ' + f.mistake).toLowerCase().includes(q);
    });

    $('glCounter').textContent = list.length + ' de ' + FICHAS.length + ' fichas';
    $('glGrid').innerHTML = list.map(f =>
      '<article class="gl-item">' +
        '<div class="gl-item-head">' +
          '<div class="gl-badges">' +
            '<span class="gl-cat-tag">' + f.cat + '</span>' +
            '<span class="gl-norm-tag">' + f.norm + '</span>' +
          '</div>' +
          '<span class="gl-price-pill">' + f.price + '</span>' +
        '</div>' +
        '<h2 class="gl-item-name">' + f.name + '</h2>' +
        '<p class="gl-alias">Cómo se pide: ' + f.alias + '</p>' +
        '<div class="gl-specs">' +
          '<div><strong>Formato Chile:</strong> ' + f.format + '</div>' +
          '<div><strong>Uso en obra:</strong> ' + f.use + '</div>' +
        '</div>' +
        '<div class="gl-tip"><strong>Error típico a evitar:</strong> ' + f.mistake + '</div>' +
        '<div class="gl-item-foot">' +
          '<a class="gl-action-link" href="' + f.link + '">' + f.linkLabel + '</a>' +
          '<button type="button" class="gl-copy-btn" data-copy="' + f.id + '">Copiar ficha</button>' +
        '</div>' +
      '</article>'
    ).join('') || '<div class="gl-card">No encontramos esa ficha. Prueba buscando "cemento", "volcanita", "zinc", "metalcon" o "tarugo".</div>';

    $('glGrid').querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = FICHAS.find(x => x.id === btn.dataset.copy);
        if (!f) return;
        const txt =
          'FICHA TÉCNICA · Pa´l Maestro Chile\n' +
          f.name + ' (' + f.norm + ')\n' +
          'Cómo pedirlo: ' + f.alias + '\n' +
          'Formato: ' + f.format + '\n' +
          'Precio ref.: ' + f.price + '\n' +
          'Uso: ' + f.use + '\n' +
          'Ojo en obra: ' + f.mistake + '\n' +
          'Más fichas en https://www.palmaestro.xyz/p/glosario.html';
        navigator.clipboard.writeText(txt).then(() => showToast('Ficha copiada para WhatsApp')).catch(() => showToast('No se pudo copiar'));
      });
    });
    postHeight();
  }

  $('glSearch').addEventListener('input', renderGrid);
  renderCats();
  renderGrid();
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(postHeight).observe($('glApp'));
  window.addEventListener('resize', postHeight);
})();
