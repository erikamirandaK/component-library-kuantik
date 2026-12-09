/* ============================================================================
   SELECTOR DE FECHA — `.dp` · KTDp
   Fuentes: js/components/datepicker.js · css/components/kit.css
   Ficha: js/components/fichas/datepicker.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "selector-de-fecha",
  nombre: "Selector de fecha",
  categoria: "formulario",
  alias: ["datepicker", "calendario", "fecha", "periodo", "mes"],
  estado: "aprobado",

  descripcion:
    "Selector de periodo o de día, en cuatro modos. **Siembra solo el mes en curso**: " +
    "ninguna vista escribe una fecha a mano (lo usan 58 archivos, recuento del 2026-11-06).",

  fuentes: [
    { tipo: "JS", ruta: "js/components/datepicker.js" },
    { tipo: "CSS", ruta: "css/components/kit.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/datepicker.md" }
  ],
  assets: { css: ["css/base.css", "css/components/kit.css"], js: ["js/core/icons.js", "js/core/util.js", "js/components/datepicker.js"] },
  modulo: "fiscal",
  anchoPreview: true,

  init: function (surface) { if (window.KTDp) KTDp.attach(surface); },

  variantes: [
    { id: "month", nombre: "Mensual", clase: "kui-surface--izq",
      html:
'<div class="kt-campo">\n' +
'  <label class="kt-label">Periodo</label>\n' +
'  <div class="dp" data-dp data-mode="month">\n' +
'    <button type="button" class="dp__field"><span class="dp__value"></span><i data-lucide="calendar"></i></button>\n' +
'    <div class="dp__pop" hidden></div>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "HTML", txt:
'<div class="dp" data-dp data-mode="month">\n' +
'  <button type="button" class="dp__field">\n' +
'    <span class="dp__value"></span><i data-lucide="calendar"></i>\n' +
'  </button>\n' +
'  <div class="dp__pop" hidden></div>\n' +
'</div>' },
        { titulo: "JS", txt:
'// El periodo NO se escribe en el markup: lo siembra `attach`\n' +
'// con el mes y año EN CURSO.\n' +
'KTDp.attach(document);\n' +
'\n' +
'dp.addEventListener("dp:change", function (e) {\n' +
'  // { year, month, day?, mode }\n' +
'  recargar(e.detail);\n' +
'});' }
      ] },
    { id: "year", nombre: "Anual", clase: "kui-surface--izq",
      html:
'<div class="kt-campo">\n' +
'  <label class="kt-label">Ejercicio</label>\n' +
'  <div class="dp" data-dp data-mode="year">\n' +
'    <button type="button" class="dp__field"><span class="dp__value"></span><i data-lucide="calendar"></i></button>\n' +
'    <div class="dp__pop" hidden></div>\n' +
'  </div>\n' +
'</div>' },
    { id: "day", nombre: "Día", clase: "kui-surface--izq",
      html:
'<!-- `data-min` deshabilita los días anteriores; sin `data-day` el campo\n' +
'     queda vacío con el placeholder en gris. -->\n' +
'<div class="kt-campo">\n' +
'  <label class="kt-label">Fecha de inicio</label>\n' +
'  <div class="dp dp--dia" data-dp data-mode="day" data-label="Inicio"\n' +
'       data-placeholder="Elegir fecha">\n' +
'    <button type="button" class="dp__field"><span class="dp__value"></span><i data-lucide="calendar"></i></button>\n' +
'    <div class="dp__pop" hidden></div>\n' +
'  </div>\n' +
'</div>' },
    { id: "rango", nombre: "Rango de meses", clase: "kui-surface--izq",
      html:
'<!-- Reusa el popover mensual: el primer clic fija el inicio y el segundo\n' +
'     el fin; si el segundo es anterior, se intercambian. -->\n' +
'<div class="kt-campo">\n' +
'  <label class="kt-label">Periodo a procesar</label>\n' +
'  <div class="dp" data-dp data-mode="rango" style="width:240px">\n' +
'    <button type="button" class="dp__field"><span class="dp__value"></span><i data-lucide="calendar"></i></button>\n' +
'    <div class="dp__pop" hidden></div>\n' +
'  </div>\n' +
'</div>' },
    { id: "capital", nombre: "Años desde 2012 · hasta hoy", clase: "kui-surface--izq",
      html:
'<!-- Fiscal › Validaciones Anexo 20: años 2012 al actual (columna descendente),\n' +
'     rejilla «Ene… Dic» y nada posterior al mes en curso. En diciembre no hay\n' +
'     meses futuros que apagar. -->\n' +
'<div style="height:410px">\n' +
'  <div class="kt-campo">\n' +
'    <label class="kt-label">Periodo a buscar</label>\n' +
'    <div class="dp" data-dp data-mode="month" data-anio-desde="2012" data-anio-hasta="actual"\n' +
'         data-dp-meses="capital" data-dp-hasta-hoy>\n' +
'      <button type="button" class="dp__field"><span class="dp__value"></span><i data-lucide="calendar"></i></button>\n' +
'      <div class="dp__pop" hidden></div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>',
      /* Abierto para que se vean la rejilla y la columna de años. */
      init: function (surface) {
        if (!window.KTDp) return;
        KTDp.attach(surface);
        var f = surface.querySelector(".dp__field");
        if (f) f.click();
      } },
    { id: "abierto", nombre: "Texto mientras está abierto", clase: "kui-surface--izq",
      html:
'<!-- Clientes y Proveedores › REPSE › Por fecha: el campo dice «Seleccionando\n' +
'     fecha» mientras el popover está abierto; al cerrar vuelve el periodo. -->\n' +
'<div style="height:300px">\n' +
'  <div class="kt-campo">\n' +
'    <label class="kt-label">Periodo de búsqueda</label>\n' +
'    <div class="dp" data-dp data-mode="year" data-anio-desde="2012" data-anio-hasta="actual"\n' +
'         data-dp-abierto-texto="Seleccionando fecha">\n' +
'      <button type="button" class="dp__field"><span class="dp__value"></span><i data-lucide="calendar"></i></button>\n' +
'      <div class="dp__pop" hidden></div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>',
      init: function (surface) {
        if (!window.KTDp) return;
        KTDp.attach(surface);
        var f = surface.querySelector(".dp__field");
        if (f) f.click();
      } }
  ],

  anatomia: {
    clase: "kui-surface--izq",
    html:
'<div class="dp" data-dp data-mode="month">' +
'<button type="button" class="dp__field"><span class="dp__value"></span><i data-lucide="calendar"></i></button>' +
'<div class="dp__pop" hidden></div></div>',
    init: function (surface) { if (window.KTDp) KTDp.attach(surface); },
    partes: [
      { sel: ".dp", tipo: "zona", lado: "izq", etiqueta: ".dp",
        desc: "Contenedor relativo de 200px; el popover cuelga de él" },
      { sel: ".dp__field", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".dp__field",
        desc: "Alto 30px, radio md, texto en negrita y color primario" },
      { sel: ".dp__value", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".dp__value",
        desc: "Nace VACÍO: la etiqueta la rellena `attach`" },
      { sel: ".dp__field .lucide", tipo: "punto", lado: "der", ancla: "fin", etiqueta: "i[data-lucide]",
        desc: "Ícono de calendario en --color-gris-suave" }
    ]
  },

  props: [
    { nombre: "data-dp", tipo: "data", def: "—",
      desc: "Marca el contenedor. <code>KTDp.attach(root)</code> inicializa todos los del subárbol." },
    { nombre: "data-mode", tipo: "data", def: '"month"',
      desc: '<code>"month"</code> · <code>"year"</code> · <code>"day"</code> · <code>"rango"</code>.' },
    { nombre: "data-year · data-month", tipo: "data", def: "mes en curso",
      desc: "Estado del periodo. <b>No se escriben en el markup</b>: los siembra el componente." },
    { nombre: "data-dp-fijo", tipo: "data", def: "—",
      desc: "Opt-out: respeta el <code>data-year</code>/<code>data-month</code> declarados en vez de sembrar hoy." },
    { nombre: "data-day", tipo: "data", def: "—",
      desc: "Modo día. Vacío = campo sin fecha, con el placeholder en gris." },
    { nombre: "data-min", tipo: "data", def: "—",
      desc: '<code>"dd-mm-aaaa"</code>. Deshabilita los días anteriores.' },
    { nombre: "data-label", tipo: "data", def: '"Fecha"',
      desc: "Etiqueta flotante del popover." },
    { nombre: "data-placeholder", tipo: "data", def: '"Elegir fecha"',
      desc: "Texto del campo cuando no hay día elegido." },
    { nombre: "data-year2 · data-month2", tipo: "data", def: "—",
      desc: "Modo rango: el FIN del tramo. El inicio vive en <code>data-year</code>/<code>data-month</code>." },
    { nombre: "data-anio-desde · data-anio-hasta", tipo: "data", def: "4 años atrás + el siguiente",
      desc: 'Rango de años propio; <code>"actual"</code> (u omitido) es el año en curso. Con él, la rejilla anual va ascendente y la <b>columna del modo mensual, descendente</b>. Listas negras y REPSE usan 2012–año en curso.' },
    { nombre: "data-dp-meses", tipo: "data", def: "—",
      desc: '<code>"capital"</code>: la rejilla dice «Ene… Dic»; el campo y el encabezado siguen en mayúsculas («NOV 2026»).' },
    { nombre: "data-dp-hasta-hoy", tipo: "data", def: "—",
      desc: "Meses y años posteriores al mes en curso salen <code>disabled</code> (gris <code>--color-gris-disabled</code>, cursor bloqueado). Volver al año en curso con un mes futuro elegido lo regresa al mes en curso." },
    { nombre: "data-dp-abierto-texto", tipo: "data", def: "—",
      desc: "Texto del campo mientras el popover está abierto (<code>.dp__value--abierto</code>, gris); al cerrar, con o sin elección, vuelve el periodo." },
    { nombre: "KTDp.attach(root)", tipo: "opción JS", def: "—",
      desc: "Inicializa todos los <code>[data-dp]</code> del subárbol." },
    { nombre: "KTDp.setMode(dp, mode)", tipo: "opción JS", def: "—",
      desc: "Cambia de modo en caliente; lo usa el toggle Mensual/Anual." },
    { nombre: "KTDp.setDate(dp, \"dd-mm-aaaa\")", tipo: "opción JS", def: "—",
      desc: "Fija el día desde fuera. Con cadena vacía lo limpia." },
    { nombre: "dp:change", tipo: "evento", def: "—",
      desc: "<code>CustomEvent</code> en el propio <code>.dp</code>, con <code>{ year, month, day?, mode }</code>." },
    { nombre: "dp-cell.is-selected", tipo: "clase", def: "—",
      desc: "Celda elegida: relleno <code>--color-primary-100</code>." },
    { nombre: "dp-cell.is-rango", tipo: "clase", def: "—",
      desc: "Meses INTERMEDIOS del tramo, con el fondo claro del acento." },
    { nombre: "clic fuera", tipo: "evento", def: "—",
      desc: "Cierra sin emitir cambio. «Fuera» se decide con <code>e.composedPath()</code> (2026-11-11): cambiar de mes o de año re-pinta el popover y ya no lo cierra. Por eso funciona también dentro de este preview." }
  ]
});
