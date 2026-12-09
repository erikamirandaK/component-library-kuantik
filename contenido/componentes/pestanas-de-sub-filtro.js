/* ============================================================================
   PESTAÑAS DE SUB-FILTRO — `.ktabs` / `.ktab` · KT.crumbtabs
   Fuentes: css/components/crumbtabs.css · js/components/crumbtabs.js
   Ficha: js/components/fichas/crumbtabs.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "pestanas-de-sub-filtro",
  nombre: "Pestañas de sub-filtro",
  categoria: "navegacion",
  alias: ["tabs", "pestanas", "crumbtabs", "folder", "sub filtro"],
  estado: "aprobado",

  descripcion:
    "Sub-filtro de un listado, con la barra inferior en el color del módulo. " +
    "No sustituye a las pestañas del topbar: aquellas navegan, estas filtran lo que ya está en pantalla.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/crumbtabs.css" },
    { tipo: "JS", ruta: "js/components/crumbtabs.js" },
    { tipo: "Ficha", ruta: "js/components/fichas/crumbtabs.md" }
  ],
  assets: { css: ["css/base.css", "css/components/crumbtabs.css"], js: ["js/core/icons.js", "js/components/crumbtabs.js"] },
  modulo: "fiscal",
  anchoPreview: true,

  variantes: [
    { id: "base", nombre: "Con conteo", clase: "kui-surface--ancho",
      html: '<div id="kui-tabs-1"></div>',
      init: function (s) {
        var el = s.querySelector("#kui-tabs-1");
        if (el && window.KT && KT.crumbtabs) {
          KT.crumbtabs(el, [
            { label: "Todas", n: 248 }, { label: "Pagadas", n: 191 },
            { label: "Pendientes", n: 41 }, { label: "Canceladas", n: 16 }
          ], "Pagadas", function () {});
        }
      },
      codigo: [
        { titulo: "HTML", txt: '<div id="sub-filtro"></div>' },
        { titulo: "JS", txt:
'KT.crumbtabs(\n' +
'  document.getElementById("sub-filtro"),\n' +
'  [\n' +
'    { label: "Todas", n: 248 },\n' +
'    { label: "Pagadas", n: 191 },\n' +
'    { label: "Pendientes", n: 41 },\n' +
'    { label: "Canceladas", n: 16 }\n' +
'  ],\n' +
'  "Pagadas",\n' +
'  function (label) { filtrar(label); }\n' +
');' }
      ] },
    { id: "sin-conteo", nombre: "Sin conteo", clase: "kui-surface--ancho",
      html: '<div id="kui-tabs-2"></div>',
      init: function (s) {
        var el = s.querySelector("#kui-tabs-2");
        if (el && window.KT && KT.crumbtabs) {
          KT.crumbtabs(el, [{ label: "Ingresos" }, { label: "Egresos" }, { label: "Nómina" }], "Ingresos", function () {});
        }
      } },
    { id: "ico", nombre: "Con ícono", clase: "kui-surface--ancho",
      html: '<div id="kui-tabs-3"></div>',
      init: function (s) {
        var el = s.querySelector("#kui-tabs-3");
        if (el && window.KT && KT.crumbtabs) {
          KT.crumbtabs(el, [
            { label: "Fiscal", ico: "landmark" },
            { label: "Documentos", ico: "file-text" },
            { label: "Contactos", ico: "users" }
          ], "Fiscal", function () {});
        }
      } }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html: '<div id="kui-tabs-a"></div>',
    init: function (s) {
      var el = s.querySelector("#kui-tabs-a");
      if (el && window.KT && KT.crumbtabs) {
        KT.crumbtabs(el, [{ label: "Todas", n: 248 }, { label: "Pagadas", n: 191 }], "Todas", function () {});
      }
    },
    partes: [
      { sel: ".ktabs", tipo: "zona", lado: "izq", etiqueta: ".ktabs",
        desc: "Barra con filete inferior de 2px en --accent-tabla" },
      { sel: ".ktab.is-active", tipo: "punto", lado: "izq", ancla: "centro", etiqueta: ".ktab.is-active",
        desc: "Rellena con el tono del módulo y el texto pasa a blanco" },
      { sel: ".ktab:not(.is-active)", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".ktab",
        desc: "Mín. 120px, alto 35px; inactiva va sobre fondo transparente" },
      { sel: ".ktab.is-active", tipo: "punto", lado: "der", ancla: "fin", dy: -12, etiqueta: "::before r12",
        desc: "Esquinas superiores redondeadas; -2px de margen funde la activa con la barra" }
    ]
  },

  props: [
    { nombre: "ktabs", tipo: "clase", def: "—",
      desc: "Barra contenedora. Lleva <code>role=\"tablist\"</code> y scroll horizontal sin barra visible." },
    { nombre: "ktab", tipo: "clase", def: "—",
      desc: "Cada pestaña, un <code>&lt;button role=\"tab\"&gt;</code> de 35px y 120px mínimo." },
    { nombre: "ktab.is-active", tipo: "clase", def: "—",
      desc: "La activa: relleno <code>--accent-tabla</code>, texto blanco y <code>cursor: default</code>." },
    { nombre: "items[].label", tipo: "opción JS", def: "—",
      desc: "Rótulo visible. También es la clave con la que vuelve <code>onSelect</code>." },
    { nombre: "items[].n", tipo: "opción JS", def: "—",
      desc: "Conteo opcional; se pinta como <code>(n)</code> junto al rótulo." },
    { nombre: "items[].ico", tipo: "opción JS", def: "—",
      desc: "Ícono Lucide a la izquierda. Opcional desde 2026-09-25; sin él el marcado no cambia." },
    { nombre: "items[].img", tipo: "opción JS", def: "—",
      desc: "Ruta de imagen para logotipos oficiales. <b>Nunca se recolorean</b>, ni en la pestaña activa." },
    { nombre: "aria-selected", tipo: "aria", def: "false",
      desc: "Lo pone el componente en cada pestaña." },
    { nombre: "onSelect(label)", tipo: "evento", def: "—",
      desc: "Se dispara al pulsar una pestaña <b>inactiva</b>. La activa no vuelve a emitir." }
  ]
});
