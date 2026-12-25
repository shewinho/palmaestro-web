# DESIGN SYSTEM MAESTRO · TODO PA'L MAESTRO (`palmaestro.xyz`)

> **Versión oficial:** `v9.4` (Aprobada como estándar visual y funcional)  
> **Fuente de verdad interactiva:** `Estetica/hardware-preview/preview-inicio-v9_4.html`  
> **Hoja de estilos base (cero Tailwind CDN):** `palmaestro-ui.css` (`theme/palmaestro-ui.css`)  
> **Idioma y voz de marca:** Español chileno técnico y cercano (`optimiza`, `huincha`, `barraca`, `maestro chasquilla`, `síguenos`, `¿cachai?`). Nunca usar voseo argentino.

---

## Cómo usar este sistema en cualquier app de Pa'l Maestro

Para iniciar o migrar cualquiera de las 15 herramientas (Dimensionador 2D, Cubicación Maestra, Reglamentación Térmica 3D, Tarifario 2027, El Mesón Gráfico, Pa'l Sub, Pa'l Cuadro, Ya Nomáh, ¿Cachai o no?, etc.) carga las fuentes y la hoja standalone `palmaestro-ui.css` sin depender de Tailwind Play CDN:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@600;700;800&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="https://shewinho.github.io/palmaestro-web/theme/palmaestro-ui.css" />
```

*(La tipografía variable **Allo** ya viene declarada vía `@font-face` desde `allo-font@1.2.5` dentro de `palmaestro-ui.css`.)*

---

## 1. Identidad y Metáfora Física ("Mesón de Taller + Hardware Industrial")

### 1.1 Concepto rector
Toda interfaz de **Todo Pa'l Maestro** se comporta como un **instrumento físico de obra moldeado en plástico ABS mate y aluminio anodizado cepillado**, apoyado sobre un **tapete de corte de PVC verde autocicatrizante** (`#12483a` — *Cutting Mat*).

No es "una página web con botones con sombra": es un equipo híbrido entre la precisión táctil de **Teenage Engineering (OP-1 / Pocket Operator)**, la robustez de **instrumentación de obra (Fluke, niveles láser, estaciones totales)** y la calidez gráfica del **taller chileno** (placas troqueladas, apuntes a lápiz pasta y papel técnico de obra).

### 1.2 Sistema de iluminación direccional unificada
Todas las superficies, biseles, grabados y el shader WebGL 3D comparten **una única fuente de luz superior izquierda (135°)** expresada mediante variables CSS en `:root` que reaccionan suavemente al cursor (`tickLight()` pausado cuando el mouse se detiene o `document.hidden === true`):

| Variable CSS | Valor inicial | Rol físico |
| :--- | :--- | :--- |
| `--lx`, `--ly` | `-0.60`, `-0.60` | Vector normalizado de luz en rango `[-1, 1]` |
| `--sx`, `--sy` | `calc(var(--lx) * -13px)` | Desplazamiento de sombra principal (paneles y chasis) |
| `--sx-sm`, `--sy-sm` | `calc(var(--lx) * -6px)` | Desplazamiento de sombra corta (botones, hojas de papel) |
| `--rim-x`, `--rim-y` | `calc(var(--lx) * 2px)` | Bisel especular mate superior izquierdo e inferior derecho |
| `--deb-dx`, `--deb-dy` | `calc(var(--lx) * -1.1px)` | Desplazamiento de luz en textos grabados en bajorrelieve |

**Reglas obligatorias de luz y acabado:**
- **Acabado 100% mate:** Prohibidos los brillos vidriosos (`glassmorphism`), `backdrop-filter: blur(...)` sobre WebGL o reflejos blancos tipo gel.
- **Dos profundidades claras:**
  - **Extrude (elevado):** Carcasas, placas troqueladas, perillas, botones y selectores activos.
  - **Inset (hundido):** Pozos de botones (`matte-well`), ranuras de inputs Dymo, pistas de switches (`sw3d`), directorio moldeado (`dir-panel`) y visores oscuros (`cf-stage-frame` / `glass-lcd`).
