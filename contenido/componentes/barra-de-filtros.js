/* ============================================================================
   BARRA DE FILTROS — `.kt-filtros` / `.kt-campo`
   Fuente: css/components/kit.css · Ficha: js/components/fichas/kit-filtros.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "barra-de-filtros",
  nombre: "Barra de filtros",
  categoria: "formulario",
  alias: ["filters", "criteria bar", "busqueda", "campos", "filtros"],
  estado: "aprobado",

  descripcion:
    "La fila de criterios que abre casi toda vista de tabla. Alinea los controles por " +
    "su base, así que campos con y sin etiqueta conviven sin desalinearse.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/kit.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/kit-filtros.md" }
  ],
  assets: { css: ["css/base.css", "css/components/kit.css"], js: ["js/core/icons.js", "js/core/util.js", "js/components/input-clear.js", "js/components/datepicker.js"] },
  modulo: "proveedores",
  anchoPreview: true,

  miniatura: {
    clase: "kui-surface--ancho",
    html:
'<div class="kt-filtros" style="margin-bottom:0">' +
'<div class="kt-campo" style="width:120px"><label class="kt-label">Periodo</label>' +
'<input class="kt-input" value="OCT 2026" readonly /></div>' +
'<div class="kt-campo" style="width:110px"><label class="kt-label">RFC</label>' +
'<input class="kt-input" placeholder="RFC" /></div>' +
'<div class="kt-campo"><button type="button" class="kt-btn"><i data-lucide="search"></i> Buscar</button></div>' +
'</div>'
  },

  init: function (surface) {
    if (window.KTInput) KTInput.attach(surface);
    if (window.KTDp) KTDp.attach(surface);
    if (window.KT && KT.util && KT.util.wireToggle) KT.util.wireToggle(surface, ".kt-toggle");
  },

  variantes: [
    { id: "completa", nombre: "Completa", clase: "kui-surface--ancho",
      html:
'<div class="kt-filtros">\n' +
'  <div class="kt-campo" style="width:190px">\n' +
'    <label class="kt-label">Periodicidad</label>\n' +
'    <div class="kt-toggle">\n' +
'      <button type="button" class="kt-toggle__opt is-active" data-val="mensual">Mensual</button>\n' +
'      <button type="button" class="kt-toggle__opt" data-val="anual">Anual</button>\n' +
'    </div>\n' +
'  </div>\n' +
'  <div class="kt-campo">\n' +
'    <label class="kt-label">Periodo</label>\n' +
'    <div class="dp" data-dp data-mode="month">\n' +
'      <button type="button" class="dp__field"><span class="dp__value"></span><i data-lucide="calendar"></i></button>\n' +
'      <div class="dp__pop" hidden></div>\n' +
'    </div>\n' +
'  </div>\n' +
'  <div class="kt-campo" style="width:200px">\n' +
'    <label class="kt-label" for="f-rfc">RFC</label>\n' +
'    <input id="f-rfc" class="kt-input" placeholder="RFC de búsqueda" data-clear data-validate="rfc" />\n' +
'  </div>\n' +
'  <div class="kt-campo">\n' +
'    <label class="kt-label" for="f-tipo">Tipo</label>\n' +
'    <select id="f-tipo" class="kt-select"><option>Todos</option><option>Ingreso</option></select>\n' +
'  </div>\n' +
'  <div class="kt-campo">\n' +
'    <button type="button" class="kt-btn"><i data-lucide="search"></i> Buscar</button>\n' +
'  </div>\n' +
'</div>' },
    { id: "detalle", nombre: "Campo al extremo", clase: "kui-surface--ancho",
      html:
'<!-- `--detalle` empuja el campo al extremo derecho con margin-left:auto. -->\n' +
'<div class="kt-filtros">\n' +
'  <div class="kt-campo" style="width:200px">\n' +
'    <label class="kt-label" for="f-raz">Razón social</label>\n' +
'    <input id="f-raz" class="kt-input" placeholder="Nombre o razón social" data-clear />\n' +
'  </div>\n' +
'  <div class="kt-campo">\n' +
'    <button type="button" class="kt-btn"><i data-lucide="search"></i> Buscar</button>\n' +
'  </div>\n' +
'  <div class="kt-campo kt-campo--detalle">\n' +
'    <label class="kt-label" for="f-det">Nivel de detalle</label>\n' +
'    <select id="f-det" class="kt-select"><option>Resumen</option><option>Detallado</option></select>\n' +
'  </div>\n' +
'</div>' },
    { id: "oculto", nombre: "Campo oculto", clase: "kui-surface--ancho",
      html:
'<!-- `.kt-campo[hidden]` existe porque `display:flex` le gana al [hidden] del\n' +
'     navegador: sin esa regla, el campo oculto seguiría ocupando su hueco. -->\n' +
'<div class="kt-filtros">\n' +
'  <div class="kt-campo" style="width:200px">\n' +
'    <label class="kt-label" for="o-rfc">RFC</label>\n' +
'    <input id="o-rfc" class="kt-input" placeholder="RFC" />\n' +
'  </div>\n' +
'  <div class="kt-campo" hidden>\n' +
'    <label class="kt-label">Comprobantes</label>\n' +
'    <select class="kt-select"><option>Todos</option></select>\n' +
'  </div>\n' +
'  <div class="kt-campo">\n' +
'    <button type="button" class="kt-btn"><i data-lucide="search"></i> Buscar</button>\n' +
'  </div>\n' +
'</div>' },
    { id: "error", nombre: "Error sin mover la fila", clase: "kui-surface--ancho",
      html:
'<!-- Dentro de la barra, el error de KTInput cuelga bajo el campo en posición\n' +
'     absoluta (2026-11-04): los vecinos no se mueven al teclear un RFC inválido. -->\n' +
'<div class="kt-filtros">\n' +
'  <div class="kt-campo" style="width:200px">\n' +
'    <label class="kt-label" for="e-rfc">RFC</label>\n' +
'    <input id="e-rfc" class="kt-input" value="XAXX01" data-clear data-validate="rfc" />\n' +
'  </div>\n' +
'  <div class="kt-campo">\n' +
'    <label class="kt-label" for="e-tipo">Tipo</label>\n' +
'    <select id="e-tipo" class="kt-select"><option>Todos</option><option>Ingreso</option></select>\n' +
'  </div>\n' +
'  <div class="kt-campo">\n' +
'    <button type="button" class="kt-btn"><i data-lucide="search"></i> Buscar</button>\n' +
'  </div>\n' +
'</div>' },
    { id: "cargando", nombre: "Buscando", clase: "kui-surface--ancho",
      html:
'<div class="kt-filtros">\n' +
'  <div class="kt-campo" style="width:200px">\n' +
'    <label class="kt-label" for="c-rfc">RFC</label>\n' +
'    <input id="c-rfc" class="kt-input" value="KDJ210518TY4" />\n' +
'  </div>\n' +
'  <div class="kt-campo">\n' +
'    <button type="button" class="kt-btn" aria-busy="true"><i data-lucide="search"></i> Buscar</button>\n' +
'  </div>\n' +
'</div>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div class="kt-filtros">' +
'<div class="kt-campo" style="width:180px"><label class="kt-label">Periodicidad</label>' +
'<div class="kt-toggle"><button type="button" class="kt-toggle__opt is-active">Mensual</button>' +
'<button type="button" class="kt-toggle__opt">Anual</button></div></div>' +
'<div class="kt-campo" style="width:190px"><label class="kt-label" for="a-f-rfc">RFC</label>' +
'<input id="a-f-rfc" class="kt-input" placeholder="RFC de búsqueda" /></div>' +
'<div class="kt-campo"><button type="button" class="kt-btn"><i data-lucide="search"></i> Buscar</button></div>' +
'</div>',
    partes: [
      { sel: ".kt-filtros", tipo: "zona", lado: "izq", etiqueta: ".kt-filtros",
        desc: "flex con gap 12, envuelve y alinea por la BASE" },
      { sel: ".kt-campo", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kt-campo",
        desc: "Columna etiqueta + control, con 4px entre ambos" },
      { sel: ".kt-label", tipo: "punto", lado: "der", etiqueta: ".kt-label",
        desc: "14/400; el asterisco va en <b> rojo" },
      { sel: ".kt-btn", tipo: "punto", lado: "der", ancla: "centro", etiqueta: "acción",
        desc: "El botón va en su propio .kt-campo, sin etiqueta: por eso alinean" },
      { sel: ".kt-filtros", tipo: "punto", lado: "der", ancla: "fin", dy: 18, etiqueta: "margin-bottom 20",
        desc: "Separación con la tabla que viene debajo" }
    ]
  },

  props: [
    { nombre: "kt-filtros", tipo: "clase", def: "—",
      desc: "Fila contenedora. <code>align-items: flex-end</code>: campos con y sin etiqueta alinean por la base." },
    { nombre: "kt-campo", tipo: "clase", def: "—",
      desc: "Columna etiqueta + control. <b>Cada control va en el suyo</b>, incluido el botón." },
    { nombre: "kt-campo--detalle", tipo: "clase", def: "—",
      desc: "<code>margin-left: auto</code>: empuja ese campo al extremo derecho de la barra." },
    { nombre: "kt-campo[hidden]", tipo: "atributo", def: "—",
      desc: "Oculta el campo de verdad. La regla existe porque <code>display: flex</code> le gana al <code>[hidden]</code> del navegador." },
    { nombre: "kt-label", tipo: "clase", def: "—",
      desc: "Etiqueta del campo, 4px por encima del control." },
    { nombre: "kt-help--error", tipo: "clase", def: "—",
      desc: "Mensaje de error que pinta <code>KTInput</code>. Como hijo directo de un <code>.kt-campo</code> de la barra va en <code>position: absolute</code> bajo el control y sin salto de línea: en flujo alargaba el campo y, como la barra alinea por abajo, movía a los vecinos (2026-11-04)." },
    { nombre: "Qué admite", tipo: "opción JS", def: "—",
      desc: "Campo de texto, Select, Toggle segmentado, Selector de fecha, Selector de periodo y Botón: cada uno dentro de su <code>.kt-campo</code>." }
  ]
});
