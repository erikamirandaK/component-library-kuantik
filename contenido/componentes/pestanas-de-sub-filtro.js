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
    "No sustituye a las pestañas del topbar: aquellas navegan, estas filtran lo que ya está en pantalla. " +
    "Si no caben en una línea, el mismo componente se pinta como tarjetas.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/crumbtabs.css" },
    { tipo: "JS", ruta: "js/components/crumbtabs.js" },
    { tipo: "Ficha", ruta: "js/components/fichas/crumbtabs.md" }
  ],
  /* crumbtabs.js escapa con KT.util.esc desde el 2026-11-06: util.js va antes. */
  assets: { css: ["css/base.css", "css/components/crumbtabs.css"], js: ["js/core/icons.js", "js/core/util.js", "js/components/crumbtabs.js"] },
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
      } },
    { id: "img", nombre: "Con logotipo", clase: "kui-surface--ancho",
      html: '<div id="kui-tabs-4"></div>',
      init: function (s) {
        var el = s.querySelector("#kui-tabs-4");
        if (el && window.KT && KT.crumbtabs) {
          KT.crumbtabs(el, [
            { label: "LEGAL", ico: "scale" },
            { label: "SAT", img: "https://d2ktx653fomn11.cloudfront.net/icons-2023/SATColor.svg" },
            { label: "INFONAVIT", img: "https://d2ktx653fomn11.cloudfront.net/front-logos/INFONAVIT.png" },
            { label: "IMSS", img: "https://d2ktx653fomn11.cloudfront.net/front-logos/IMSS.png" },
            { label: "STPS", ico: "briefcase-business" }
          ], "SAT", function () {});
        }
      },
      codigo: [
        { titulo: "JS", txt:
'// Categorías del Gestor de documentos de REPSE: los logotipos oficiales\n' +
'// van con `img` y nunca se recolorean; el resto con `ico`.\n' +
'KT.crumbtabs(el, [\n' +
'  { label: "LEGAL", ico: "scale" },\n' +
'  { label: "SAT", img: "https://d2ktx653fomn11.cloudfront.net/icons-2023/SATColor.svg" },\n' +
'  { label: "INFONAVIT", img: "https://d2ktx653fomn11.cloudfront.net/front-logos/INFONAVIT.png" },\n' +
'  { label: "IMSS", img: "https://d2ktx653fomn11.cloudfront.net/front-logos/IMSS.png" },\n' +
'  { label: "STPS", ico: "briefcase-business" }\n' +
'], "SAT", pintaCategoria);' }
      ] },
    { id: "tarjetas", nombre: "Tarjetas (no caben)", clase: "kui-surface--ancho",
      html: '<div id="kui-tabs-5"></div>',
      init: function (s) {
        var el = s.querySelector("#kui-tabs-5");
        if (el && window.KT && KT.crumbtabs) {
          KT.crumbtabs(el, [
            { label: "Estructura y esquema" }, { label: "Criptografía y certificados" },
            { label: "Identificación fiscal" }, { label: "Moneda y comercio exterior" },
            { label: "Impuestos y objeto de impuesto" }, { label: "Aritmética fiscal" },
            { label: "Catálogos SAT" }, { label: "Fechas y vigencia" },
            { label: "Timbrado" }, { label: "Validación estructural final" }
          ], "Identificación fiscal", function () {});
        }
      },
      codigo: [
        { titulo: "JS", txt:
'// Ninguna vista declara la forma de tarjetas: KT.crumbtabs.ajusta(el) mide\n' +
'// en forma de carpeta y, si alguna pestaña baja de renglón, pone\n' +
'// .ktabs--tarjetas. Un ResizeObserver vuelve a medir al cambiar el ancho.\n' +
'KT.crumbtabs(el, subgrupos.map(function (s) { return { label: s.n }; }),\n' +
'  activo, function (label) { activo = label; pinta(); });' }
      ] }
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
        desc: "Esquinas superiores redondeadas; -2px de margen funde la activa con la barra" },
      { sel: ".ktab.is-active", tipo: "punto", lado: "der", ancla: "fin", dx: 4, dy: 14, etiqueta: "::after cóncavas",
        desc: "Dos radiales de 8px en --ktab-bg abren la activa hacia la línea; la primera no lleva curva izquierda" }
    ]
  },

  props: [
    { nombre: "ktabs", tipo: "clase", def: "—",
      desc: "Barra contenedora. Lleva <code>role=\"tablist\"</code>. Si las pestañas no caben, siguen en el renglón siguiente (<code>flex-wrap</code>) y el componente pasa a la forma de tarjetas." },
    { nombre: "ktabs--tarjetas", tipo: "clase", def: "—",
      desc: "Forma de tarjetas (2026-11-30, regla de plataforma): sin línea inferior ni esquinas cóncavas; cada pestaña es blanca con <code>--shadow-sm</code> y radio md, gris claro al pasar el puntero, y la activa rellena con <code>--ktab-bg</code>. <b>Ninguna vista la declara</b>. Pendiente de OK en el prototipo." },
    { nombre: "KT.crumbtabs.ajusta(el)", tipo: "opción JS", def: "—",
      desc: "Mide en forma de carpeta si alguna pestaña baja de renglón y solo entonces pone <code>.ktabs--tarjetas</code>. La llama el propio componente al pintar y un <code>ResizeObserver</code> cuando cambia el ancho." },
    { nombre: "--ktab-bg", tipo: "atributo", def: "--accent-tabla",
      desc: "Variable local con el fondo de la activa (y de sus esquinas cóncavas). Una variante que cambie el fondo, como las pestañas de autoridad del perfil de cumplimiento, la sobrescribe." },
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