- **Diferenciación material:** Nunca aplicar la misma textura de ruido a toda la pantalla. El chasis lleva cepillado horizontal (`--tex-alu`), los bumpers caucho grueso (`--tex-rubber`), el ABS micrograno fino (`--tex-resin`), los pozos recubrimiento en polvo (`--tex-powder`) y las hojas de lectura fibra de papel algodón (`--tex-paper`).

---

## 2. Jerarquía de los 3 Materiales Oficiales (Regla de Oro de Superficies)

Toda pantalla de `palmaestro.xyz` y sus 15 aplicaciones se construye combinando **exclusivamente estos 3 materiales funcionales** (sobre el Cutting Mat `#12483a` y dentro del chasis `.chassis-alu`):

| Material | Clases CSS | Color base | Propósito funcional |
| :--- | :--- | :--- | :--- |
| **Material A · Carcasa Exterior** | `.panel-satin`, `.resin-3d.concrete`, `.well-powder`, `.dir-panel` | `#dcdfe4` / `#cfd4dc` | Estructura, navegación y paneles de control físico |
| **Material B · Bandeja de Lectura** | `.paper-sheet` | `#f7f4ec` | Lectura descansada, normativa, memorias y resultados textuales |
| **Material C · Pantallas Activas** | `.cf-stage-frame`, `.pm-visor-frame`, `.glass-lcd`, `.radio-console` | `#132226` / `#10151d` | Simulación, planos SVG/3D, capturas 16:9 y lecturas digitales |

### Material A · Carcasa Exterior (ABS Gris Hormigón Moldeado)
- **CUÁNDO USAR:**
  - Contenedores estructurales principales (`.panel-satin`), barras de herramientas, cabeceras, módulos de perillas/switches (`.resin-3d.concrete`), pozos de filtros (`.well-powder`) y directorios desplegables (`.dir-panel`).
- **CUÁNDO NO USAR:**
  - **Nunca** para bloques largos de lectura, artículos, preguntas extensas ni formularios densos de múltiples filas (ahí la textura gris fatiga la vista; usar Material B).
  - **Nunca** anidar una tarjeta `.panel-satin` dentro de otra `.panel-satin` en celular (evitar "cajas dentro de cajas").

### Material B · Bandejas de Lectura y Ficha Técnica (Papel Algodón `#f7f4ec`)
- **CUÁNDO USAR:**
  - Artículos de blog, preguntas de *¿Cachai o no?*, fichas de especificaciones en modales, memorias de cálculo, tablas de cubicación imprimibles y notas de normativa NCh / OGUC.
  - Siempre limpia y en bandeja técnica (**sin cinta washi flotante** ni bordes negros duros tipo cómic).
- **CUÁNDO NO USAR:**
  - **Nunca** como botón clicable principal ni como base para montar la Perilla WebGL 3D o interruptores de hardware.

