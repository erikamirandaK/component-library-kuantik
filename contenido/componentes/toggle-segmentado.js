/* ============================================================================
   TOGGLE SEGMENTADO — `.kt-toggle`
   Fuentes: css/components/kit.css · js/core/util.js (KT.util.wireToggle)
   Ficha: js/components/fichas/kit-filtros.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "toggle-segmentado",
  nombre: "Toggle segmentado",
  categoria: "formulario",
  alias: ["segmented control", "mensual anual", "grupo de botones", "conmutador"],
  estado: "aprobado",

  descripcion:
    "Grupo de opciones excluyentes en una sola caja de 30px. Es puro CSS: sin " +
    "cablear con `KT.util.wireToggle` no filtra y tampoco se mueve.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/kit.css" },
    { tipo: "JS", ruta: "js/core/util.js" },
    { tipo: "Ficha", ruta: "js/components/fichas/kit-filtros.md" }
  ],
  assets: { css: ["css/base.css", "css/components/kit.css"], js: ["js/core/icons.js", "js/core/util.js"] },
  modulo: "fiscal",

  init: function (surface) {
    if (window.KT && KT.util && KT.util.wireToggle) KT.util.wireToggle(surface, ".kt-toggle");
  },

  variantes: [
    { id: "dos", nombre: "Dos opciones", clase: "kui-surface--izq",
      html:
'<div class="kt-campo" style="width:220px">\n' +
'  <label class="kt-label">Periodicidad</label>\n' +
'  <div class="kt-toggle">\n' +
'    <button type="button" class="kt-toggle__opt is-active" data-val="mensual">Mensual</button>\n' +
'    <button type="button" class="kt-toggle__opt" data-val="anual">Anual</button>\n' +
'  </div>\n' +
'</div>' },
    { id: "tres", nombre: "Tres opciones", clase: "kui-surface--izq",
      html:
'<div class="kt-campo" style="width:300px">\n' +
'  <label class="kt-label">Tipo de búsqueda</label>\n' +
'  <div class="kt-toggle">\n' +
'    <button type="button" class="kt-toggle__opt is-active" data-val="emitidas">Emitidas</button>\n' +
'    <button type="button" class="kt-toggle__opt" data-val="recibidas">Recibidas</button>\n' +
'    <button type="button" class="kt-toggle__opt" data-val="ambas">Ambas</button>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "HTML", txt:
'<div class="kt-toggle">\n' +
'  <button type="button" class="kt-toggle__opt is-active" data-val="emitidas">Emitidas</button>\n' +
'  <button type="button" class="kt-toggle__opt" data-val="recibidas">Recibidas</button>\n' +
'  <button type="button" class="kt-toggle__opt" data-val="ambas">Ambas</button>\n' +
'</div>' },
        { titulo: "JS", txt:
'KT.util.wireToggle(contenedor, ".kt-toggle", function (valor) {\n' +
'  // valor sale de data-val de la opción pulsada\n' +
'  filtrar(valor);\n' +
'});' }
      ] },
    { id: "deshabilitado", nombre: "Deshabilitado", clase: "kui-surface--izq",
      html:
'<!-- Mientras la consulta carga (Fiscal › IVA › Base flujo). La clase va en el\n' +
'     contenedor, no en las opciones. -->\n' +
'<div class="kt-campo" style="width:220px">\n' +
'  <label class="kt-label">Periodicidad</label>\n' +
'  <div class="kt-toggle is-disabled" aria-disabled="true">\n' +
'    <button type="button" class="kt-toggle__opt is-active" data-val="mensual">Mensual</button>\n' +
'    <button type="button" class="kt-toggle__opt" data-val="anual">Anual</button>\n' +
'  </div>\n' +
'</div>' }
  ],

  anatomia: {
    clase: "kui-surface--izq",
    html:
'<div class="kt-toggle" style="width:240px">' +
'<button type="button" class="kt-toggle__opt is-active" data-val="mensual">Mensual</button>' +
'<button type="button" class="kt-toggle__opt" data-val="anual">Anual</button>' +
'</div>',
    partes: [
      { sel: ".kt-toggle", tipo: "zona", lado: "izq", etiqueta: ".kt-toggle",
        desc: "Caja de 30px, radio --radius-md, overflow oculto" },
      { sel: ".kt-toggle__opt.is-active", tipo: "punto", lado: "izq", ancla: "centro", etiqueta: ".is-active",
        desc: "Relleno --color-primary con texto blanco" },
      { sel: ".kt-toggle__opt:last-child", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".kt-toggle__opt",
        desc: "Columnas iguales (grid 1fr), alto 28px" },
      { sel: ".kt-toggle__opt:last-child", tipo: "punto", lado: "der", ancla: "inicio", etiqueta: "divisor 2px",
        desc: "border-left; el primero no lo lleva" }
    ]
  },

  props: [
    { nombre: "kt-toggle", tipo: "clase", def: "—",
      desc: "Contenedor. <code>grid-auto-columns: 1fr</code>: todas las opciones miden lo mismo." },
    { nombre: "kt-toggle__opt", tipo: "clase", def: "—",
      desc: "Cada opción, un <code>&lt;button type=\"button\"&gt;</code> de 28px." },
    { nombre: "is-active", tipo: "clase", def: "—",
      desc: "Opción elegida. La conmuta el JS; el CSS no la deduce." },
    { nombre: "is-disabled", tipo: "clase", def: "—",
      desc: "En el <code>.kt-toggle</code>: opacidad 0.5, cursor bloqueado y opciones sin clic (<code>pointer-events: none</code>), el mismo tratamiento de <code>.kt-btn:disabled</code>. Opt-in (2026-11-17)." },
    { nombre: "aria-disabled", tipo: "aria", def: "—",
      desc: '<code>"true"</code> en el <code>.kt-toggle</code>, junto con <code>.is-disabled</code>: la clase solo pinta.' },
    { nombre: "data-val", tipo: "data", def: "—",
      desc: "Valor que <code>wireToggle</code> entrega al callback. Sin él, el toggle cambia de aspecto pero no filtra." },
    { nombre: "KT.util.wireToggle(root, sel, onChange)", tipo: "opción JS", def: "—",
      desc: "Cablea todas las opciones de <code>sel</code> dentro de <code>root</code>. <code>onChange(valor, opcion)</code>." }
  ]
});
