/* ============================================================================
   TARJETA — `.kcard`
   Fuente: css/components/card.css · Ficha: js/components/fichas/card.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "tarjeta",
  nombre: "Tarjeta",
  categoria: "datos",
  alias: ["card", "kcard", "panel", "ficha", "contenedor"],
  estado: "aprobado",

  descripcion:
    "El patrón de superficie de la plataforma: blanco, **sin borde**, radio medio y " +
    "sombra. La silueta la da la sombra, no un borde — y de ahí sale también la fila-card de la tabla.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/card.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/card.md" }
  ],
  assets: { css: ["css/base.css", "css/components/card.css"], js: [] },
  modulo: "fiscal",
  anchoPreview: true,

  variantes: [
    { id: "base", nombre: "Base", clase: "kui-surface--ancho",
      html:
'<div class="kcard">\n' +
'  <h3 style="margin:0 0 8px;font-size:16px">Facturas emitidas</h3>\n' +
'  <p style="margin:0;color:var(--color-gris)">El padding canónico es 16px vertical y 20px horizontal.</p>\n' +
'</div>' },
    { id: "delineada", nombre: "Delineada", clase: "kui-surface--ancho",
      html:
'<!-- Excepción declarada: en Trazabilidad y Hallazgos los frames dibujan la\n' +
'     tarjeta con borde completo y SIN sombra. -->\n' +
'<div class="vgd-card">\n' +
'  <b>Operaciones del periodo</b>\n' +
'  <p style="margin:4px 0 0;color:var(--color-gris)">Borde de 1px, sin sombra.</p>\n' +
'</div>' },
    { id: "acento", nombre: "Borde de acento", clase: "kui-surface--ancho",
      html:
'<!-- `.hz-card` toma el borde del tono de tabla del módulo activo. -->\n' +
'<div class="hz-card">\n' +
'  <b>Hallazgos</b>\n' +
'  <p style="margin:4px 0 0;color:var(--color-gris)">Seleccionada se rellena al 10% de ese tono.</p>\n' +
'</div>\n' +
'<div class="hz-card" aria-pressed="true" style="margin-top:12px">\n' +
'  <b>Hallazgos · seleccionada</b>\n' +
'</div>' },
    { id: "filas", nombre: "Filas-card", clase: "kui-surface--ancho",
      html:
'<!-- El mismo patrón aplicado a una tabla: la sombra va en el <tr>, nunca\n' +
'     en el <td>, o dejaría costuras entre columnas. -->\n' +
'<table class="tabla-hz" style="width:100%">\n' +
'  <tbody>\n' +
'    <tr><td style="padding:12px 16px">A-104821</td><td style="padding:12px 16px">Kuantik Data Jump</td></tr>\n' +
'    <tr><td style="padding:12px 16px">A-104822</td><td style="padding:12px 16px">Manufacturas Bajío</td></tr>\n' +
'  </tbody>\n' +
'</table>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div class="kcard"><b>Facturas emitidas</b>' +
'<p style="margin:4px 0 0;color:var(--color-gris)">Contenido de la tarjeta.</p></div>',
    partes: [
      { sel: ".kcard", tipo: "zona", lado: "izq", etiqueta: ".kcard",
        desc: "Blanco, border:0, radio --radius-md" },
      { sel: ".kcard", tipo: "punto", lado: "izq", ancla: "inicio", dy: -14, etiqueta: "--shadow-md",
        desc: "La silueta la da la sombra, no un borde" },
      { sel: ".kcard b", tipo: "punto", lado: "der", etiqueta: "contenido",
        desc: "La hoja de la vista declara solo su maqueta interna" },
      { sel: ".kcard", tipo: "punto", lado: "der", ancla: "fin", dy: 14, etiqueta: "padding 16/20",
        desc: "Familia canónica; existen la densa (12/16) y la de a sangre (0)" }
    ]
  },

  props: [
    { nombre: "kcard", tipo: "clase", def: "—",
      desc: "Tarjeta base: <code>--color-blanco</code>, <code>border: 0</code>, <code>--radius-md</code>, <code>--shadow-md</code>." },
    { nombre: "vgd-card", tipo: "clase", def: "—",
      desc: "Variante <b>delineada</b>: borde de 1px y sin sombra. Excepción declarada para Trazabilidad y Hallazgos." },
    { nombre: "hz-card", tipo: "clase", def: "—",
      desc: "Delineada con el tono de tabla del módulo. Con <code>aria-pressed=\"true\"</code> se rellena al 10%." },
    { nombre: "vgd-kpi", tipo: "clase", def: "—",
      desc: "Delineada en <code>--color-azul</code>; <code>[data-rojo]</code> cambia el borde a rojo." },
    { nombre: "aria-pressed", tipo: "aria", def: "—",
      desc: "En las tarjetas que actúan como filtro, marca la seleccionada y dispara el tinte." },
    { nombre: "tabla-hz · tabla-k · tabla-erp · grp-tabla", tipo: "clase", def: "—",
      desc: "Tablas cuyas filas son cards: <code>border-collapse: separate</code> y la sombra en el <code>&lt;tr&gt;</code>." },
    { nombre: "data-tono", tipo: "data", def: "—",
      desc: "Solo en <code>.bk-saldo</code>: cambia la banda lateral de verde a rojo." }
  ]
});