### Material C · Pantallas Activas y Visores Oscuros (`#132226` / `#10151d`)
- **CUÁNDO USAR:**
  - Visor panorámico 16:9 de aplicaciones, lienzo de planos de corte SVG (Dimensionador 2D), corte constructivo / modelo 3D (Reglamentación Térmica 3D), vista previa de láminas (El Mesón Gráfico / Pa'l Cuadro), lecturas numéricas OLED y temporizadores (`.glass-lcd`).
- **CUÁNDO NO USAR:**
  - **Nunca** colocar más de **un (1) visor oscuro grande** por pantalla para no dividir el foco visual principal.
  - **Nunca** superponer badges, textos ni botones flotantes tapando la zona útil del dibujo técnico o captura dentro del visor; los controles y métricas van ordenados en el pie técnico (`.pm-stage-footer`).

---

## 3. Sistema de Color Semántico por Categoría y Acción

Todos los pigmentos están calibrados con **saturación mate controlada** (pigmento en plástico ABS bajo luz difusa) y **contraste WCAG AA verificado** (`>= 4.5:1` texto normal, `>= 3.0:1` texto grande):

| Token / Rol | Hex principal | Hex texto | Contraste | Función obligatoria en todas las apps |
| :--- | :--- | :--- | :--- | :--- |
| **Verde Lima Mate** (`--pm-lime`) | `#8dc42c` | `#111f02` | `9.2:1` (AAA) | **Acción primaria única:** `abrir ficha ↗`, `cubicar.`, `optimizar.`, `exportar pdf.`. **Máximo 1 por vista.** |
| **Naranja Obra** (`--pm-orange` / `--pm-orange-knob`) | `#b53d0c` (botones) / `#e66e38` (perilla 3D) | `#ffffff` (botón) | `6.1:1` (AA+) | **Perilla WebGL 3D por defecto**, acciones secundarias destacadas (`+1 Mate`), placas `coral` y acentos de *Maestros Creadores*. |
| **Azul Topográfico** (`--pm-cyan`) | `#1d7286` (`#176678` activo) | `#ffffff` | `5.5–6.3:1` (AA+) | Pestañas activas con LED (`.seg-btn.active`), interruptores encendidos (`.sw3d.on`) y categoría **Maestros Chasquilla**. |
| **Rojo Señalética** (`--pm-red`) | `#b82225` | `#ffffff` | `5.8:1` (AA+) | Alertas críticas, errores de norma/cálculo (ej. condensación o altura fuera de OGUC), categoría **Maestros Creadores** y *¿Cachai o no?*. |
| **Amarillo Mostaza** (`--pm-mustard`) | `#e0b434` (`#e7be38` placa) | `#191102` | `9.7:1` (AAA) | Etiquetas de datos, normativa NCh/OGUC, placas informativas y categoría **Datazos Maestros**. |
| **Acero / Neutro** (`btn-matte.steel`) | `#dadde4` | `#11141a` | `13.4:1` (AAA) | Botones secundarios, opciones de trivia, acciones de lectura (`leer artículo →`), desplegable de directorio. |
| **Grafito Oscuro** (`btn-matte.dark`) | `#242a35` | `#f6f8fb` | `13.8:1` (AAA) | Navegación auxiliar (`‹ Ant.`, `Sig. ›`), botón `☰ Menú` móvil, cerrar modales. |
| **Modo Candy** (`--pm-candy`) | `#b784d6` | `#160620` | `6.5:1` (AA+) | **Exclusivamente tema alternativo / easter-egg** activado por el usuario mediante `#sw-candy`. **Nunca por defecto.** |

### Reglas críticas de color
- **Nunca usar `#000000` puro** para textos: usar `--ink-strong` (`#11141a`) sobre ABS/aluminio y `--ink-paper` (`#14120f`) sobre papel técnico.
- **Respaldo sólido en gradientes:** Todo elemento con `background-image: linear-gradient(...)` debe declarar también un `background-color` sólido equivalente para degradación limpia y cálculo correcto del auditor WCAG.

---

## 4. Sistema Tipográfico de 4 Voces (Reglas Estrictas de Uso)

| Voz | Familia | Clases CSS | Dónde SÍ usar | Dónde NO usar |
| :--- | :--- | :--- | :--- | :--- |
| **1. Identidad Display** | `Allo` Variable (`ROND: 12` caps + `ROND: 100` lowercase) | `.title-mix`, `.t-allo-caps`, `.t-allo-round` | Logotipo (`PA'L maestro.`), encabezados principales de sección (`H1`, `H2`), botones de acción mate en minúsculas con punto (`abrir ficha ↗`, `cubicar.`). | Prohibido deformar con `transform: scaleX/scaleY` (rompe la línea base óptica). |
| **2. Contraste Editorial** | `Instrument Serif` (Italic) | `.t-serif-ital` | **Exclusivamente** como palabra bisagra dentro de `H1`/`H2` (`.title-mix`), p. ej. `CAJA DE ` *herramientas* ` pa'l mesón.` | **Prohibido** dentro de títulos de tarjetas (`H3`), listados de apps, botones, tablas o párrafos. |
| **3. Precisión Técnica** | `JetBrains Mono` (`tabular-nums`) | `.t-mono`, `.engraved-alu`, `.engraved-plum`, `.pm-chip` | Medidas (`mm`, `m²`, `W/m²K`, `kg`), normas (`NCh 853`, `DS N°15`, `OGUC`), contadores OLED/odómetro, etiquetas grabadas, chips técnicos y buscador Dymo. | No usar en párrafos largos de lectura (>2 líneas). |
| **4. Apunte de Taller** | `Caveat` (700) | `.t-hand` | Anotaciones marginales breves de apoyo (`¡gira la manito!`, `← ¡responde acá mismo!`, `“Mide dos veces, corta una.”`) con inclinación máxima `±1.5°`. | **Nunca** en datos técnicos, valores numéricos, advertencias críticas ni etiquetas de formularios. |

### Regla de voz única en tarjetas (`H3`)
Todos los títulos de tarjetas de herramientas, artículos del blog, destacados, reels y modales deben renderizarse en **una sola voz limpia en `Allo` negrita (`font-weight: 800/900`)** sin mezclar cursivas ni cambiar familias dentro del mismo título.

---

## 5. Catálogo de Controles Físicos y Cuándo Usar Cada Uno

### 5.1 Perilla Giratoria WebGL 3D (`#knob-gl` con Manito)
- **Comportamiento obligatorio (estándar v9.4):**
  - Shader WebGL1 con manito Pa'l Maestro en contrarrelieve/relieve **solidaria a la perilla** (gira en sentido horario `01` → `15` junto con la muesca), sombra neutra (`uBaseCol * 0.15`), marcas radiales adaptables (`uBaseCol * 0.18`) y `premultipliedAlpha: false` (cero halo blanco).
  - **Respuesta mecánica 1:1:** `snapSpeed = drag ? 1.0 : 0.58` con encaje exacto `< 0.001`.
  - **Arrastre relativo sin salto inicial:** En el anillo exterior (`distFromCenter > 36px`) calcula `deltaDeg` relativo desde `startPointerDeg` (normalizado a `[-180°, +180°]`); en el centro (`<= 36px`) usa paso fino vertical; un clic corto avanza `+1`.
  - **Accesibilidad teclado obligatoria:** `role="slider"`, `tabindex="0"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext`, soporte de `ArrowRight/Up`, `ArrowLeft/Down`, `Home`, `End`, `Enter/Space`.
- **CUÁNDO USAR:** Para el **parámetro principal continuo o multi-paso** de cada app. **Máximo 1 perilla WebGL 3D por pantalla.**
- **CUÁNDO NO USAR:** Nunca para campos de texto libre, fechas ni múltiples inputs pequeños en un mismo formulario.

### 5.2 Stepper OLED (`.oled-step` + `.st-btn`)
- **CUÁNDO USAR:** Siempre acoplado debajo o al costado de la Perilla 3D (mostrando el índice/valor exacto en `#d8ff96`), o para ajustes milimétricos/unitarios exactos (`+1` / `-1`).
- **CUÁNDO NO USAR:** Para rangos enormes sin atajo de escritura directa (p. ej. ingresar un presupuesto de `$1.450.000`).

### 5.3 Interruptor Mecánico Basculante (`.sw3d`)
- **CUÁNDO USAR:** Estados binarios de efecto inmediato (`SFX ON/OFF`, `Modo Candy`, `Incluir Tapacantos`, `Mostrar Condensación Glaser`, `Incluir IVA`).
- **CUÁNDO NO USAR:** Cuando existen 3 o más opciones mutuamente excluyentes (usar `.seg-4`) o cuando requiere un botón "Guardar" separado para surtir efecto.

### 5.4 Selector Segmentado con LED (`.seg-4` + `.seg-btn`)
- **CUÁNDO USAR:** Filtros o modos mutuamente excluyentes de **2 a 4 opciones** (`.cols-2`, `.cols-3` o 4 columnas por defecto). La opción activa enciende su punto LED verde `#86efac` vía `::before`.
- **CUÁNDO NO USAR:** Para más de 4 categorías (en ese caso usar un desplegable o `.dir-panel` en columnas).

### 5.5 Botones en Pozo Mate (`.matte-well` + `.btn-matte`)
- **CUÁNDO USAR:** Toda acción clicable de la interfaz. Usar `.matte-well.dark` + `.btn-matte.lime` (`.giant` en consola) exclusivamente para la **acción primaria única** de la vista.
- **CUÁNDO NO USAR:** **Regla de no-duplicación:** prohibido colocar dos botones que ejecuten la misma acción dentro del mismo bloque visual o en columnas adyacentes (como ocurría antes con `ver ficha.` + `Ver en grande ↗`).

### 5.6 Odómetro Mecánico 3D (`.odometer-box` + `.odo-digit`)
- **CUÁNDO USAR:** Contadores acumulativos sociales (*Mates servidos en el mesón*) o **totales finales clave** en herramientas (ej. total `m²`, total sacos de cemento, total presupuesto CLP en Tarifario). El último tambor `.is-tenths` destaca unidades/decimales y `.odometer-box::after` agrega el reflejo acrílico suavizado (`0.09`).
- **CUÁNDO NO USAR:** Para datos tabulares con muchas filas ni texto alfanumérico.

### 5.7 Buscador / Rotuladora Dymo (`.pm-dymo-bar`)
- **CUÁNDO USAR:** Buscadores rápidos de herramientas, partidas de Tarifario, fichas del Glosario o catálogo de La Ferre de Julio.
- **CUÁNDO NO USAR:** Para áreas de texto largo o comentarios.

### 5.8 Tornillos Metálicos (`.screw-steel`)
- **CUÁNDO USAR:** En las 4 esquinas (`.tl`, `.tr`, `.bl`, `.br`) del chasis exterior `.chassis-alu` y del módulo de perilla `.resin-3d` en escritorio (al hacer clic giran `45°` con sonido de destornillador `1350 Hz`).
- **CUÁNDO NO USAR:** Ocultarlos siempre en móvil (`<= 767px`) y nunca poner tornillos en tarjetas de blog, modales ni hojas de papel `.paper-sheet`.

### Mapa sugerido de Perilla 3D + Controles por aplicación interna

| Aplicación | Parámetro en Perilla WebGL 3D | Selector `.seg-4` | Switch `.sw3d` | Visor Material C (16:9) |
| :--- | :--- | :--- | :--- | :--- |
| **Portada (`palmaestro.xyz`)** | Selector de 15 apps | Todas / Creadores / Chasquilla / Datazos | `SFX`, `Modo Candy` | Visor panorámico 16:9 de capturas |
| **Dimensionador Maestro 2D** | Espesor / Sierra (`3`–`25 mm`) o Plancha activa | Melamina / Terciado / OSB / MDF | `Tapacantos`, `Rotar veta` | Plano SVG de despiece por plancha |
| **Reglamentación Térmica 3D** | Zona Térmica Chile (`A`–`I`) | Muro / Techumbre / Piso | `Glaser`, `Corte 2D/3D` | Modelo 3D del muro + curva Glaser |
| **Cubicación Maestra 7-en-1** | % de pérdida / holgura (`0`–`20%`) | Pintura / Hormigón / Tabique / Techo | `Sacos 25 kg`, `Doble mano` | Esquema SVG de enfierradura/muro + Odómetro total |
| **Tarifario Maestro 2027** | Factor zona / terminación | Obra Gruesa / Term. / Inst. / Todas | `Solo MO / Todo Costo`, `IVA` | Resumen presupuesto vivo + Odómetro CLP |
| **El Mesón Gráfico / Pa'l Cuadro** | Escala / Margen o Preset de lámina | Prensa / Win95 / Póster / Llavero | `Troquel`, `QR Spotify` | Lienzo de diseño 300 DPI en vivo |
| **Pa'l Sub** | Posición vertical / tamaño subtítulo | Estilo 1 / 2 / 3 / Overlay | `Palabra a palabra`, `Fondo` | Reproductor de video con overlay |
| **¿Cachai o no?** | Ruleta física de categorías | 6 categorías vía ruleta/modal | `SFX`, `Modo Examen` | Ruleta animada + bandeja `.paper-sheet` de pregunta |

---

## 6. Arquitectura de Layout para Herramientas Internas (Plantilla Maestra)

Todas las aplicaciones de `palmaestro.xyz` heredan el mismo esqueleto de **Cabecera Compacta + 2 Columnas (`318px` izquierda / `1fr` derecha)** sin repetir acciones:

```html
<div class="workbench">
  <canvas id="cutmat-canvas" class="pm-cutmat-canvas"></canvas>

  <div class="pm-app-shell">
    <div class="chassis-alu pm-chassis-inner">
      <span class="screw-steel tl"></span><span class="screw-steel tr"></span>
      <span class="screw-steel bl"></span><span class="screw-steel br"></span>

      <!-- 1. CABECERA COMPACTA -->
      <header class="panel-satin pm-tool-header">
        <div>
          <h1 class="title-mix" style="font-size: 24px;">
            <span class="t-allo-caps">DIMENSIONADOR</span>
            <span class="t-serif-ital marker-under">maestro</span>
            <span class="t-allo-round">2d.</span>
          </h1>
          <div class="engraved-alu">MELAMINA 183×250 · TERCIADO / OSB 122×244 · CHILE</div>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <div class="well-powder" style="display:flex; align-items:center; gap:8px; padding:6px 10px;">
            <span class="engraved-alu">SFX</span>
            <button id="sw-sfx" class="sw3d on" aria-label="Sonido mecánico"><span class="sw3d-ball"></span></button>
          </div>
          <div class="matte-well" style="width:auto;">
            <a href="https://www.palmaestro.xyz/" class="btn-matte steel" style="font-size:12px;">← Mesón</a>
          </div>
        </div>
      </header>

      <!-- 2. CUERPO PRINCIPAL EN 2 COLUMNAS (318px Mando | 1fr Visor) -->
      <main class="pm-tool-layout">
        <!-- IZQUIERDA (318px): CONSOLA DE CONTROL FÍSICO -->
        <aside class="resin-3d concrete pm-tool-controls">
          <span class="screw-steel tl"></span><span class="screw-steel tr"></span>
          <span class="screw-steel bl"></span><span class="screw-steel br"></span>

          <div class="knob-col-wrap">
            <div id="gl-knob-wrap" class="gl-knob-wrap" role="slider" tabindex="0" aria-label="Control principal" aria-valuemin="1" aria-valuemax="10" aria-valuenow="5">
              <canvas id="knob-gl" class="pm-knob-canvas" width="432" height="432"></canvas>
            </div>
          </div>

          <div class="retazo-plate" style="padding:8px 12px; text-align:center;">
            <div class="t-mono" style="font-size:9px; color:#475569; font-weight:700;">PARÁMETRO ACTIVO</div>
            <div class="t-allo-round" style="font-size:15px;">melamina 18 mm.</div>
          </div>

          <div class="oled-step">
            <button class="st-btn" aria-label="Disminuir">‹</button>
            <div style="text-align:center;">
              <div class="t-mono" style="font-size:18px; font-weight:900; color:#d8ff96; line-height:1;">18</div>
              <div class="t-mono" style="font-size:8.5px; color:#d8ff96;">MM ESPESOR</div>
            </div>
            <button class="st-btn" aria-label="Aumentar">›</button>
          </div>

          <!-- Acción primaria única en apps de cálculo -->
          <div class="matte-well dark">
            <button class="btn-matte lime giant">optimizar cortes.</button>
          </div>

          <div class="pm-telemetry-bar">
            <span>MOD · CHASQUILLA</span>
            <span>RUEDA / ← →</span>
          </div>
        </aside>

        <!-- DERECHA (1fr): VISOR PANORÁMICO HUNDIDO 16:9 + MÉTRICAS -->
        <section class="panel-satin pm-tool-stage">
          <div class="seg-4" role="tablist" aria-label="Tipo de tablero">
            <button class="seg-btn active" role="tab" aria-selected="true">Melamina</button>
            <button class="seg-btn" role="tab" aria-selected="false">Terciado</button>
            <button class="seg-btn" role="tab" aria-selected="false">OSB</button>
            <button class="seg-btn" role="tab" aria-selected="false">MDF</button>
          </div>

          <div class="pm-visor-frame">
            <div class="pm-tool-viewport">
              <!-- Lienzo SVG / Canvas 3D / Vista previa limpia sin elementos tapando -->
            </div>
            <div class="pm-stage-footer">
              <div>
                <div style="font-weight:900; font-size:18px;">Plancha #01 · Aprovechamiento 86,4%</div>
                <div class="pm-chips-row" style="margin-top:8px;">
                  <span class="pm-chip">183 × 250 cm</span>
                  <span class="pm-chip">Merma 13,6%</span>
                  <span class="pm-chip">Tapacanto 14,2 m</span>
                </div>
              </div>
              <div style="display:flex; gap:8px;">
                <div class="matte-well"><button class="btn-matte steel" style="font-size:12px;">Descargar SVG</button></div>
                <div class="matte-well"><button class="btn-matte cyan" style="font-size:12px;">Exportar PDF</button></div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</div>
```

> **Diferencia clave entre Portada y Herramienta Interna:**
> - En la **Portada (`palmaestro.xyz`)**, la izquierda es mando puro de navegación (sin CTA) y el botón único `abrir ficha ↗` vive en el visor derecho.
> - En una **Herramienta Interna de cálculo**, la izquierda tiene el botón único de ejecución (`optimizar.`, `cubicar.`, `calcular.`) y el pie del visor derecho aloja las métricas clave + exportación (`SVG`/`PDF`/`Excel`), manteniendo siempre la regla de **cero botones duplicados**.

---

## 7. Reglas de Legibilidad, Densidad y Adaptación Móvil Nativa

### 7.1 Prohibición de truncamiento destructivo
- **Nunca usar `truncate` (`white-space: nowrap; text-overflow: ellipsis`) en especificaciones técnicas, normas o fórmulas** (evita cortar datos como `DS N° 15 (9 zonas A–I)` o `Melamina 183×250`).
- **Patrón obligatorio:**
  - Mostrar **máximo 3 pastillas cortas (`.pm-chip`)** en `JetBrains Mono` (`app.tech.split('·').slice(0, 3)`).
  - Acompañar con una descripción de hasta **2 líneas completas (`.pm-line-clamp-2`)** tanto en escritorio como en celular.

### 7.2 Adaptación móvil nativa (`<= 767px`)
El celular **no es un escritorio encogido**: reorganiza físicamente el instrumento para uso con una mano en terreno o taller:
1. **Aprovechamiento 100% del ancho útil:** Se ocultan los bordes de goma/aluminio (`.chassis-alu` sin `border-left/right`) y todos los tornillos decorativos (`.screw-steel`), eliminando cajas anidadas redundantes.
2. **Cabecera de 1 sola fila:** Logo Verde Mat + `PA'L maestro.` + botón `☰ Menú` (cajón colapsable con buscador Dymo y filtros rápidos).
3. **Hero reordenado (`flex-direction: column-reverse`):**
   - **Primero:** El carrusel táctil nativo `scroll-snap` (tarjetas al `76%` de ancho para dejar asomo lateral *peek* que invita a deslizar) o el visor de resultados de la app, con su único botón principal debajo.
   - **Debajo:** La consola física compactada en formato horizontal de 2 columnas tipo **Pocket Operator** (`grid-template-columns: 108px minmax(0, 1fr)`): perilla WebGL de `106×106px` a la izquierda + placa de nombre y stepper OLED a la derecha, con `overflow: hidden` y `min-width: 0` para garantizar **0 desbordes horizontales**.
4. **Dock móvil inferior (`.pm-mobile-dock`):** 4 accesos directos de alta frecuencia en grilla de 4 columnas.
5. **Ergonomía y contraste:**
   - Todo objetivo táctil interactivo mide mínimo **`44×44 px`**.
   - Contraste mínimo **WCAG AA** (`>= 4.5:1` texto normal, `>= 3.0:1` títulos `>= 24px` o `>= 18.66px bold`), verificable automáticamente con `window.runVisualAudit()` antes de publicar.

---

## 8. Audio Procedural (Web Audio API) y Rendimiento en Blogger

### 8.1 Lenguaje acústico estándar (`playSfx`)
El feedback mecánico se sintetiza en tiempo real sin descargar archivos `.mp3`/`.wav` usando un oscilador `triangle` con caída exponencial a `115 Hz` y ganancia inicial `0.11` (siempre respetando el interruptor `#sw-sfx`):

```js
let ac = null, sfxOn = true;
function playSfx(freq = 560, dur = 0.026) {
  if (!sfxOn) return;
  if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state === 'suspended') ac.resume();
  const now = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
  o.type = 'triangle';
  o.frequency.setValueAtTime(freq, now);
  o.frequency.exponentialRampToValueAtTime(115, now + dur);
  g.gain.setValueAtTime(0.11, now);
  g.gain.exponentialRampToValueAtTime(0.001, now + dur);
  o.connect(g); g.connect(ac.destination);
  o.start(now); o.stop(now + dur);
}
```

| Interacción física | Frecuencia (`freq`) | Duración (`dur`) | Notas |
| :--- | :--- | :--- | :--- |
| **Tick de perilla / paso de muesca** | `920 Hz` | `0.016 s` | También al cruzar tarjeta en swipe móvil (`900 Hz`, `0.014 s`) |
| **Switch / pestaña `.seg-4` / filtro** | `680–780 Hz` | `0.022 s` | `420 Hz` al desactivar `Modo Candy`, `780 Hz` al activarlo |
| **Botón de acción principal / abrir modal** | `520 Hz` | `0.040 s` | Cerrar modal: `400 Hz`, `0.025 s` |
| **Acierto en trivia / cálculo listo** | `880 Hz` | `0.040 s` | Retroalimentación positiva clara |
| **Error / alerta normativa** | `310 Hz` | `0.060 s` | Tono grave corto |
| **Tornillo girando (`.screw-steel`)** | `1350 Hz` | `0.015 s` | Micro-clic metálico agudo |
| **Odómetro mecánico (`+1 Mate`)** | `940 Hz` + `620 Hz` (`+35 ms`) | `0.022 s` + `0.018 s` | Doble clic de trinquete/engranaje |

### 8.2 Checklist obligatorio de rendimiento para producción en Blogger (`palmaestro.xyz`)
1. **WebGL bajo demanda (`0% GPU` en reposo):**
   - `drawGL()` solo ejecuta el raymarching cuando `!document.hidden && (angleDiff > 0.0005 || lightDiff > 0.001 || glState.needsRender)`.
   - `tickLight()` y el loop SVG de la mano en cabecera se detienen cuando `document.hidden === true`.
2. **Cero Tailwind Play CDN en producción:**
   - Eliminar `<script src=".../tailwindcss.min.js"></script>` y servir únicamente `palmaestro-ui.css` (más cualquier CSS específico compilado/minificado en `shewinho.github.io/palmaestro-web/theme/`).
3. **Barra de auditoría solo bajo parámetro de depuración:**
   - Ocultar por defecto la barra de controles de preview/`#audit-banner` y mostrarla únicamente cuando `location.search.includes('debug=1')`.
4. **Carga progresiva de imágenes (LCP):**
   - Usar `.webp` con `width` y `height` explícitos para evitar CLS (`0` saltos de layout).
   - `loading="eager"` únicamente en la captura activa y sus 2 vecinas inmediatas (`Math.abs(i - activeIdx) <= 1`); `loading="lazy" decoding="async"` en el resto.
5. **Tipografía Allo verificada:**
   - Usar siempre `https://cdn.jsdelivr.net/npm/allo-font@1.2.5/fonts/webfonts/AlloVariable.woff2` (HTTP 200 confirmado; la antigua ruta de GitHub devolvía 404).
6. **Preservación de integraciones Blogger:**
   - Mantener intactos Google AdSense (`ca-pub-9992214889101486`), widget Spotify + video, `¿Cachai o no?`, `PopularPosts1`, `Label1` y vistas de ancho completo `/p/...` para las aplicaciones embebidas.
