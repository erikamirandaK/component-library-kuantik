/* ============================================================================
   SELECTOR DE PERIODO — `.dp--periodo` · KTDpPeriodo
   Fuentes: js/components/datepicker-periodo.js · css/components/kit.css
   Ficha: js/components/fichas/datepicker.md (nació en la auditoría UI del
   2026-10-12; flujo guiado de inicio y fin desde el 2026-10-30).
   ============================================================================ */
"use strict";

(function () {

  /* `KTDpPeriodo` decide el «clic fuera» con `dp.contains(e.target)` en un listener
     del documento. Dentro de un shadow root el `target` llega retargeteado al host,
     así que el popover se cerraba en el mismo clic que lo abría. La superficie del
     preview corta la propagación del clic: dentro del preview el componente
     funciona igual que en la plataforma, y un clic fuera del preview lo sigue
     cerrando. `abrir` lo deja abierto para mostrar el popover. */
  function montar(surface, abrir) {
    if (!window.KTDpPeriodo || !KTDpPeriodo.attach) return;
    surface.addEventListener("click", function (e) { e.stopPropagation(); });
    KTDpPeriodo.attach(surface);
    if (abrir) {
      var f = surface.querySelector(".dp--periodo .dp__field");
      if (f) f.click();
    }
  }

  KUI.registrar({
    slug: "selector-de-periodo",
    nombre: "Selector de periodo",
    categoria: "formulario",
    alias: ["date range", "rango", "periodo", "desde hasta", "de a", "tramo"],
    estado: "aprobado",

    descripcion:
      "Rango de fechas en un solo campo, por meses o por días. Complementa a `KTDp`, " +
      "no lo reemplaza: el primer clic fija el **desde**, el segundo el **hasta**, y el popover se cierra. " +
      "Las cajas Desde / Hasta guían el paso activo y sirven para volver a elegir un extremo.",

    fuentes: [
      { tipo: "JS", ruta: "js/components/datepicker-periodo.js" },
      { tipo: "CSS", ruta: "css/components/kit.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/datepicker.md" }
    ],
    assets: { css: ["css/base.css", "css/components/kit.css"], js: ["js/core/icons.js", "js/core/util.js", "js/components/datepicker-periodo.js"] },
    modulo: "clientes",
    anchoPreview: true,

    init: function (surface) { montar(surface, false); },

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
      { id: "popover", nombre: "Popover · meses", clase: "kui-surface--izq",
        html:
  '<!-- Abierto en el paso 1: la caja «Desde» es la activa y las dos muestran el\n' +
  '     periodo vigente atenuado. Años en columna DESCENDENTE, interruptor Meses | Días. -->\n' +
  '<div style="height:340px">\n' +
  '  <div class="dp dp--periodo" data-dp-periodo data-desde="2026-07-01" data-hasta="2026-09-01"></div>\n' +
  '</div>',
        init: function (surface) { montar(surface, true); } },
      { id: "dias", nombre: "Popover · días", clase: "kui-surface--izq",
        html:
  '<!-- Valor inicial por atributos (2026-10-30): tramo de día a día que cruza meses.\n' +
  '     ‹ › pasan de mes sin salir del calendario; el nombre del mes vuelve a la rejilla. -->\n' +
  '<div style="height:420px">\n' +
  '  <div class="dp dp--periodo" data-dp-periodo data-modo="dias"\n' +
  '       data-desde="2026-09-15" data-hasta="2026-10-15"></div>\n' +
  '</div>',
        init: function (surface) { montar(surface, true); },
        codigo: [
          { titulo: "HTML", txt:
  '<!-- data-modo="meses|dias" · data-desde / data-hasta "AAAA-MM-DD"\n' +
  '     (en «meses», `hasta` es el 1.er día del último mes) -->\n' +
  '<div class="dp dp--periodo" data-dp-periodo data-modo="dias"\n' +
  '     data-desde="2026-09-15" data-hasta="2026-10-15"></div>' }
        ] },
      { id: "valores", nombre: "Formatos de valor", clase: "kui-surface--izq",
        html:
  '<!-- Un solo mes · rango de meses · rango de días · abierto. -->\n' +
  '<div class="dp dp--periodo"><button type="button" class="dp__field">\n' +
  '  <span class="dp__value"><b>OCT 2026</b></span><i data-lucide="calendar"></i></button></div>\n' +
  '<div class="dp dp--periodo"><button type="button" class="dp__field">\n' +
  '  <span class="dp__value"><b>JUL 2026</b> a <b>SEP 2026</b></span><i data-lucide="calendar"></i></button></div>\n' +
  '<div class="dp dp--periodo"><button type="button" class="dp__field">\n' +
  '  <span class="dp__value"><b>05-10-2026</b> a <b>10-10-2026</b></span><i data-lucide="calendar"></i></button></div>\n' +
  '<div class="dp dp--periodo"><button type="button" class="dp__field">\n' +
  '  <span class="dp__value dp__value--abierto">Seleccionando fecha</span><i data-lucide="calendar"></i></button></div>' }
    ],

    /* Markup ESTÁTICO, copiado del que genera `KTDpPeriodo` abierto en el paso 1: el
       real se cierra con cualquier clic de la página (es su conducta) y la anatomía
       mediría un popover que ya no está. */
    anatomia: {
      clase: "kui-surface--izq",
      html:
  '<div style="height:330px"><div class="dp dp--periodo">' +
  '<div class="dp__field" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="true">' +
  '<span class="dp__value dp__value--abierto">Seleccionando fecha</span><i data-lucide="calendar"></i></div>' +
  '<div class="dpp__pop" role="dialog" aria-label="Periodo de búsqueda">' +
  '<div class="dpp__rango">' +
  '<div class="dpp__box is-activa" data-caja="desde" role="button" tabindex="0" aria-label="Fecha de inicio">' +
  '<span class="dpp__box-lbl">Desde</span><span class="dpp__box-val is-previa">JUL 2026</span></div>' +
  '<div class="dpp__box" data-caja="hasta" role="button" tabindex="0" aria-label="Fecha de fin">' +
  '<span class="dpp__box-lbl">Hasta</span><span class="dpp__box-val is-previa">SEP 2026</span></div>' +
  '</div>' +
  '<div class="dpp__cuerpo"><div class="dpp__anios">' +
  '<button type="button" class="dpp__anio is-sel">2026</button><button type="button" class="dpp__anio">2025</button>' +
  '<button type="button" class="dpp__anio">2024</button></div>' +
  '<div class="dpp__panel"><div class="dpp__modo" role="group" aria-label="Unidad">' +
  '<button type="button" class="is-on" aria-pressed="true">Meses</button><button type="button" aria-pressed="false">Días</button></div>' +
  '<div class="dpp__titulo"><span class="dpp__chip">2026</span></div>' +
  '<div class="dpp__meses"><button type="button" class="dpp__cel">Ene</button><button type="button" class="dpp__cel">Feb</button><button type="button" class="dpp__cel">Mar</button><button type="button" class="dpp__cel">Abr</button><button type="button" class="dpp__cel">May</button><button type="button" class="dpp__cel">Jun</button><button type="button" class="dpp__cel is-ini">Jul</button><button type="button" class="dpp__cel is-mid">Ago</button><button type="button" class="dpp__cel is-fin">Sep</button><button type="button" class="dpp__cel">Oct</button><button type="button" class="dpp__cel">Nov</button><button type="button" class="dpp__cel">Dic</button></div></div></div>' +
  '</div></div></div>',
      partes: [
        { sel: ".dp--periodo .dp__field", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".dp__field",
          desc: "260px. Cerrado: el tramo con las fechas en negrita; abierto: «Seleccionando fecha» en gris" },
        { sel: ".dpp__box.is-activa", tipo: "punto", lado: "izq", etiqueta: ".dpp__box.is-activa",
          desc: "Caja del paso activo: borde 2px --color-primary. Se pulsa para volver a elegir ese extremo" },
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
      { nombre: "data-modo", tipo: "data", def: '"meses"',
        desc: 'Valor inicial (2026-10-30): <code>"meses"</code> o <code>"dias"</code>. Sin él abre en meses.' },
      { nombre: "data-desde · data-hasta", tipo: "data", def: "mes en curso",
        desc: '<code>"AAAA-MM-DD"</code>. Tramo inicial; en «meses», <code>hasta</code> es el 1.<sup>er</sup> día del último mes. Hacen falta los dos.' },
      { nombre: "data-anios", tipo: "data", def: "6",
        desc: "Cuántos años lista la columna, del año en curso hacia atrás. ‹ se detiene en el primero de la lista." },
      { nombre: "dp--periodo", tipo: "clase", def: "—",
        desc: "Campo de 260px. <b>Complementa</b> a <code>.dp</code>, no lo reemplaza." },
      { nombre: "dpp__pop", tipo: "clase", def: "—",
        desc: "Popover sobre <code>--color-superficie-50</code>, radio <code>--radius-6</code>." },
      { nombre: "dpp__box", tipo: "clase", def: "—",
        desc: "Cajas Desde / Hasta con borde punteado y rótulo flotante. Llevan <code>data-caja</code> y son botones: «Desde» vuelve a elegir el inicio; «Hasta» cambia solo el fin." },
      { nombre: "dpp__box.is-activa", tipo: "clase", def: "—",
        desc: "Caja del paso activo (inicio o fin): borde 2px <code>--color-primary</code> y rótulo en primario. Es la guía del flujo: <b>no hay texto de pasos</b>." },
      { nombre: "dpp__box-val.is-previa", tipo: "clase", def: "—",
        desc: "Valor atenuado en <code>--color-gris-suave</code>: el periodo vigente antes de elegir el inicio, o la vista previa del fin bajo el cursor." },
      { nombre: "dpp__nav", tipo: "clase", def: "—",
        desc: "‹ › del calendario de días: cruzan de mes sin salir del calendario; › se detiene en el mes en curso." },
      { nombre: "dpp__chip--btn", tipo: "clase", def: "—",
        desc: "El nombre del mes es un botón que vuelve a la rejilla de meses (sustituye a la flecha ← anterior)." },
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
        desc: "<b>No cierra</b> el popover, a diferencia del resto de capas. El clic fuera sí, y conserva el último valor confirmado." },
      { nombre: "clic fuera", tipo: "evento", def: "—",
        desc: "Lo decide <code>dp.contains(e.target)</code> en el documento. En un shadow root eso cierra el popover en el mismo clic que lo abre: este preview corta la propagación en su superficie (<code>KTDp</code> usa <code>composedPath</code> y no lo necesita)." }
    ]
  });

})();
