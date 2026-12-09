/* ============================================================================
   STEPPER DE PANEL — `.kds` · KTStepper
   Fuentes: js/components/stepper.js · css/components/drawer.css
   Ficha: js/components/fichas/stepper-drawer.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "stepper-de-panel",
  nombre: "Stepper de panel",
  categoria: "formulario",
  alias: ["stepper", "pasos", "wizard", "asistente", "multipaso"],
  estado: "aprobado",

  descripcion:
    "El andamiaje de un formulario de varios pasos dentro de un panel lateral: rail " +
    "numerado, línea punteada y una banda por sección. Los pasos por cumplir viajan con `[hidden]`.",

  fuentes: [
    { tipo: "JS", ruta: "js/components/stepper.js" },
    { tipo: "CSS", ruta: "css/components/drawer.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/stepper-drawer.md" }
  ],
  assets: { css: ["css/base.css", "css/components/kit.css", "css/components/drawer.css"], js: ["js/core/icons.js", "js/core/util.js", "js/components/stepper.js"] },
  modulo: "datahub",
  anchoPreview: true,

  miniatura: {
    clase: "kui-surface--ancho",
    html: '<div id="kui-kds-m" style="width:100%"></div>',
    init: function (s) {
      var h = s.querySelector("#kui-kds-m");
      if (!h || !window.KTStepper) return;
      h.innerHTML = KTStepper.pasos([
        { num: 1, band: "Selecciona el tipo", id: "m1",
          body: '<select class="kt-select" style="width:100%"><option>Facturas emitidas</option></select>' },
        { num: 2, band: "Enviar a", id: "m2", body: '<input class="kt-input" placeholder="Correo" />' }
      ]);
    }
  },

  variantes: [
    { id: "base", nombre: "Dos pasos", clase: "kui-surface--ancho",
      html: '<div id="kui-kds-1" style="max-width:560px;width:100%"></div>',
      init: function (s) {
        var h = s.querySelector("#kui-kds-1");
        if (!h || !window.KTStepper) return;
        h.innerHTML = KTStepper.pasos([
          { num: 1, band: "Selecciona el tipo de reporte", id: "p1",
            body: '<label class="kt-label">Reporte</label><select class="kt-select" style="width:100%"><option>Facturas emitidas</option><option>Facturas recibidas</option></select>' },
          { num: 2, band: "Enviar a", id: "p2",
            body: '<div class="kds-add"><input type="email" placeholder="Correo electrónico" />' +
                  '<button type="button" class="kt-btn"><i data-lucide="circle-plus"></i> Agregar</button></div>' }
        ]);
      },
      codigo: [
        { titulo: "JS", txt:
'host.innerHTML = KTStepper.pasos([\n' +
'  { num: 1, band: "Selecciona el tipo de reporte", id: "p1", body: tipoHTML },\n' +
'  { num: 2, band: "Enviar a", id: "p2", body: KTStepper.correosHTML(\n' +
'      "rep", "Se enviará a:", "Enviar", "send") }\n' +
']);\n' +
'\n' +
'KTStepper.wireCorreos(host, "rep", correos, function () { enviar(correos); });' }
      ] },
    { id: "oculto", nombre: "Paso por revelar", clase: "kui-surface--ancho",
      html: '<div id="kui-kds-2" style="max-width:560px;width:100%"></div>',
      init: function (s) {
        var h = s.querySelector("#kui-kds-2");
        if (!h || !window.KTStepper) return;
        h.innerHTML = KTStepper.pasos([
          { num: 1, band: "Selecciona el archivo", id: "o1",
            body: '<button type="button" class="kt-btn kt-btn--ghost"><i data-lucide="upload"></i> Elegir archivo</button>' },
          { num: 2, band: "Mapea las columnas", id: "o2", oculto: true,
            body: '<p style="color:var(--color-gris-suave)">Se revela al cargar el archivo.</p>' },
          { num: 3, band: "Confirma", id: "o3", oculto: true, body: "<p>…</p>" }
        ]);
      } },
    { id: "correos", nombre: "Bloque de correos", clase: "kui-surface--ancho",
      html: '<div id="kui-kds-3" style="max-width:560px;width:100%"></div>',
      init: function (s) {
        var h = s.querySelector("#kui-kds-3");
        if (!h || !window.KTStepper) return;
        h.innerHTML = KTStepper.pasos([
          { num: 1, band: "Enviar a", id: "c1",
            body: KTStepper.correosHTML("kui-c", "Se enviará a:", "Enviar", "send") }
        ]);
        try {
          KTStepper.wireCorreos(h, "kui-c", ["fiscal@kuantik.mx", "contabilidad@kuantik.mx"], function () {});
        } catch (e) {}
      } },
    { id: "editar", nombre: "Paso cumplido", clase: "kui-surface--ancho",
      html: '<div id="kui-kds-4" style="max-width:560px;width:100%"></div>',
      init: function (s) {
        var h = s.querySelector("#kui-kds-4");
        if (!h || !window.KTStepper) return;
        h.innerHTML = KTStepper.pasos([
          { num: 1, band: "Datos del receptor", id: "e1", editar: true,
            body: '<p style="color:var(--color-gris-suave)">KUANTIK DATA JUMP DEMO · KDJ210518TY4</p>' },
          { num: 2, band: "Conceptos", id: "e2", body: '<p style="color:var(--color-gris-suave)">…</p>' }
        ]);
        /* El lápiz nace `hidden`: lo enciende el flujo, que es quien sabe
           cuándo un paso está cumplido. */
        var b = h.querySelector(".kds-edit");
        if (b) b.hidden = false;
      } }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html: '<div id="kui-kds-a" style="max-width:520px;width:100%"></div>',
    init: function (s) {
      var h = s.querySelector("#kui-kds-a");
      if (!h || !window.KTStepper) return;
      h.innerHTML = KTStepper.pasos([
        { num: 1, band: "Selecciona el tipo de reporte", id: "a1",
          body: '<select class="kt-select" style="width:100%"><option>Facturas emitidas</option></select>' },
        { num: 2, band: "Enviar a", id: "a2",
          body: '<input class="kt-input" placeholder="Correo electrónico" />' }
      ]);
    },
    partes: [
      { sel: ".kds", tipo: "zona", lado: "izq", etiqueta: ".kds",
        desc: "Columna de pasos; cada uno es un .kds-row" },
      { sel: ".kds-num", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kds-num",
        desc: "Círculo de 28 en el primario, con --shadow-sm" },
      { sel: ".kds-liner", tipo: "punto", lado: "izq", ancla: "centro", etiqueta: ".kds-liner",
        desc: "Línea punteada; el ÚLTIMO paso no la lleva" },
      { sel: ".kds-band", tipo: "punto", lado: "der", etiqueta: ".kds-band",
        desc: "Banda gris con el rótulo en 14/700 primario" },
      { sel: ".kds-col", tipo: "punto", lado: "der", ancla: "fin", dy: 20, etiqueta: ".kds-col",
        desc: "Cuerpo del paso; con [hidden] queda colapsado" }
    ]
  },

  props: [
    { nombre: "pasos[].num", tipo: "opción JS", def: "—",
      desc: "Número del círculo. Se escribe tal cual: el componente no lo calcula." },
    { nombre: "pasos[].band", tipo: "opción JS", def: "—",
      desc: "Rótulo de la banda de sección." },
    { nombre: "pasos[].body", tipo: "opción JS", def: "—",
      desc: "HTML del cuerpo del paso." },
    { nombre: "pasos[].id", tipo: "opción JS", def: "—",
      desc: "Id del contenedor del cuerpo, para revelarlo u ocultarlo desde el flujo." },
    { nombre: "pasos[].oculto", tipo: "opción JS", def: "false",
      desc: "Pinta el cuerpo con <code>[hidden]</code>: paso por revelar. <code>.kds [hidden]</code> lo colapsa." },
    { nombre: "pasos[].editar", tipo: "opción JS", def: "false",
      desc: "Añade el lápiz del paso cumplido. <b>Nace <code>hidden</code></b>: lo enciende el flujo, que sabe cuándo el paso se cumplió." },
    { nombre: "pasos[].clase", tipo: "opción JS", def: '"kds-col"',
      desc: "Clase del contenedor del cuerpo; por ejemplo <code>kds-pegar</code> en Descargar por folio." },
    { nombre: "pasos[].gap", tipo: "opción JS", def: "—",
      desc: "Separación extra dentro del cuerpo." },
    { nombre: "KTStepper.pasos(lista)", tipo: "opción JS", def: "—",
      desc: "Devuelve el bloque <code>.kds</code> completo. El último paso no dibuja línea." },
    { nombre: "KTStepper.correosHTML(...)", tipo: "opción JS", def: "—",
      desc: "<code>(idBase, labelLista, btnLabel, btnIcon, extra?)</code>. Bloque añadir-correo + listado con chips removibles." },
    { nombre: "KTStepper.wireCorreos(...)", tipo: "opción JS", def: "—",
      desc: "<code>(root, idBase, correos, onEnviar)</code>. Cablea el bloque anterior sobre el arreglo que se le pasa." },
    { nombre: "kds-edit", tipo: "clase", def: "—",
      desc: "El lápiz. Lleva <code>data-editar</code> con el id del paso." },
    { nombre: "kds-num.is-done", tipo: "clase", def: "—",
      desc: "Paso cumplido: el número se sustituye por una palomita." }
  ]
});
