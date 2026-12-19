# Pa´l Maestro Chile — Calculadoras de Construcción y Herramientas Gratis

Sitio oficial: **[palmaestro.xyz](https://www.palmaestro.xyz/)** · Instagram: **[@pal_maestro](https://www.instagram.com/pal_maestro/)** · TikTok: **[@pal_maestro](https://www.tiktok.com/@pal_maestro)**

Ecosistema de herramientas web gratuitas hechas en Chile para **construcción, cubicación de materiales, chasquillería, arquitectura y creadores de contenido**, corriendo en **Blogger + GitHub Pages** sin registros ni publicidad invasiva.

---

## Herramientas gratuitas en vivo (`palmaestro.xyz`)

### Maestros Chasquilla (Construcción y Obra Chile)
- **[Cubicación Maestra 7-en-1](https://www.palmaestro.xyz/p/cubicacion.html)** — Dosificación de hormigón IDIEM en sacos de cemento de 25 kg, pintura, cerámicos/porcelanato, enfierradura SVG + alambre N°18, tabiquería Metalcon, techos y cubiertas (Zinc 5V, Acanalado, Teja Asfáltica, Policarbonato) y conversor de obra.
- **[Reglamentación Térmica 3D (DS N° 15 Chile)](https://www.palmaestro.xyz/p/reglamentacion-termica.html)** — Modelador 3D interactivo de muros y corte 2D, cálculo de Valor U (NCh 853), análisis higrotérmico de condensación (NCh 1973 / Res. Ex. 1802 MINVU) para las 9 zonas térmicas de Chile y exportación de Lámina PNG y Memoria PDF.
- **[Tarifario Maestro 2027 Chile](https://www.palmaestro.xyz/p/tarifario.html)** — Valores referenciales por m² (Solo Mano de Obra y Todo Costo) en 22 partidas reales de Chile, filtro por zona/terminación, armador de presupuestos y 2 Excels `.xls` con fórmulas gratis.
- **[Dimensionador Maestro 2D](https://www.palmaestro.xyz/p/dimensionador.html)** — Optimizador de cortes en planchas de melamina (183×250 cm), terciado/OSB (122×244 cm), MDF y yeso-cartón con planos SVG a escala, merma y tapacanto en los 4 lados.
- **[Excels Útiles de Obra](https://www.palmaestro.xyz/p/utilidades-pamaestro.html)** — Planillas probadas en terreno para presupuestos, cubicaciones y control de avance.

### Maestros Creadores (Gráfica, Video y Conversión Local)
- **[El Mesón Gráfico](https://www.palmaestro.xyz/p/meson-grafico.html)** — Estudio gráfico en el navegador: láminas prensa, tarjetas Windows 95/XP, stickers die-cut y quita fondos PNG.
- **[Pa´l Sub](https://www.palmaestro.xyz/p/pal-sub.html)** — Subtítulos palabra por palabra gratis sin marca de agua para Reels, TikTok y Shorts (MP4, Overlay CapCut/Premiere, SRT y ASS).
- **[Pa´l Cuadro](https://www.palmaestro.xyz/p/pal-cuadro.html)** — Pósters imprimibles en 300 DPI (A5/A4/A3), placas reproductor Spotify y llaveros doble cara con código QR.
- **[Ya Nomáh](https://www.palmaestro.xyz/p/ya-nomah.html)** — Conversor universal 100% local en tu navegador (Taller PDF, OCR de escaneos, imágenes, documentos, audio, video y ZIP sin subir archivos).
- **[Descargador de Videos](https://www.palmaestro.xyz/p/descargar-videos-gratis.html)** — Descarga videos MP4 HD y audios MP3/WAV desde TikTok, Instagram, YouTube y X sin publicidad.

### Datazos Maestros (Normativa, Ferretería y App Offline)
- **[¿Cachai o no?](https://www.palmaestro.xyz/p/cachaiono.html)** — Pregunta diaria de obra y ruleta de 120 preguntas de normativa chilena NCh/OGUC y ferretería.
- **[Glosario y Fichas de Materiales Chile](https://www.palmaestro.xyz/p/glosario.html)** — 24 fichas técnicas con formatos comerciales chilenos, normas NCh, precios 2026–2027 y cómo pedir en ferretería.
- **[La Ferre de Julio](https://www.palmaestro.xyz/p/la-ferre-de-julio.html)** — Catálogo de herramientas y accesorios recomendados con buscador por palabra clave.
- **[App Pa´l Maestro (PWA Offline)](https://shewinho.github.io/palmaestro-web/app/)** — Instalable gratis en Android, iPhone y PC para calcular sin señal en obra.

---

## Arquitectura técnica
- `theme/` — Sistema de diseño **Mesón Digital** (`palmaestro-theme.css`), interfaz dinámica + menú Wii Coverflow + refuerzo SEO (`palmaestro-ui.js`), asistente **Orama + Maestro IA** (`palmaestro-assistant.js`) y capturas WebP reales (`theme/previews/`).
- `apps/` — Aplicaciones HTML/JS/CSS 100% estáticas listas para GitHub Pages y embebidas en `palmaestro.xyz`.
- `blogger/` — Plantilla XML limpia (`plantilla-palmaestro.xml`) y páginas `/p/...` con bloques SEO y datos estructurados Schema.org (`WebApplication`, `FAQPage`, `ItemList`).
- `config/` — Catálogo de herramientas (`palmaestro-config.json`) e índice de búsqueda (`search-index.json`).
