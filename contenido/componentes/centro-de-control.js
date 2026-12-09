/* ============================================================================
   CENTRO DE CONTROL — `.floating-actions` / `.fab` · KTPastilla
   Fuentes: js/components/pastilla.js · css/shell.css · css/components/drawer.css
   Ficha: js/components/fichas/centro-de-control.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "centro-de-control",
  nombre: "Centro de control",
  categoria: "acciones",
  alias: ["pastilla", "fab", "floating actions", "acciones flotantes", "control center"],
  estado: "aprobado",

  descripcion:
    "La pastilla naranja montada sobre el borde derecho del panel: las acciones de la " +
    "vista. **Lo que abre es un drawer, nunca un modal** (R-2), y cada vista declara las suyas.",

  fuentes: [
    { tipo: "JS", ruta: "js/components/pastilla.js" },
    { tipo: "CSS", ruta: "css/shell.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/centro-de-control.md" }
  ],
  assets: { css: ["css/base.css", "css/shell.css", "css/components/drawer.css"], js: ["js/core/icons.js", "js/core/util.js", "js/components/pastilla.js"] },
  modulo: "fiscal",
  anchoPreview: true,

  /* La tarjeta del listado mide 190px: el marco del preview no cabe. */
  miniatura: {
    clase: "kui-surface--ancho",
    html:
'<div class="kui-marco" style="height:148px">' +
'<div class="kui-marco__panel">' +
'<div class="floating-actions" role="toolbar" aria-label="Centro de control">' +
'<button type="button" class="fab" aria-label="Solicitar"><i data-lucide="file-down"></i></button>' +
'<span class="fab-divisor"></span>' +
'<button type="button" class="fab" aria-label="Compartir"><i data-lucide="share-2"></i></button>' +
'<span class="fab-divisor"></span>' +
'<button type="button" class="fab" aria-label="Descargar"><i data-lucide="download"></i></button>' +
'</div></div></div>'
  },

  variantes: [
    { id: "reposo", nombre: "En reposo", clase: "kui-surface--ancho",
      html:
'<!-- 40px de ancho: las etiquetas se expanden al pasar el mouse POR LA\n' +
'     PASTILLA, no por cada acción. -->\n' +
'<div class="kui-marco" style="height:280px">\n' +
'  <div class="kui-marco__panel">\n' +
'    <div class="kui-marco__contenido">Pasa el mouse sobre la pastilla →</div>\n' +
'    <div id="kui-cc-1"></div>\n' +
'  </div>\n' +
'</div>',
      init: function (s) {
        var h = s.querySelector("#kui-cc-1");
        if (h && window.KTPastilla) {
          KTPastilla.montar(h.parentNode, [
            { icon: "file-down", label: "Solicitar reporte" },
            { icon: "share-2", label: "Compartir facturas" },
            { icon: "download", label: "Descargar XML" }
          ]);
          h.remove();
        }
      },
      codigo: [
        { titulo: "JS", txt:
'// Lo normal es declararlas desde la vista; el shell monta la pastilla.\n' +
'KTShell.setActions([\n' +
'  { icon: "file-down", label: "Solicitar reporte", onClick: abrirReporte },\n' +
'  { icon: "share-2",   label: "Compartir facturas", onClick: abrirCompartir },\n' +
'  { icon: "download",  label: "Descargar XML",      onClick: descargar }\n' +
']);\n' +
'\n' +
'// setActions([]) LIMPIA la pastilla de la vista anterior.\n' +
'// Una vista que no lo llama hereda los fabs de la anterior.' }
      ] },
    { id: "activa", nombre: "Con drawer abierto", clase: "kui-surface--ancho",
      html:
'<!-- Con el drawer abierto, la pastilla se desplaza a su borde, estrena un\n' +
'     chevron de cierre y resalta la acción activa. -->\n' +
'<div class="kui-marco" style="height:300px">\n' +
'  <div class="kui-marco__panel">\n' +
'    <aside class="kdrawer open" role="dialog" aria-label="Solicitar reporte" style="--kdrawer-w:300px">\n' +
'      <div class="kdrawer__head"><i data-lucide="file-down"></i><b>Solicitar reporte</b></div>\n' +
'      <div class="kdrawer__body" style="color:var(--color-gris-suave)">…</div>\n' +
'    </aside>\n' +
'    <div class="floating-actions" role="toolbar" aria-label="Centro de control" style="right:300px">\n' +
'      <button type="button" class="fab fab--cerrar-drawer" aria-label="Cerrar panel"><i data-lucide="chevron-right"></i></button>\n' +
'      <span class="fab-divisor"></span>\n' +
'      <button type="button" class="fab is-drawer-active" aria-label="Solicitar reporte"><i data-lucide="file-down"></i><span class="fab-label">Solicitar reporte</span></button>\n' +
'      <span class="fab-divisor"></span>\n' +
'      <button type="button" class="fab" aria-label="Descargar XML"><i data-lucide="download"></i><span class="fab-label">Descargar XML</span></button>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>' },
    { id: "una", nombre: "Una sola acción", clase: "kui-surface--ancho",
      html:
'<div class="kui-marco" style="height:240px">\n' +
'  <div class="kui-marco__panel">\n' +
'    <div class="floating-actions" role="toolbar" aria-label="Centro de control">\n' +
'      <button type="button" class="fab" aria-label="Conciliar"><i data-lucide="link"></i><span class="fab-label">Conciliar</span></button>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div class="kui-marco" style="height:280px"><div class="kui-marco__panel">' +
'<div class="floating-actions" role="toolbar" aria-label="Centro de control">' +
'<button type="button" class="fab" aria-label="Solicitar reporte"><i data-lucide="file-down"></i><span class="fab-label">Solicitar</span></button>' +
'<span class="fab-divisor"></span>' +
'<button type="button" class="fab" aria-label="Descargar"><i data-lucide="download"></i><span class="fab-label">Descargar</span></button>' +
'</div></div></div>',
    partes: [
      { sel: ".floating-actions", tipo: "zona", lado: "der", etiqueta: ".floating-actions",
        desc: "Naranja-300 con borde blanco de 2px; radio solo a la izquierda" },
      { sel: ".fab", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".fab",
        desc: "40px de alto; ícono de 20 y padding de 10" },
      { sel: ".fab-divisor", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".fab-divisor",
        desc: "Línea blanca al 55%, 16px de ancho" },
      /* `.fab-label` mide 0 de ancho en reposo —esa ES su definición—, así que
         la anotación se ancla al `.fab` que lo contiene en vez de a una caja
         sin ancho a la que no se puede apuntar. */
      { sel: ".fab:last-of-type", tipo: "punto", lado: "izq", ancla: "inicio", dx: 6, etiqueta: ".fab-label",
        desc: "max-width 0 en reposo → 280px al pasar el mouse por el CONTENEDOR" }
    ]
  },

  props: [
    { nombre: "acciones[].icon", tipo: "opción JS", def: "—",
      desc: "Nombre del ícono Lucide. Es lo único que se ve con la pastilla en reposo." },
    { nombre: "acciones[].label", tipo: "opción JS", def: "—",
      desc: "Etiqueta que se expande en hover. También es el <code>aria-label</code> del botón." },
    { nombre: "acciones[].onClick(btn)", tipo: "evento", def: "—",
      desc: "Qué abre la acción. Por R-2, un <b>drawer</b>." },
    { nombre: "acciones[].id", tipo: "opción JS", def: "—",
      desc: "Id del botón, para referenciarlo desde la vista." },
    { nombre: "KTShell.setActions(acciones)", tipo: "opción JS", def: "—",
      desc: "La vía normal. <b>Se declara SIEMPRE</b>, aunque sea vacío: <code>setActions([])</code> limpia la pastilla de la vista anterior." },
    { nombre: "KTPastilla.montar(host, acciones, o)", tipo: "opción JS", def: "—",
      desc: "Monta la pastilla en otro host (modales de expediente). Devuelve <code>{ el, destruir() }</code>." },
    { nombre: "KTPastilla.html(acciones, o)", tipo: "opción JS", def: "—",
      desc: "Solo el markup, sin cablear." },
    { nombre: "floating-actions", tipo: "clase", def: "—",
      desc: "Contenedor. <code>position: absolute</code> en <code>.panel</code>, z 130: por encima de modal y backdrop." },
    { nombre: "fab.is-drawer-active", tipo: "clase", def: "—",
      desc: "Acción cuyo drawer está abierto. La pone y la quita <code>KTDrawer</code>." },
    { nombre: "fab.is-flow-active", tipo: "clase", def: "—",
      desc: "Equivalente para un modal abierto desde la pastilla." },
    { nombre: "role", tipo: "aria", def: '"toolbar"',
      desc: "Con <code>aria-label=\"Centro de control\"</code>." },
    { nombre: "hidden", tipo: "atributo", def: "—",
      desc: "Oculta la pastilla entera. Es lo que hace <code>setActions([])</code>." }
  ]
});
