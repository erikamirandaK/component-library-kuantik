/* ============================================================================
   SELECT — `.kt-select`
   Fuente: css/components/kit.css · Ficha: js/components/fichas/kit-filtros.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "select",
  nombre: "Select",
  categoria: "formulario",
  alias: ["select", "lista desplegable", "dropdown", "combo", "selector"],
  estado: "aprobado",

  descripcion:
    "Lista desplegable del kit de filtros. Comparte piel con `.kt-input` y lleva chevron propio, " +
    "pero sigue siendo el `<select>` nativo: la lista abierta la pinta el sistema operativo, no la plataforma.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/kit.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/kit-filtros.md" }
  ],
  assets: { css: ["css/base.css", "css/components/kit.css"], js: [] },
  modulo: "datahub",

  variantes: [
    { id: "base", nombre: "Base", clase: "kui-surface--izq",
      html:
'<div class="kt-campo">\n' +
'  <label class="kt-label" for="s-tipo">Tipo de comprobante</label>\n' +
'  <select id="s-tipo" class="kt-select">\n' +
'    <option>Todos</option>\n' +
'    <option>Ingreso</option>\n' +
'    <option>Egreso</option>\n' +
'    <option>Pago</option>\n' +
'  </select>\n' +
'</div>' },
    { id: "obligatorio", nombre: "Obligatorio", clase: "kui-surface--izq",
      html:
'<div class="kt-campo">\n' +
'  <label class="kt-label" for="s-obl"><b>*</b>Moneda</label>\n' +
'  <select id="s-obl" class="kt-select">\n' +
'    <option>MXN</option>\n' +
'    <option>USD</option>\n' +
'  </select>\n' +
'</div>' },
    { id: "disabled", nombre: "Deshabilitado", clase: "kui-surface--izq",
      html:
'<div class="kt-campo">\n' +
'  <label class="kt-label" for="s-dis">Ejercicio</label>\n' +
'  <select id="s-dis" class="kt-select" disabled>\n' +
'    <option>2026</option>\n' +
'  </select>\n' +
'</div>' }
  ],

  anatomia: {
    clase: "kui-surface--izq",
    html:
'<div class="kt-campo">' +
'<label class="kt-label" for="a-sel">Tipo de comprobante</label>' +
'<select id="a-sel" class="kt-select"><option>Todos</option></select>' +
'</div>',
    partes: [
      { sel: ".kt-label", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kt-label",
        desc: "Etiqueta 14/400, 4px por encima del control" },
      { sel: ".kt-select", tipo: "zona", lado: "izq", etiqueta: ".kt-select",
        desc: "Alto 30px, radio --radius-md, min-width 190px" },
      { sel: ".kt-select", tipo: "punto", lado: "der", ancla: "fin", dx: -20, etiqueta: "chevron propio",
        desc: "SVG de 16px a 12px del borde; padding derecho de 36px para el rótulo" }
    ]
  },

  props: [
    { nombre: "kt-select", tipo: "clase", def: "—",
      desc: "Clase base. Misma piel que <code>.kt-input</code>, con <code>min-width: 190px</code> y texto de 14px. Desde el 2026-10-21 trae <b>chevron propio</b>: <code>appearance: none</code> oculta la flecha nativa y un SVG de 16px en <code>background-image</code> se dibuja a <code>--space-3</code> del borde, con 36px de padding derecho." },
    { nombre: "kt-label", tipo: "clase", def: "—",
      desc: "Etiqueta del campo; <code>&lt;b&gt;</code> dentro pinta el asterisco de obligatorio." },
    { nombre: "kt-campo", tipo: "clase", def: "—",
      desc: "Columna etiqueta + control, para que el select entre en la barra de filtros." },
    { nombre: "disabled", tipo: "atributo", def: "false",
      desc: "Atributo nativo. La piel la resuelve el navegador: el kit no declara estado deshabilitado propio." },
    { nombre: "multiple", tipo: "atributo", def: "false",
      desc: "Nativo y <b>sin piel en el proyecto</b>: ningún consumidor lo usa hoy." }
  ]
});
