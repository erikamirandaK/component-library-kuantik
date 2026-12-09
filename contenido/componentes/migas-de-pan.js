/* ============================================================================
   MIGAS DE PAN — `.breadcrumbs` / `.crumb` · KT.util.crumbs
   Fuentes: css/shell.css · js/core/util.js
   Ficha: js/components/fichas/breadcrumbs.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "migas-de-pan",
  nombre: "Migas de pan",
  categoria: "navegacion",
  alias: ["breadcrumbs", "ruta", "miga", "navegacion", "hermanas"],
  estado: "aprobado",

  descripcion:
    "Conmutador de **vistas hermanas** dentro de una sección, no una ruta jerárquica. " +
    "Nunca se escriben a mano: `KT.util.crumbs` las genera con las rutas de SU módulo.",

  fuentes: [
    { tipo: "CSS", ruta: "css/shell.css" },
    { tipo: "JS", ruta: "js/core/util.js" },
    { tipo: "Ficha", ruta: "js/components/fichas/breadcrumbs.md" }
  ],
  assets: { css: ["css/base.css", "css/shell.css"], js: ["js/core/icons.js", "js/core/util.js"] },
  modulo: "proveedores",
  anchoPreview: true,

  variantes: [
    { id: "base", nombre: "Base", clase: "kui-surface--ancho",
      html:
'<div class="breadcrumbs">\n' +
'  <span class="crumb-wrap"><a class="crumb" href="#">Resumen</a></span>\n' +
'  <span class="crumb-sep">/</span>\n' +
'  <span class="crumb-wrap is-active"><span class="crumb is-active" aria-current="page">Operaciones</span></span>\n' +
'  <span class="crumb-sep">/</span>\n' +
'  <span class="crumb-wrap"><a class="crumb" href="#">Saldos</a></span>\n' +
'  <span class="crumb-sep">/</span>\n' +
'  <span class="crumb-wrap"><a class="crumb" href="#">Hallazgos</a></span>\n' +
'</div>' },
    { id: "generado", nombre: "Generado por JS", clase: "kui-surface--ancho",
      html: '<div class="breadcrumbs" id="kui-crumbs"></div>',
      init: function (surface) {
        var h = surface.querySelector("#kui-crumbs");
        if (!h || !window.KT || !KT.util) return;
        h.innerHTML = KT.util.crumbs([
          { id: "res", label: "Resumen", ruta: "proveedores/trazabilidad-relaciones" },
          { id: "ope", label: "Operaciones", ruta: "proveedores/trazabilidad-relaciones-operaciones" },
          { id: "sal", label: "Saldos", ruta: "proveedores/trazabilidad-relaciones-saldos" }
        ], "ope");
      },
      codigo: [
        { titulo: "HTML", txt: '<div class="breadcrumbs" id="crumbs"></div>' },
        { titulo: "JS", txt:
'// Las rutas son las de SU módulo: escritas a mano, el enlace termina\n' +
'// apuntando a otro módulo y saca al usuario de su sección.\n' +
'document.getElementById("crumbs").innerHTML = KT.util.crumbs([\n' +
'  { id: "res", label: "Resumen",     ruta: "proveedores/trazabilidad-relaciones" },\n' +
'  { id: "ope", label: "Operaciones", ruta: "proveedores/trazabilidad-relaciones-operaciones" },\n' +
'  { id: "sal", label: "Saldos",      ruta: "proveedores/trazabilidad-relaciones-saldos" }\n' +
'], "ope");' }
      ] },
    { id: "pin", nombre: "Con pin de favoritos", clase: "kui-surface--ancho",
      html:
'<!-- En la plataforma KT.util.crumbs cuelga a cada miga el pin de KTFav.pinHTML\n' +
'     (atributos data-fav-* abreviados aquí). Está a opacity 0: pasa el cursor\n' +
'     sobre una miga, o llega con el teclado, para verlo. -->\n' +
'<div class="breadcrumbs">\n' +
'  <span class="crumb-wrap"><a class="crumb" href="#">Resumen</a><span class="pin-btn" role="button" tabindex="0" data-fav-route="proveedores/trazabilidad-relaciones" data-fav-icon="star" data-fav-origen="crumb" aria-pressed="false" aria-label="Agregar a favoritos" data-tip="Agregar a favoritos" data-tip-always><i data-lucide="pin"></i></span></span>\n' +
'  <span class="crumb-sep">/</span>\n' +
'  <span class="crumb-wrap is-active"><span class="crumb is-active" aria-current="page">Operaciones</span><span class="pin-btn" role="button" tabindex="0" data-fav-route="proveedores/trazabilidad-relaciones-operaciones" data-fav-icon="star" data-fav-origen="crumb" aria-pressed="false" aria-label="Agregar a favoritos" data-tip="Agregar a favoritos" data-tip-always><i data-lucide="pin"></i></span></span>\n' +
'  <span class="crumb-sep">/</span>\n' +
'  <span class="crumb-wrap"><a class="crumb" href="#">Saldos</a><span class="pin-btn" role="button" tabindex="0" data-fav-route="proveedores/trazabilidad-relaciones-saldos" data-fav-icon="star" data-fav-origen="crumb" aria-pressed="false" aria-label="Agregar a favoritos" data-tip="Agregar a favoritos" data-tip-always><i data-lucide="pin"></i></span></span>\n' +
'</div>' },
    { id: "boton", nombre: "En un modal (button.crumb)", clase: "kui-surface--ancho",
      html:
'<!-- Conmutador interno de un modal (Panel de seguridad, SAT / STPS de REPSE):\n' +
'     no cambia de RUTA, así que va con <button> y sin el helper ni el pin. -->\n' +
'<nav class="breadcrumbs" aria-label="Certificaciones">\n' +
'  <button type="button" class="crumb is-active" aria-current="page">ISO/IEC 27001</button>\n' +
'  <span class="crumb-sep">/</span>\n' +
'  <button type="button" class="crumb">LFPDPPP</button>\n' +
'</nav>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div class="breadcrumbs">' +
'<span class="crumb-wrap"><a class="crumb" href="#">Resumen</a></span>' +
'<span class="crumb-sep">/</span>' +
'<span class="crumb-wrap is-active"><span class="crumb is-active" aria-current="page">Operaciones</span></span>' +
'<span class="crumb-sep">/</span>' +
'<span class="crumb-wrap"><a class="crumb" href="#">Saldos</a></span>' +
'</div>',
    partes: [
      { sel: ".breadcrumbs", tipo: "zona", lado: "izq", etiqueta: ".breadcrumbs",
        desc: "Fila con filete inferior y 20px de aire bajo él" },
      { sel: ".crumb:not(.is-active)", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".crumb",
        desc: "Inactiva es <a href>; en hover toma el color del módulo" },
      { sel: ".crumb.is-active", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".crumb.is-active",
        desc: "Activa es <span>: texto --accent del módulo y peso medio" },
      { sel: ".crumb-sep", tipo: "punto", lado: "der", ancla: "fin", etiqueta: ".crumb-sep",
        desc: "Barra en --color-gris-100" }
    ]
  },

  props: [
    { nombre: "breadcrumbs", tipo: "clase", def: "—",
      desc: "Fila contenedora, con filete inferior de 1px." },
    { nombre: "crumb", tipo: "clase", def: "—",
      desc: "Cada escalón. Inactiva es <code>&lt;a href&gt;</code>; activa es <code>&lt;span&gt;</code>." },
    { nombre: "crumb.is-active", tipo: "clase", def: "—",
      desc: "La actual: texto <code>--accent</code> del módulo, peso medio y <code>cursor: default</code>. La auditoría del 2026-10-12 la dejó solo en peso; el 2026-10-21 volvió a teñirse con el acento." },
    { nombre: "crumb-wrap", tipo: "clase", def: "—",
      desc: "Envoltorio de cada miga. No es cosmético: aloja el pin de favoritos, que no puede ir dentro de un <code>&lt;a&gt;</code>." },
    { nombre: "pin-btn", tipo: "clase", def: "—",
      desc: "Pin de favoritos de <code>KTFav.pinHTML</code> (20×20 en la miga, <code>--nav-pin</code>; en la activa toma el <code>--accent</code>). A <code>opacity: 0</code> hasta el hover del <code>.crumb-wrap</code> o su propio <code>:focus-visible</code>. Lo emite <code>KT.util.crumbs</code> solo si <code>KTFav</code> está cargado." },
    { nombre: "button.crumb", tipo: "clase", def: "—",
      desc: "Miga como <code>&lt;button&gt;</code> para un conmutador interno de modal que no cambia de ruta. <code>shell.css</code> le repone fondo, borde, tipo y tamaño (2026-11-06)." },
    { nombre: "crumb-sep", tipo: "clase", def: "—",
      desc: "Separador <code>/</code> en <code>--color-gris-100</code>." },
    { nombre: "aria-current", tipo: "aria", def: "—",
      desc: '<code>"page"</code> en la miga activa.' },
    { nombre: "KT.util.crumbs(items, activaId)", tipo: "opción JS", def: "—",
      desc: "Devuelve el HTML. <code>items</code> es <code>[{ id, label, ruta }]</code>; el helper es genérico y no conoce ninguna vista." }
  ]
});
