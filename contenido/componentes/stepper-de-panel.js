/* ============================================================================
   STEPPER DE PANEL — `.kds` · `.kds-wiz` · KTStepper
   Fuentes: js/components/stepper.js · css/components/drawer.css
            css/components/emision-retenciones.css (lápiz y tramo recorrido)
   Ficha: js/components/fichas/stepper-drawer.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "stepper-de-panel",
  nombre: "Stepper de panel",
  categoria: "formulario",
  alias: ["stepper", "pasos", "wizard", "asistente", "multipaso", "kds-wiz", "correos"],
  estado: "aprobado",

  descripcion:
    "El andamiaje de un formulario de varios pasos dentro de un panel lateral: rail " +
    "numerado, línea punteada y una banda por sección. Los pasos por cumplir viajan con `[hidden]`. " +
    "Para los flujos masivos de tres pasos, la misma pieza tiene un **wizard horizontal** (`kds-wiz`).",

  fuentes: [
    { tipo: "JS", ruta: "js/components/stepper.js" },
    { tipo: "CSS", ruta: "css/components/drawer.css" },
    { tipo: "CSS", ruta: "css/components/emision-retenciones.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/stepper-drawer.md" }
  ],
  /* emision-retenciones.css lleva la piel del lápiz (`.kds-band--edit`, `.kds-edit`) y el
     liner verde del tramo recorrido (`.kds-row.is-done`): la ficha dice que viven ahí
     porque Emisión los estrenó. La plataforma la carga en todas las vistas. */
  assets: { css: ["css/base.css", "css/components/kit.css", "css/components/drawer.css", "css/components/emision-retenciones.css"], js: ["js/core/icons.js", "js/core/util.js", "js/components/stepper.js"] },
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
      html:
