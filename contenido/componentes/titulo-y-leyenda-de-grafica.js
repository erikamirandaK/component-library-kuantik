/* ============================================================================
   TÍTULO Y LEYENDA DE GRÁFICA — `.ws-chart-tit` · `.ws-chart-leyenda`
   Fuente: css/components/grafica.css · Ficha: js/components/fichas/grafica.md
   Nació en la auditoría de patrones del 2026-12-09: las reglas subieron de
   css/views/home.css sin cambios (14 archivos de cinco módulos las escriben).
   Ronda 2 (`a5fb1cc`): las siete leyendas y los tres títulos locales del
   prototipo pasaron a esta pieza; nacen `--arriba`, el ícono de 14 px y el
   `flex-wrap`. La gráfica en sí es Chart.js por KT.util.mkChart; aquí solo su marco.
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "titulo-y-leyenda-de-grafica",
  nombre: "Título y leyenda de gráfica",
  categoria: "datos",
  alias: ["grafica", "chart", "leyenda", "legend", "dot", "ws-chart", "arriba"],
  estado: "aprobado",

  descripcion:
    "Lo que rodea a un `canvas` de `KT.util.mkChart`: título centrado y leyenda de puntos de color " +
    "que `KT.util.bindLegend` conecta con las series. La leyenda nativa de Chart.js va apagada.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/grafica.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/grafica.md" }
  ],
  assets: { css: ["css/base.css", "css/components/card.css", "css/components/grafica.css"], js: [] },
  modulo: "datahub",
  anchoPreview: true,

  variantes: [
    { id: "base", nombre: "Título y leyenda", clase: "kui-surface--ancho",
      html:
'<!-- El canvas lo dibuja KT.util.mkChart; el alto lo da el envoltorio de la vista. -->\n' +
'<h3 class="ws-chart-tit">Actividad bancaria (Ingresos vs Egresos)</h3>\n' +
'<div style="height:120px"><canvas></canvas></div>\n' +
'<div class="ws-chart-leyenda">\n' +
'  <span><span class="dot" style="background: var(--color-verde)"></span> Ingresos</span>\n' +
'  <span><span class="dot" style="background: var(--color-rojo)"></span> Egresos</span>\n' +
'</div>',
      codigo: [
        { titulo: "HTML", txt:
'<h3 class="ws-chart-tit">Actividad bancaria (Ingresos vs Egresos)</h3>\n' +
'<div class="bk-chart-wrap"><canvas id="bke-chart"></canvas></div>\n' +
'<div class="ws-chart-leyenda" id="bke-leyenda">\n' +
'  <span><span class="dot" style="background: var(--color-verde)"></span> Ingresos</span>\n' +
'  <span><span class="dot" style="background: var(--color-rojo)"></span> Egresos</span>\n' +
'</div>' },
        { titulo: "JS", txt:
'const chart = KT.util.mkChart(root.querySelector("#bke-chart"), cfg);\n' +
'KT.util.bindLegend(root.querySelector("#bke-leyenda"), chart);' }
      ] },
    { id: "info", nombre: "Título con ⓘ", clase: "kui-surface--ancho",
      html:
'<!-- Sin subtítulo: la explicación va en el ⓘ (`.hz-info`, de card.css) con tooltip. -->\n' +
'<h3 class="ws-chart-tit">Flujo del periodo <i class="hz-info" data-lucide="info" data-tip="Ingresos menos egresos de cada mes."></i></h3>\n' +
'<div style="height:120px"><canvas></canvas></div>\n' +
'<div class="ws-chart-leyenda">\n' +
'  <span><span class="dot" style="background: var(--accent)"></span> Flujo</span>\n' +
'  <span><span class="dot" style="background: var(--color-gris-suave)"></span> Promedio</span>\n' +
'</div>' },
    { id: "arriba", nombre: "Leyenda arriba", clase: "kui-surface--ancho",
      html:
'<!-- La leyenda que va ANTES de la gráfica o de la tabla que explica (Tablero, Data Hub › SAT,\n' +
'     Buzón › Metadata): sin margen arriba y --space-2 abajo. -->\n' +
'<div class="ws-chart-leyenda ws-chart-leyenda--arriba">\n' +
'  <span><span class="dot" style="background: var(--color-verde)"></span> Vigentes</span>\n' +
'  <span><span class="dot" style="background: var(--color-rojo)"></span> Canceladas</span>\n' +
'  <span><span class="dot" style="background: var(--color-gris-suave)"></span> Sin estatus</span>\n' +
'</div>\n' +
'<div style="height:120px"><canvas></canvas></div>' },
    { id: "iconos", nombre: "Leyenda de íconos", clase: "kui-surface--ancho",
      html:
'<!-- Cuando lo que se explica es un ícono (la flecha de variación, el ojo, el nodo del calendario):\n' +
'     el ícono Lucide mide 14 y su color va en línea, siempre un token. Larga, baja de línea (flex-wrap). -->\n' +
'<div style="height:120px"><canvas></canvas></div>\n' +
'<div class="ws-chart-leyenda">\n' +
'  <span><i data-lucide="arrow-up-right" style="color: var(--color-verde)"></i> Sube frente al mes anterior</span>\n' +
'  <span><i data-lucide="arrow-down-right" style="color: var(--color-rojo)"></i> Baja frente al mes anterior</span>\n' +
'  <span><i data-lucide="eye" style="color: var(--color-gris-suave)"></i> Sin comparación</span>\n' +
'</div>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<h3 class="ws-chart-tit">Actividad bancaria</h3>' +
'<div style="height:100px"><canvas></canvas></div>' +
'<div class="ws-chart-leyenda">' +
'<span><span class="dot" style="background: var(--color-verde)"></span> Ingresos</span>' +
'<span><span class="dot" style="background: var(--color-rojo)"></span> Egresos</span>' +
'</div>',
    partes: [
      { sel: ".ws-chart-tit", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".ws-chart-tit",
        desc: "--text-xs en --font-bold, centrado, margen inferior --space-2" },
      { sel: "canvas", tipo: "zona", lado: "der", etiqueta: "canvas",
        desc: "Chart.js por KT.util.mkChart; el alto lo fija la vista" },
      { sel: ".ws-chart-leyenda", tipo: "zona", lado: "izq", etiqueta: ".ws-chart-leyenda",
        desc: "Flex centrado, gap --space-4, --text-xxs en --color-texto" },
      { sel: ".ws-chart-leyenda .dot", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".dot",
        desc: "9×9px, radio 2px; el color de la serie va en línea, siempre un token" }
    ]
  },

  props: [
    { nombre: "ws-chart-tit", tipo: "clase", def: "—",
      desc: "Título centrado en <code>--text-xs</code> y <code>--font-bold</code>; sin margen superior, <code>--space-2</code> abajo." },
    { nombre: "ws-chart-leyenda", tipo: "clase", def: "—",
      desc: "Leyenda en flex centrado con <code>gap: --space-4</code>, <code>--text-xxs</code> en <code>--color-texto</code>. Cada entrada es un <code>&lt;span&gt;</code> en flex." },
    { nombre: "dot", tipo: "clase", def: "—",
      desc: "Punto de 9×9px con radio 2px dentro de cada entrada; su <code>background</code> es el color de la serie, un token del catálogo de gráficas." },
    { nombre: "ws-chart-leyenda--arriba", tipo: "clase", def: "—",
      desc: "La leyenda que va antes de la gráfica o de la tabla que explica: sin margen superior y <code>--space-2</code> abajo (ronda 2, 2026-12-09)." },
    { nombre: "ws-chart-leyenda .lucide", tipo: "clase", def: "14px",
      desc: "Un ícono Lucide dentro de una entrada mide 14 × 14 y no se encoge; su color va en línea con un token, igual que el fondo del punto." },
    { nombre: "KT.util.bindLegend(leyenda, chart)", tipo: "opción JS", def: "—",
      desc: "Conecta cada <code>&lt;span&gt;</code> con la serie del mismo índice: el clic la enciende y la apaga (<code>LINEAMIENTOS.md</code> § 7)." }
  ]
});
