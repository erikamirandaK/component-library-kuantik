/* ============================================================================
   BARRA DE PROGRESO — `k-progress`
   Fuente: css/components/progress.css · Ficha: js/components/fichas/progress.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "barra-de-progreso",
  nombre: "Barra de progreso",
  categoria: "datos",
  alias: ["progress", "porcentaje", "avance", "barra", "progreso"],
  estado: "aprobado",

  descripcion:
    "Porcentaje dentro de una celda de tabla. Usa la técnica invertida: el color " +
    "ocupa todo el ancho y una capa gris anclada a la derecha tapa lo que falta.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/progress.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/progress.md" }
  ],
  assets: { css: ["css/base.css", "css/components/progress.css"], js: [] },
  modulo: "clientes",

  variantes: [
    { id: "base", nombre: "Base", clase: "kui-surface--izq",
      html:
'<!-- La capa gris mide el COMPLEMENTO: 46% lleno → width:54%. -->\n' +
'<div class="k-progress" data-tip="46% conciliado" data-tip-always>\n' +
'  <div class="k-progress-track">\n' +
'    <div class="k-progress-empty" style="width:54%"></div>\n' +
'    <div class="k-progress-label">46%</div>\n' +
'  </div>\n' +
'</div>' },
    { id: "escala", nombre: "Escala", clase: "kui-surface--izq",
      html:
'<div class="k-progress"><div class="k-progress-track">\n' +
'  <div class="k-progress-empty" style="width:100%"></div><div class="k-progress-label">0%</div>\n' +
'</div></div>\n' +
'<div class="k-progress"><div class="k-progress-track">\n' +
'  <div class="k-progress-empty" style="width:75%"></div><div class="k-progress-label">25%</div>\n' +
'</div></div>\n' +
'<div class="k-progress"><div class="k-progress-track">\n' +
'  <div class="k-progress-empty" style="width:25%"></div><div class="k-progress-label">75%</div>\n' +
'</div></div>\n' +
'<div class="k-progress"><div class="k-progress-track">\n' +
'  <div class="k-progress-empty" style="width:0%"></div><div class="k-progress-label">100%</div>\n' +
'</div></div>' },
    { id: "tinte", nombre: "Tinte emitidas / recibidas", clase: "kui-surface--izq",
      html:
'<!-- `--kp-fill` evita duplicar reglas por convención de vista. -->\n' +
'<div class="k-progress" style="--kp-fill: var(--color-clientes-100)">\n' +
'  <div class="k-progress-track">\n' +
'    <div class="k-progress-empty" style="width:38%"></div>\n' +
'    <div class="k-progress-label">62%</div>\n' +
'  </div>\n' +
'</div>\n' +
'<div class="k-progress" style="--kp-fill: var(--color-proveedores-100)">\n' +
'  <div class="k-progress-track">\n' +
'    <div class="k-progress-empty" style="width:19%"></div>\n' +
'    <div class="k-progress-label">81%</div>\n' +
'  </div>\n' +
'</div>' }
  ],

  anatomia: {
    clase: "kui-surface--izq",
    html:
'<div class="k-progress"><div class="k-progress-track">' +
'<div class="k-progress-empty" style="width:54%"></div>' +
'<div class="k-progress-label">46%</div>' +
'</div></div>',
    partes: [
      { sel: ".k-progress", tipo: "zona", lado: "izq", etiqueta: ".k-progress",
        desc: "Alto 20px, máx 220px, radio --radius-md con overflow oculto" },
      { sel: ".k-progress-track", tipo: "punto", lado: "izq", ancla: "inicio", dx: 16, etiqueta: ".k-progress-track",
        desc: "Ocupa el 100% con el color de --kp-fill: es lo COMPLETADO" },
      { sel: ".k-progress-empty", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".k-progress-empty",
        desc: "Capa gris anclada a la derecha que tapa el complemento" },
      { sel: ".k-progress-label", tipo: "punto", lado: "der", ancla: "centro", dy: 12, etiqueta: ".k-progress-label",
        desc: "Centrado sobre ambas capas, con cifras tabulares" }
    ]
  },

  props: [
    { nombre: "k-progress", tipo: "clase", def: "—",
      desc: "Contenedor. Alto 20px y <code>max-width: 220px</code>, para que quepa en una celda." },
    { nombre: "k-progress-track", tipo: "clase", def: "—",
      desc: "La parte COMPLETADA. Ocupa todo el ancho; su color sale de <code>--kp-fill</code>." },
    { nombre: "k-progress-empty", tipo: "clase", def: "—",
      desc: "Lo PENDIENTE. Su <code>width</code> es el complemento del porcentaje: 46% lleno → 54%." },
    { nombre: "k-progress-label", tipo: "clase", def: "—",
      desc: "Cifra centrada sobre las dos capas, con <code>font-variant-numeric: tabular-nums</code>." },
    { nombre: "--kp-fill", tipo: "opción JS", def: "--color-verde-100",
      desc: "Color de lo completado. Lo usan las vistas para la convención emitidas (mint) / recibidas (cielo)." },
    { nombre: "data-tip", tipo: "data", def: "—",
      desc: "Con <code>data-tip-always</code>, el tooltip global explica la cifra al pasar el mouse." }
  ]
});