'<!-- El color del lápiz es `--ker-editar`, local de `.ker` (Emisión Individual):\n' +
'     hoy es el único flujo que enciende `editar`. -->\n' +
'<div class="ker" id="kui-kds-4" style="max-width:560px;width:100%"></div>',
      init: function (s) {
        var h = s.querySelector("#kui-kds-4");
        if (!h || !window.KTStepper) return;
        h.innerHTML = KTStepper.pasos([
          { num: 1, band: "Datos del receptor", id: "e1", editar: true,
            body: '<p style="color:var(--color-gris-suave)">KUANTIK DATA JUMP DEMO · KDJ210518TY4</p>' },
          { num: 2, band: "Conceptos", id: "e2", body: '<p style="color:var(--color-gris-suave)">…</p>' }
        ]);
        /* El lápiz nace `hidden`: lo enciende el flujo, que es quien sabe
           cuándo un paso está cumplido. Esto es lo que hace `cierra(n)` de
           emision-retenciones.js: fila y número `is-done`, ✓ y lápiz visible. */
        var fila = h.querySelector(".kds-row");
        if (!fila) return;
        fila.classList.add("is-done");
        var num = fila.querySelector(".kds-num");
        num.classList.add("is-done");
        num.innerHTML = '<i data-lucide="check"></i>';
        fila.querySelector(".kds-edit").hidden = false;
      },
      codigo: [
        { titulo: "JS", txt:
'host.innerHTML = KTStepper.pasos([\n' +
'  { num: 1, band: "Datos del receptor", id: "e1", editar: true, body: receptorHTML },\n' +
'  { num: 2, band: "Conceptos", id: "e2", body: conceptosHTML }\n' +
']);\n' +
'\n' +
'// Al cumplir el paso, el flujo lo cierra (emision-retenciones.js):\n' +
'fila.classList.add("is-done");                       // liner verde\n' +
'num.classList.add("is-done");                        // círculo verde con ✓\n' +
'num.innerHTML = \'<i data-lucide="check"></i>\';\n' +
'fila.querySelector(".kds-edit").hidden = false;      // el lápiz lo reabre' }
      ] },
    { id: "validar", nombre: "Correos con validación", clase: "kui-surface--ancho",
      html: '<div id="kui-kds-5" style="max-width:640px;width:100%"></div>',
      init: function (s) {
        var h = s.querySelector("#kui-kds-5");
        if (!h || !window.KTStepper) return;
        h.innerHTML = KTStepper.pasos([
          { num: 1, band: "Enviar a", id: "v1",
            body: KTStepper.correosHTML("kui-v", "Se enviará a:", "Solicitar", "send") }
        ]);
        KTStepper.wireCorreos(h, "kui-v", [], function () {},
          { validar: true, vacio: "No ha seleccionado ningún correo" });
        /* Agregar con el campo vacío: el mensaje queda bajo el campo con borde rojo.
           Sin `avisoVacio` no abre toast. */
        var b = h.querySelector("#kui-v-agregar");
        if (b) b.click();
      },
      codigo: [
        { titulo: "JS", txt:
'// Validación de preprod (2026-11-17). Así la usa KTReporteRep con `validarCorreos`.\n' +
'KTStepper.wireCorreos(host, "rep", correos, enviar, {\n' +
'  validar: true,\n' +
'  vacio: "No ha seleccionado ningún correo"\n' +
'});\n' +
'\n' +
'// Fiscal › Validaciones Anexo 20 suma las dos opciones de 2026-11-27:\n' +
'KTStepper.wireCorreos(host, "val", correos, enviar, {\n' +
'  validar: true, avisoVacio: true, ayudaXs: true\n' +
'});' }
      ] },
    { id: "banda", nombre: "Banda de conteo", clase: "kui-surface--ancho",
      html:
'<!-- Etiqueta sobre cifra, centradas. `--conteo` es la piel de Fiscal › IVA\n' +
'     (Excluir y Reasignar): fondo superficie y cifra de 30px. -->\n' +
'<div style="display:flex;flex-direction:column;gap:16px;max-width:560px;width:100%">\n' +
'  <div class="kds-banner"><span>Facturas a solicitar</span><b>10</b></div>\n' +
'  <div class="kds-banner kds-banner--conteo"><span>Facturas seleccionadas</span><b>3</b></div>\n' +
'</div>' },
    { id: "wizard", nombre: "Wizard horizontal", clase: "kui-surface--ancho",
      html: '<div id="kui-kds-6" style="max-width:640px;width:100%"></div>',
      init: function (s) {
        var h = s.querySelector("#kui-kds-6");
        if (!h || !window.KTStepper) return;
        h.innerHTML = KTStepper.wizard(["Importar desde Excel", "Previsualizar", "Ver resultados"],
          { label: "Pasos de la emisión masiva" });
        KTStepper.wizardIr(h, 2);
      },
      codigo: [
        { titulo: "JS", txt:
'// Emisión masiva · Importar estado de cuenta (2026-11-09; antes `.ker-wiz`)\n' +
'host.innerHTML = KTStepper.wizard(\n' +
'  ["Importar desde Excel", "Previsualizar", "Ver resultados"],\n' +
'  { label: "Pasos de la emisión masiva" }\n' +
');\n' +
'\n' +
'KTStepper.wizardIr(host, 2);   // 1 cumplido · 2 activo · 3 pendiente' }
      ] }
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
      desc: "<code>(root, idBase, correos, onEnviar, opts?)</code>. Cablea el bloque anterior sobre el arreglo que se le pasa. Sin <code>opts</code> el bloque es el de siempre." },
    { nombre: "opts.validar", tipo: "opción JS", def: "false",
      desc: "Valida como preprod: «Ingrese el correo electrónico» y «Formato de correo no válido» <b>debajo</b> del campo (<code>.kt-help--error</code>, borde rojo, <code>aria-invalid</code>); toast «Atención» por formato, correo repetido y envío con la lista vacía." },
    { nombre: "opts.vacio", tipo: "opción JS", def: "—",
      desc: "Texto del listado sin correos (<code>.kds-vacio</code>), p. ej. «No ha seleccionado ningún correo»." },
    { nombre: "opts.avisoVacio", tipo: "opción JS", def: "false",
      desc: "Solo con <code>validar</code>: Agregar con el campo vacío abre también el toast «Atención / Revise e ingrese los campos solicitados»." },
    { nombre: "opts.ayudaXs", tipo: "opción JS", def: "false",
      desc: "Solo con <code>validar</code>: el mensaje bajo el campo va a 12px en <code>--color-rojo-600</code> (<code>.kds-add__campo--xs</code>)." },
    { nombre: "KTStepper.wizard(titulos, opts)", tipo: "opción JS", def: "—",
      desc: "Wizard horizontal: <code>&lt;ol class=\"kds-wiz\"&gt;</code> con un <code>.kds-wiz__p</code> por paso (círculo de 40px + rótulo). <code>opts.label</code> es el <code>aria-label</code> de la lista." },
    { nombre: "KTStepper.wizardIr(root, n)", tipo: "opción JS", def: "—",
      desc: "Marca el paso <code>n</code> como activo (<code>is-active</code>, <code>aria-current=\"step\"</code>), los anteriores cumplidos (<code>is-done</code>, ✓) y los siguientes pendientes, en gris." },
    { nombre: "kds-wiz__p.is-active · .is-done", tipo: "clase", def: "—",
      desc: "Círculo en <code>--color-verde</code>; el rótulo pasa de <code>--color-texto-label</code> a <code>--color-texto</code>." },
    { nombre: "kds-banner", tipo: "clase", def: "—",
      desc: "Banda de conteo: etiqueta sobre cifra (<code>--text-lg</code>), centradas, fondo <code>--color-borde</code>. «Facturas a solicitar» de los drawers de reporte." },
    { nombre: "kds-banner--conteo", tipo: "clase", def: "—",
      desc: "Piel de preprod: fondo <code>--color-superficie</code>, padding 12/16 y cifra <code>--text-4xl</code> en negrita." },
    { nombre: "kds-correo-chip", tipo: "clase", def: "—",
      desc: "Chip de correo: crece con el correo en una línea, desde <b>257px como mínimo</b> hasta el ancho del listado; solo entonces recorta con «…»." },
    { nombre: "kds-edit", tipo: "clase", def: "—",
      desc: "El lápiz. Lleva <code>data-editar</code> con el id del paso. Su color es <code>--ker-editar</code>, variable local de <code>.ker</code> (Emisión)." },
    { nombre: "kds-num.is-done", tipo: "clase", def: "—",
      desc: "Paso cumplido: círculo verde; el flujo sustituye el número por el ícono <code>check</code>." },
    { nombre: "kds-row.is-done", tipo: "clase", def: "—",
      desc: "Tramo recorrido: el liner del paso pasa a <code>--color-verde</code>. La pone el flujo sobre la fila." }
  ]
});
