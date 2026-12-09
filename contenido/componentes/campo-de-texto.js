/* ============================================================================
   CAMPO DE TEXTO — `.kt-input` + `KTInput`
   Fuentes: css/components/kit.css · js/components/input-clear.js
   Ficha del proyecto: js/components/fichas/kit-filtros.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "campo-de-texto",
  nombre: "Campo de texto",
  categoria: "formulario",
  alias: ["input", "text field", "entrada", "caja de texto", "campo"],
  estado: "aprobado",

  descripcion:
    "Entrada de una línea del kit de filtros. `KTInput` le añade el botón de " +
    "borrar en cuanto tiene valor y, si se le pide, validación en vivo con el " +
    "mensaje de error debajo.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/kit.css" },
    { tipo: "JS", ruta: "js/components/input-clear.js" },
    { tipo: "Ficha", ruta: "js/components/fichas/kit-filtros.md" }
  ],

  assets: {
    css: ["css/base.css", "css/components/kit.css"],
    js: ["js/core/icons.js", "js/components/input-clear.js"]
  },

  modulo: "datahub",



  /* `KTInput.attach(root)` recorre `input[data-clear]` del subárbol. Se le pasa
     la superficie del shadow root, no `document`. */
  init: function (surface) {
    if (window.KTInput) KTInput.attach(surface);
  },

  variantes: [
    {
      id: "base", nombre: "Base",
      clase: "kui-surface--izq",
      html:
'<div class="kt-campo" style="width:280px">\n' +
'  <label class="kt-label" for="d-rfc">RFC</label>\n' +
'  <input id="d-rfc" class="kt-input" placeholder="RFC de búsqueda" />\n' +
'</div>'
    },
    {
      id: "obligatorio", nombre: "Obligatorio",
      clase: "kui-surface--izq",
      html:
'<div class="kt-campo" style="width:280px">\n' +
'  <label class="kt-label" for="d-raz"><b>*</b>Razón social</label>\n' +
'  <input id="d-raz" class="kt-input" placeholder="Nombre o razón social" />\n' +
'</div>'
    },
    {
      id: "borrar", nombre: "Con botón de borrar",
      clase: "kui-surface--izq",
      html:
'<div class="kt-campo" style="width:280px">\n' +
'  <label class="kt-label" for="d-clr">Folio</label>\n' +
'  <input id="d-clr" class="kt-input" value="A-100482" data-clear />\n' +
'</div>'
    },
    {
      id: "validacion", nombre: "Validación de RFC",
      clase: "kui-surface--izq",
      html:
'<div class="kt-campo" style="width:280px">\n' +
'  <label class="kt-label" for="d-val">RFC</label>\n' +
'  <input id="d-val" class="kt-input" value="XAXX01" data-clear data-validate="rfc" />\n' +
'</div>'
    },
    {
      id: "busqueda", nombre: "Campo de búsqueda (164px)",
      clase: "kui-surface--izq",
      html:
'<!-- El buscador de RFC / UUID de la barra de filtros: 164px fijos (kit.css desde el 2026-12-09). -->\n' +
'<div class="kt-campo">\n' +
'  <label class="kt-label" for="d-busq">RFC</label>\n' +
'  <input id="d-busq" type="text" class="kt-input kt-input--busq" placeholder="RFC de búsqueda" data-clear data-validate="rfc" />\n' +
'</div>'
    },
    {
      id: "select", nombre: "Select del kit",
      clase: "kui-surface--izq",
      html:
'<div class="kt-campo" style="width:280px">\n' +
'  <label class="kt-label" for="d-sel">Tipo de comprobante</label>\n' +
'  <select id="d-sel" class="kt-select">\n' +
'    <option>Todos</option>\n' +
'    <option>Ingreso</option>\n' +
'    <option>Egreso</option>\n' +
'  </select>\n' +
'</div>'
    }
  ],

  anatomia: {
    html:
'<div class="kt-campo" style="width:300px">' +
'<label class="kt-label" for="a-rfc"><b>*</b>RFC</label>' +
'<input id="a-rfc" class="kt-input" value="XAXX01" data-clear data-validate="rfc" />' +
'</div>',
    init: function (surface) { if (window.KTInput) KTInput.attach(surface); },
    partes: [
      { sel: ".kt-label", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kt-label",
        desc: "Etiqueta 14/400; el asterisco va en <b> rojo" },
      { sel: ".kt-input-wrap", tipo: "zona", lado: "izq", etiqueta: ".kt-input-wrap",
        desc: "Envoltorio que inyecta KTInput para colgar el botón de borrar" },
      { sel: ".kt-input", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".kt-input.is-error",
        desc: "Campo: alto 30px, texto 16px, fondo de error" },
      { sel: ".kt-input__clear", tipo: "punto", lado: "der", etiqueta: ".kt-input__clear",
        desc: "Botón de borrar, 18px, a 8px del borde" },
      { sel: ".kt-help--error", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kt-help--error",
        desc: "Mensaje de validación, ligado con aria-describedby" }
    ]
  },

  props: [
    { nombre: "kt-input", tipo: "clase", def: "—",
      desc: "Clase base del campo. Alto <code>--input-h</code> (30px), radio <code>--radius-md</code>." },
    { nombre: "kt-label", tipo: "clase", def: "—",
      desc: "Etiqueta del campo. Un <code>&lt;b&gt;</code> dentro pinta el asterisco de obligatorio en rojo." },
    { nombre: "kt-campo", tipo: "clase", def: "—",
      desc: "Columna etiqueta + control. Respeta <code>[hidden]</code>, que en un <code>display:flex</code> no funcionaría solo." },
    { nombre: "kt-select", tipo: "clase", def: "—",
      desc: "Select con la misma piel; <code>min-width: 190px</code>." },
    { nombre: "kt-input--busq", tipo: "clase", def: "—",
      desc: "Campo de búsqueda de la barra de filtros (RFC, UUID, razón social): <code>width: 164px</code>. Lo escriben 32 archivos; subió de <code>home.css</code> a <code>kit.css</code> el 2026-12-09." },
    { nombre: "kt-help--error", tipo: "clase", def: "—",
      desc: "Mensaje bajo el campo («Ingrese un RFC válido»), 14/20 en <code>--color-rojo</code>. Lo crea <code>KTInput</code> y lo oculta con <code>[hidden]</code>, que lleva regla propia. En la Barra de filtros va en posición absoluta para no mover la fila (2026-11-04)." },
    { nombre: "is-error", tipo: "clase", def: "—",
      desc: "Estado de error: fondo <code>--color-rojo-a10</code> y, al enfocar, borde y anillo rojos." },
    { nombre: "data-clear", tipo: "data", def: "—",
      desc: "Marca el input para que <code>KTInput.attach()</code> le cuelgue el botón de borrar." },
    { nombre: "data-validate", tipo: "data", def: "—",
      desc: 'Validador en vivo. Hoy el catálogo tiene uno: <code>"rfc"</code>.' },
    { nombre: "placeholder", tipo: "atributo", def: "—",
      desc: "Se pinta a 14px peso 300 en <code>--color-gris-suave</code>, no al tamaño del texto escrito." },
    { nombre: "aria-invalid", tipo: "aria", def: '"false"',
      desc: "Lo conmuta <code>KTInput</code> en cada tecla cuando hay validador." },
    { nombre: "aria-describedby", tipo: "aria", def: "—",
      desc: "Lo apunta <code>KTInput</code> al <code>.kt-help--error</code> mientras el valor es inválido." },
    { nombre: "KTInput.attach(root)", tipo: "opción JS", def: "document",
      desc: "Recorre <code>input[data-clear]</code> del subárbol y los monta. Es idempotente (<code>data-ki-ready</code>)." }
  ]
});
