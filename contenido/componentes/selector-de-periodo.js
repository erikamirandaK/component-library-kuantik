/* ============================================================================
   SELECTOR DE PERIODO — `.dp--periodo` · KTDpPeriodo
   Fuentes: js/components/datepicker-periodo.js · css/components/kit.css
   Sin ficha en el repositorio: nació en la auditoría UI del 2026-10-12.
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "selector-de-periodo",
  nombre: "Selector de periodo",
  categoria: "formulario",
  alias: ["date range", "rango", "periodo", "desde hasta", "de a"],
  estado: "nuevo",

  descripcion:
    "Rango de fechas en un solo campo, por meses o por días. Complementa a `KTDp`, " +
    "no lo reemplaza: el primer clic fija el **desde**, el segundo el **hasta**, y el popover se cierra.",

  fuentes: [
    { tipo: "JS", ruta: "js/components/datepicker-periodo.js" },
    { tipo: "CSS", ruta: "css/components/kit.css" }
  ],
  assets: { css: ["css/base.css", "css/components/kit.css"], js: ["js/core/icons.js", "js/core/util.js", "js/components/datepicker-periodo.js"] },
  modulo: "clientes",
  anchoPreview: true,

  init: function (surface) {
    if (window.KTDpPeriodo && KTDpPeriodo.attach) KTDpPeriodo.attach(surface);
  },

  variantes: [
    { id: "base", nombre: "Campo", clase: "kui-surface--izq",
      html:
'<div class="kt-campo">\n' +
'  <label class="kt-label">Periodo de búsqueda</label>\n' +
'  <div class="dp dp--periodo" data-dp-periodo></div>\n' +
'</div>',
      codigo: [
        { titulo: "HTML", txt: '<div class="dp dp--periodo" data-dp-periodo></div>' },
        { titulo: "JS", txt:
'KTDpPeriodo.attach(document);\n' +
'\n' +
'dp.addEventListener("dp:change", function (e) {\n' +
'  // { modo: "meses" | "dias", desde: Date, hasta: Date }\n' +
'  recargar(e.detail.desde, e.detail.hasta);\n' +
'});' }
      ] },
    { id: "popover", nombre: "Popover", clase: "kui-surface--izq",
      html:
'<!-- Markup del popover abierto: cajas Desde/Hasta, años en columna\n' +
'     DESCENDENTE y el interruptor Meses | Días. -->\n' +
'<div style="height:330px">\n' +
'  <div class="dp dp--periodo" style="position:relative">\n' +
'    <button type="button" class="dp__field">\n' +
'      <span class="dp__value"><b>JUL 2026</b> a <b>SEP 2026</b></span><i data-lucide="calendar"></i>\n' +
'    </button>\n' +
'    <div class="dpp__pop">\n' +
'      <div class="dpp__rango">\n' +
'        <div class="dpp__box"><span class="dpp__box-lbl">Desde</span><span class="dpp__box-val">JUL 2026</span></div>\n' +
'        <div class="dpp__box"><span class="dpp__box-lbl">Hasta</span><span class="dpp__box-val">SEP 2026</span></div>\n' +
'      </div>\n' +
'      <div class="dpp__cuerpo">\n' +
'        <div class="dpp__anios">\n' +
'          <button type="button" class="dpp__anio is-sel">2026</button>\n' +
'          <button type="button" class="dpp__anio">2025</button>\n' +
'          <button type="button" class="dpp__anio">2024</button>\n' +
'        </div>\n' +
'        <div class="dpp__panel">\n' +
'          <div class="dpp__modo">\n' +
'            <button type="button" class="is-on">Meses</button><button type="button">Días</button>\n' +
'          </div>\n' +
'          <div class="dpp__meses">\n' +
'            <button type="button" class="dpp__cel">Ene</button><button type="button" class="dpp__cel">Feb</button><button type="button" class="dpp__cel">Mar</button>\n' +
'            <button type="button" class="dpp__cel">Abr</button><button type="button" class="dpp__cel">May</button><button type="button" class="dpp__cel">Jun</button>\n' +
'            <button type="button" class="dpp__cel is-ini">Jul</button><button type="button" class="dpp__cel is-mid">Ago</button><button type="button" class="dpp__cel is-fin">Sep</button>\n' +
'            <button type="button" class="dpp__cel" disabled>Oct</button><button type="button" class="dpp__cel" disabled>Nov</button><button type="button" class="dpp__cel" disabled>Dic</button>\n' +
'          </div>\n' +
'        </div>\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>' },
    { id: "valores", nombre: "Formatos de valor", clase: "kui-surface--izq",
      html:
'<!-- Un solo mes · rango de meses · rango de días. -->\n' +
'<div class="dp dp--periodo"><button type="button" class="dp__field">\n' +
'  <span class="dp__value"><b>OCT 2026</b></span><i data-lucide="calendar"></i></button></div>\n' +
'<div class="dp dp--periodo"><button type="button" class="dp__field">\n' +
'  <span class="dp__value"><b>JUL 2026</b> a <b>SEP 2026</b></span><i data-lucide="calendar"></i></button></div>\n' +
'<div class="dp dp--periodo"><button type="button" class="dp__field">\n' +
'  <span class="dp__value"><b>05-10-2026</b> a <b>10-10-2026</b></span><i data-lucide="calendar"></i></button></div>\n' +
'<div class="dp dp--periodo"><button type="button" class="dp__field">\n' +
'  <span class="dp__value dp__value--abierto">Seleccionando fecha</span><i data-lucide="calendar"></i></button></div>' }
  ],

  anatomia: {
    clase: "kui-surface--izq",
    html:
'<div style="height:320px"><div class="dp dp--periodo" style="position:relative">' +
'<button type="button" class="dp__field"><span class="dp__value"><b>JUL 2026</b> a <b>SEP 2026</b></span>' +
'<i data-lucide="calendar"></i></button>' +
'<div class="dpp__pop">' +
'<div class="dpp__rango">' +
'<div class="dpp__box"><span class="dpp__box-lbl">Desde</span><span class="dpp__box-val">JUL 2026</span></div>' +
'<div class="dpp__box"><span class="dpp__box-lbl">Hasta</span><span class="dpp__box-val">SEP 2026</span></div>' +
'</div>' +
'<div class="dpp__cuerpo"><div class="dpp__anios"><button type="button" class="dpp__anio is-sel">2026</button>' +
'<button type="button" class="dpp__anio">2025</button></div>' +
'<div class="dpp__panel"><div class="dpp__modo"><button type="button" class="is-on">Meses</button>' +
'<button type="button">Días</button></div>' +
'<div class="dpp__meses"><button type="button" class="dpp__cel is-ini">Jul</button>' +
'<button type="button" class="dpp__cel is-mid">Ago</button>' +
'<button type="button" class="dpp__cel is-fin">Sep</button></div></div></div>' +
'</div></div></div>',
    partes: [
      { sel: ".dp--periodo .dp__field", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".dp__field",
        desc: "260px; las fechas en negrita y el « a » en peso normal" },
      { sel: ".dpp__box", tipo: "punto", lado: "izq", etiqueta: ".dpp__box",
        desc: "Caja punteada con su rótulo flotante Desde / Hasta" },
      { sel: ".dpp__anios", tipo: "zona", lado: "izq", etiqueta: ".dpp__anios",
        desc: "Columna DESCENDENTE desde el año en curso" },
      { sel: ".dpp__modo", tipo: "punto", lado: "der", etiqueta: ".dpp__modo",
        desc: "Meses | Días; cambiar reinicia al mes en curso" },
      { sel: ".dpp__cel.is-ini", tipo: "punto", lado: "der", etiqueta: ".is-ini / .is-fin",
        desc: "Puntas del tramo, con el radio hacia fuera" },
      { sel: ".dpp__cel.is-mid", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".is-mid",
        desc: "Tramo intermedio: banda continua, sin radio" }
    ]
  },

  props: [
    { nombre: "data-dp-periodo", tipo: "data", def: "—",
      desc: "Marca el contenedor. Es todo el markup que escribe la vista: el resto lo genera el componente." },
    { nombre: "dp--periodo", tipo: "clase", def: "—",
      desc: "Campo de 260px. <b>Complementa</b> a <code>.dp</code>, no lo reemplaza." },
    { nombre: "dpp__pop", tipo: "clase", def: "—",
      desc: "Popover sobre <code>--color-superficie-50</code>, radio <code>--radius-6</code>." },
    { nombre: "dpp__box", tipo: "clase", def: "—",
      desc: "Cajas Desde / Hasta con borde punteado y rótulo flotante." },
    { nombre: "dpp__anio.is-sel", tipo: "clase", def: "—",
      desc: "Año activo, relleno <code>--color-primary-100</code>." },
    { nombre: "dpp__cel.is-ini · .is-fin", tipo: "clase", def: "—",
      desc: "Puntas del tramo; con las dos en la misma celda el radio se cierra por los cuatro lados." },
    { nombre: "dpp__cel.is-mid", tipo: "clase", def: "—",
      desc: "Celdas intermedias: banda continua sin radio." },
    { nombre: "dp__value--abierto", tipo: "clase", def: "—",
      desc: "«Seleccionando fecha» mientras el popover está abierto. <b>Su color está marcado «No verificado»</b> (INVENTARIO O-20)." },
    { nombre: "dp:change", tipo: "evento", def: "—",
      desc: "<code>CustomEvent</code> en el <code>.dp</code> con <code>{ modo, desde, hasta }</code>; las fechas son objetos <code>Date</code>." },
    { nombre: "Esc", tipo: "evento", def: "—",
      desc: "<b>No cierra</b> el popover, a diferencia del resto de capas. El clic fuera sí, y conserva el último valor confirmado." }
  ]
});
