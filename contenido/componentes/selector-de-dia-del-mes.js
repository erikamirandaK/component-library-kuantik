/* ============================================================================
   SELECTOR DE DÍA DEL MES — `.dp.dm` · KTDiaMes
   Fuentes: js/components/dia-mes.js · css/components/dia-mes.css
            (campo, popover y celdas: `.dp` de css/components/kit.css)
   Ficha: js/components/fichas/dia-mes.md
   Nació el 2026-11-12 (REPSE contra preprod, RPS-037); `sinEspecificar: false`
   el 2026-11-17 (Fiscal › IVA › fecha de cierre).
   ============================================================================ */
"use strict";

(function () {

  /* Rótulo del campo con el que lo enmarca cada consumidor. */
  var CIERRE = "Selecciona el día del mes que se usará como fecha de cierre del periodo.";

  function abrir(surface) {
    var f = surface.querySelector(".dm__field");
    if (f) f.click();
  }

  var INIT = function (surface) { if (window.KTDiaMes) KTDiaMes.attach(surface); };

  KUI.registrar({
    slug: "selector-de-dia-del-mes",
    nombre: "Selector de día del mes",
    categoria: "formulario",
    alias: ["dia del mes", "day picker", "recordatorio", "fecha de cierre", "cuadricula de dias",
            "dia mes", "ktdiames"],
    estado: "aprobado",

    descripcion:
      "Elige un **día suelto, sin mes**: del 1 al 28 en una cuadrícula de 7, más «Sin especificar». " +
      "Llega al 28 porque es el último día que existe en todos los meses. Reusa la piel del datepicker.",

    fuentes: [
      { tipo: "JS", ruta: "js/components/dia-mes.js" },
      { tipo: "CSS", ruta: "css/components/dia-mes.css" },
      { tipo: "CSS", ruta: "css/components/kit.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/dia-mes.md" }
    ],
    assets: {
      css: ["css/base.css", "css/components/kit.css", "css/components/dia-mes.css"],
      js: ["js/core/icons.js", "js/core/util.js", "js/components/dia-mes.js"]
    },
    modulo: "clientes",

    init: INIT,

    variantes: [
      { id: "recordatorio", nombre: "Recordatorio", clase: "kui-surface--izq",
        html:
'<!-- REPSE › Configurar proyecto. Arranca en «Sin especificar» (data-valor=""). -->\n' +
'<div class="kt-campo" style="min-height:360px">\n' +
'  <label class="kt-label">Día del recordatorio</label>\n' +
'  <div class="dp dm" data-diames data-valor="">\n' +
'    <button type="button" class="dp__field dm__field" aria-haspopup="true" aria-expanded="false">\n' +
'      <span class="dp__value">Sin especificar</span><i data-lucide="chevron-down"></i>\n' +
'    </button>\n' +
'    <div class="dp__pop dm__pop" hidden></div>\n' +
'  </div>\n' +
'</div>',
        codigo: [
          { titulo: "HTML", txt:
'<!-- o KTDiaMes.html({ valor: null }) -->\n' +
'<div class="dp dm" data-diames data-valor="">\n' +
'  <button type="button" class="dp__field dm__field" aria-haspopup="true" aria-expanded="false">\n' +
'    <span class="dp__value">Sin especificar</span><i data-lucide="chevron-down"></i>\n' +
'  </button>\n' +
'  <div class="dp__pop dm__pop" hidden></div>\n' +
'</div>' },
          { titulo: "JS", txt:
'KTDiaMes.attach(raiz);   // idempotente: engancha cada [data-diames]\n' +
'\n' +
'dm.addEventListener("diames:change", function (e) {\n' +
'  guardarRecordatorio(e.detail.dia);   // 1–28, o null = «Sin especificar»\n' +
'});\n' +
'\n' +
'KTDiaMes.valor(dm);      // → 1–28 | null' }
        ] },

      { id: "abierto", nombre: "Abierto", clase: "kui-surface--izq",
        html:
'<div class="kt-campo" style="min-height:360px">\n' +
'  <label class="kt-label">Día del recordatorio</label>\n' +
'  <div class="dp dm" data-diames data-valor="15">\n' +
'    <button type="button" class="dp__field dm__field" aria-haspopup="true" aria-expanded="false">\n' +
'      <span class="dp__value">Día 15 de cada mes.</span><i data-lucide="chevron-down"></i>\n' +
'    </button>\n' +
'    <div class="dp__pop dm__pop" hidden></div>\n' +
'  </div>\n' +
'</div>',
        init: function (surface) { INIT(surface); abrir(surface); },
        codigo: [
          { titulo: "HTML", txt:
'<!-- KTDiaMes.html({ valor: 15 }) -->\n' +
'<div class="dp dm" data-diames data-valor="15">\n' +
'  <button type="button" class="dp__field dm__field" aria-haspopup="true" aria-expanded="false">\n' +
'    <span class="dp__value">Día 15 de cada mes.</span><i data-lucide="chevron-down"></i>\n' +
'  </button>\n' +
'  <div class="dp__pop dm__pop" hidden></div>\n' +
'</div>' },
          { titulo: "Popover que pinta al abrir", txt:
'<div class="dp__pop dm__pop">\n' +
'  <p class="dm__titulo">Seleccione el día en que se enviarán los recordatorios para subir documentos</p>\n' +
'  <div class="dm__rejilla">\n' +
'    <button type="button" class="dp-cell dm__dia" data-dm="1" aria-pressed="false">1</button>\n' +
'    …\n' +
'    <button type="button" class="dp-cell dm__dia is-selected" data-dm="15" aria-pressed="true">15</button>\n' +
'    …\n' +
'  </div>\n' +
'  <button type="button" class="dp-cell dm__sin" data-dm="" aria-pressed="false">Sin especificar</button>\n' +
'</div>' }
        ] },

      { id: "obligatorio", nombre: "Día obligatorio", clase: "kui-surface--izq",
        html:
'<!-- Fiscal › IVA › «Definir fecha de cierre»: sin «Sin especificar» (data-sin="no")\n' +
'     y con su propio título (data-titulo). -->\n' +
'<div class="kt-campo" style="min-height:330px">\n' +
'  <label class="kt-label">Fecha de cierre</label>\n' +
'  <div class="dp dm" data-diames data-valor="5"\n' +
'       data-titulo="' + CIERRE + '" data-sin="no">\n' +
'    <button type="button" class="dp__field dm__field" aria-haspopup="true" aria-expanded="false">\n' +
'      <span class="dp__value">Día 5 de cada mes.</span><i data-lucide="chevron-down"></i>\n' +
'    </button>\n' +
'    <div class="dp__pop dm__pop" hidden></div>\n' +
'  </div>\n' +
'</div>',
        init: function (surface) { INIT(surface); abrir(surface); },
        codigo: [
          { titulo: "JS", txt:
'cuerpo.innerHTML = KTDiaMes.html({\n' +
'  valor: fechaCierre,                 // 1–28\n' +
'  titulo: "' + CIERRE + '",\n' +
'  sinEspecificar: false               // el día es obligatorio\n' +
'});\n' +
'KTDiaMes.attach(cuerpo);\n' +
'\n' +
'// Dentro de un KTModal, el cuerpo debe dejar salir el popover\n' +
'// (overflow: visible), como .kmodal--repse.' }
        ] }
    ],

    /* Markup ESTÁTICO, el mismo que `pintar()` deja en el popover abierto. Con
       JS, el «clic fuera» del documento lo cerraría con el primer clic en la
       página y las anotaciones quedarían en el aire. */
    anatomia: {
      clase: "kui-surface--izq",
      html: (function () {
        var celdas = "";
        for (var d = 1; d <= 28; d++) {
          celdas += '<button type="button" class="dp-cell dm__dia' + (d === 15 ? " is-selected" : "") +
            '" data-dm="' + d + '" aria-pressed="' + (d === 15) + '">' + d + "</button>";
        }
        return '<div style="min-height:360px;width:360px">' +
          '<div class="dp dm" data-valor="15">' +
          '<button type="button" class="dp__field dm__field" aria-haspopup="true" aria-expanded="true">' +
          '<span class="dp__value">Día 15 de cada mes.</span><i data-lucide="chevron-down"></i></button>' +
          '<div class="dp__pop dm__pop">' +
          '<p class="dm__titulo">Seleccione el día en que se enviarán los recordatorios para subir documentos</p>' +
          '<div class="dm__rejilla">' + celdas + "</div>" +
          '<button type="button" class="dp-cell dm__sin" data-dm="" aria-pressed="false">Sin especificar</button>' +
          "</div></div></div>";
      })(),
      init: function () {},
      partes: [
        { sel: ".dm__field", tipo: "zona", lado: "izq", etiqueta: ".dp__field.dm__field",
          desc: "Campo del datepicker en peso regular y --color-texto" },
        { sel: ".dm__field .dp__value", tipo: "punto", lado: "der", ancla: "inicio", etiqueta: ".dp__value",
          desc: "«Sin especificar» o «Día N de cada mes.»" },
        { sel: ".dm__titulo", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".dm__titulo",
          desc: "14/20; se cambia con `titulo` (data-titulo)" },
        { sel: ".dm__rejilla", tipo: "zona", lado: "izq", etiqueta: ".dm__rejilla",
          desc: "28 .dp-cell en 7 columnas, gap --space-2" },
        { sel: ".dm__dia.is-selected", tipo: "punto", lado: "izq", etiqueta: ".dm__dia.is-selected",
          desc: "Día elegido: relleno --color-primary-100 del datepicker" },
        { sel: ".dm__sin", tipo: "punto", lado: "der", ancla: "fin", etiqueta: ".dm__sin",
          desc: "A todo el ancho; no se pinta con sinEspecificar: false" },
        { sel: ".dm__pop", tipo: "punto", lado: "der", etiqueta: ".dp__pop.dm__pop",
          desc: "360px (--space-10 × 9); anula el min-width del popover del datepicker" }
      ]
    },

    props: [
      { nombre: "KTDiaMes.html(opts)", tipo: "opción JS", def: "—",
        desc: "Devuelve el markup. <code>{ valor: 1–28 | null, titulo?, sinEspecificar? }</code>." },
      { nombre: "KTDiaMes.attach(raiz)", tipo: "opción JS", def: "—",
        desc: "Engancha cada <code>[data-diames]</code> del subárbol. Idempotente (<code>data-dm-ready</code>)." },
      { nombre: "KTDiaMes.valor(el)", tipo: "opción JS", def: "—",
        desc: "Devuelve el día elegido, <code>1–28</code>, o <code>null</code> si es «Sin especificar»." },
      { nombre: "diames:change", tipo: "evento", def: "—",
        desc: "<code>CustomEvent</code> en el propio nodo, con <code>{ dia: 1–28 | null }</code>. Burbujea." },
      { nombre: "valor", tipo: "opción JS", def: "null",
        desc: "Día inicial. Fuera de 1–28 cuenta como «Sin especificar», el arranque de preprod." },
      { nombre: "titulo", tipo: "opción JS", def: "texto de REPSE",
        desc: "Texto sobre la rejilla. Por omisión, «Seleccione el día en que se enviarán los recordatorios para subir documentos»." },
      { nombre: "sinEspecificar", tipo: "opción JS", def: "true",
        desc: "<code>false</code> quita la opción «Sin especificar» de la rejilla: el día es obligatorio (se guarda como <code>data-sin=\"no\"</code>)." },
      { nombre: "data-diames", tipo: "data", def: "—",
        desc: "Gancho propio, <b>no</b> <code>data-dp</code>: así <code>KTDp.attach</code> no lo toma." },
      { nombre: "data-valor", tipo: "data", def: '""',
        desc: "El día elegido. Vacío = «Sin especificar». Lo reescribe el componente al elegir." },
      { nombre: "data-titulo · data-sin", tipo: "data", def: "—",
        desc: "Los emite <code>html()</code> a partir de <code>titulo</code> y <code>sinEspecificar: false</code>." },
      { nombre: "dm__dia.is-selected", tipo: "clase", def: "—",
        desc: "Celda elegida, con <code>aria-pressed=\"true\"</code>. «Sin especificar» queda seleccionada cuando no hay día." },
      { nombre: "aria-expanded", tipo: "aria", def: '"false"',
        desc: "En el campo. Clic fuera cierra sin cambiar el valor." }
    ]
  });
})();
