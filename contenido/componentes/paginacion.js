/* ============================================================================
   PAGINACIÓN — `.pagination` · KTExtra.paginacion
   Fuentes: css/shell.css · js/components/kt-extra.js
   Ficha: js/components/fichas/paginacion.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "paginacion",
  nombre: "Paginación",
  categoria: "navegacion",
  alias: ["pagination", "paginas", "paginador", "pager"],
  estado: "aprobado",

  descripcion:
    "Paginador de listado. La página actual **no es un botón: es un input editable** " +
    "donde se escribe un número y Enter salta. Se oculta solo cuando hay una sola página. " +
    "Es la **única paginación de la plataforma**: tablas, gestor documental, expedientes, drawer de UUID y modales de REPSE.",

  fuentes: [
    { tipo: "CSS", ruta: "css/shell.css" },
    { tipo: "JS", ruta: "js/components/kt-extra.js" },
    { tipo: "Ficha", ruta: "js/components/fichas/paginacion.md" }
  ],
  assets: { css: ["css/base.css", "css/shell.css"], js: ["js/core/icons.js", "js/components/kt-extra.js"] },
  modulo: "datahub",
  anchoPreview: true,

  variantes: [
    { id: "media", nombre: "Página intermedia", clase: "kui-surface--ancho",
      html: '<div id="kui-pag-1"></div>',
      init: function (s) {
        var el = s.querySelector("#kui-pag-1");
        if (el && window.KTExtra) KTExtra.paginacion(el, { pagina: 6, total: 12, onCambio: function () {} });
      },
      codigo: [
        { titulo: "HTML", txt: '<div id="paginador"></div>' },
        { titulo: "JS", txt:
'KTExtra.paginacion(document.getElementById("paginador"), {\n' +
'  pagina: 6,\n' +
'  total: 12,\n' +
'  onCambio: function (n) { irAPagina(n); }\n' +
'});' }
      ] },
    { id: "primera", nombre: "Primera página", clase: "kui-surface--ancho",
      html: '<div id="kui-pag-2"></div>',
      init: function (s) {
        var el = s.querySelector("#kui-pag-2");
        if (el && window.KTExtra) KTExtra.paginacion(el, { pagina: 1, total: 9, onCambio: function () {} });
      } },
    { id: "ultima", nombre: "Última página", clase: "kui-surface--ancho",
      html: '<div id="kui-pag-3"></div>',
      init: function (s) {
        var el = s.querySelector("#kui-pag-3");
        if (el && window.KTExtra) KTExtra.paginacion(el, { pagina: 9, total: 9, onCambio: function () {} });
      } },
    { id: "una", nombre: "Una sola página", clase: "kui-surface--ancho",
      html:
'<div id="kui-pag-4"></div>\n' +
'<p style="text-align:center;color:var(--color-gris-suave);font-size:12px">Con una sola página el componente se oculta (`cont.hidden = true`).</p>',
      init: function (s) {
        var el = s.querySelector("#kui-pag-4");
        if (el && window.KTExtra) KTExtra.paginacion(el, { pagina: 1, total: 1, onCambio: function () {} });
      } },
    { id: "col", nombre: "Color del contexto", clase: "kui-surface--ancho",
      html:
'<!-- Fuera de KTTabla, quien pinta el contenedor fija --col (así lo hacen los\n' +
'     modales de REPSE y los expedientes). Sin --col cae al primario. -->\n' +
'<div class="pagination" id="kui-pag-5" style="--col: var(--color-menta)"></div>',
      init: function (s) {
        var el = s.querySelector("#kui-pag-5");
        if (el && window.KTExtra) KTExtra.paginacion(el, { pagina: 2, total: 4, onCambio: function () {} });
      },
      codigo: [
        { titulo: "HTML", txt: '<div class="pagination" id="paginador" style="--col: var(--color-menta)"></div>' },
        { titulo: "JS", txt:
'KTExtra.paginacion(document.getElementById("paginador"), {\n' +
'  pagina: 2,\n' +
'  total: 4,\n' +
'  onCambio: function (n) { irAPagina(n); }\n' +
'});' }
      ] }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html: '<div id="kui-pag-a"></div>',
    init: function (s) {
      var el = s.querySelector("#kui-pag-a");
      if (el && window.KTExtra) KTExtra.paginacion(el, { pagina: 6, total: 12, onCambio: function () {} });
    },
    partes: [
      { sel: ".pagination", tipo: "zona", lado: "izq", etiqueta: ".pagination",
        desc: "Fila centrada con 4px de separación" },
      { sel: ".page-prev", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".page-prev",
        desc: "48×32; solo existe si no estás en la primera" },
      { sel: ".page-input", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".page-input",
        desc: "48×32 editable, relleno --col; Enter salta a esa página" },
      { sel: ".page-ellipsis", tipo: "punto", lado: "der", ancla: "centro", dy: 16, etiqueta: ".page-ellipsis",
        desc: "35×32; aparece al saltarse páginas" },
      { sel: ".page-next", tipo: "punto", lado: "der", ancla: "fin", etiqueta: ".page-next",
        desc: "48×32; desaparece en la última" }
    ]
  },

  props: [
    { nombre: "pagina", tipo: "opción JS", def: "—",
      desc: "Página actual, base 1. Es la que se pinta dentro del input." },
    { nombre: "total", tipo: "opción JS", def: "—",
      desc: "Total de páginas. Con <code>&lt;= 1</code> el contenedor se oculta y se vacía." },
    { nombre: "onCambio(n)", tipo: "evento", def: "—",
      desc: "Se dispara al pulsar un control o al escribir un número y pulsar Enter. <code>n</code> ya viene acotado al rango." },
    { nombre: "pagination", tipo: "clase", def: "—",
      desc: "La añade el propio componente al contenedor que recibe." },
    { nombre: "page-input", tipo: "clase", def: "—",
      desc: "Página actual: input editable relleno con <code>--col</code>, que estampa <code>KTTabla</code>. Fuera de una tabla lo fija quien pinta el contenedor (expedientes, REPSE) o cae al primario (INVENTARIO O-14)." },
    { nombre: "page-btn", tipo: "clase", def: "—",
      desc: "Salto directo a una página concreta. 32px de alto, radio completo." },
    { nombre: "page-prev · page-next", tipo: "clase", def: "—",
      desc: "Anterior y siguiente, 48×32 con chevron. Solo se pintan cuando aplican." },
    { nombre: "data-ir", tipo: "data", def: "—",
      desc: "Página destino de cada control. El componente delega el clic leyéndolo." },
    { nombre: "aria-label", tipo: "aria", def: "—",
      desc: "«Página anterior», «Página siguiente» y «Página actual» en el input." },
    { nombre: "role · aria-label (contenedor)", tipo: "aria", def: '"navigation" · "Paginación"',
      desc: "Los pone <code>KTExtra.paginacion</code> en el contenedor desde el 2026-11-09: equivale a un <code>&lt;nav&gt;</code> sin cambiar la etiqueta del consumidor. Si ya traía <code>aria-label</code>, lo respeta." }
  ]
});
