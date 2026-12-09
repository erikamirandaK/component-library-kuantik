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
    { id: "indicador", nombre: "Indicador vgd-kpi", clase: "kui-surface--ancho",
      html:
'<!-- Informa, no filtra. La rejilla reparte tres; `data-cols="4"`, cuatro.\n' +
'     Rejilla, h3, .v, .desglose y .hz-info viven en card.css desde el 2026-12-09. -->\n' +
'<div class="vgd-kpis" data-cols="4" style="margin:0">\n' +
'  <div class="vgd-kpi">\n' +
'    <h3><span class="hz-tit">Ingresos</span><i class="hz-info" data-lucide="info" data-tip="Total facturado del periodo."></i></h3>\n' +
'    <div class="v">$1,284,350.00</div>\n' +
'  </div>\n' +
'  <div class="vgd-kpi">\n' +
'    <h3>Facturas</h3>\n' +
'    <div class="v">128</div>\n' +
'    <div class="desglose"><span>PUE</span><span>96</span></div>\n' +
'  </div>\n' +
'  <div class="vgd-kpi" data-rojo>\n' +
'    <h3>Canceladas</h3>\n' +
'    <div class="v">4</div>\n' +
'  </div>\n' +
'  <div class="vgd-kpi">\n' +
'    <h3>Pagos</h3>\n' +
'    <div class="v">$912,400.00</div>\n' +
'  </div>\n' +
'</div>' },
    { id: "cabecera", nombre: "Tarjeta con cabecera", clase: "kui-surface--ancho",
      html:
'<!-- Cabecera teñida con --accent-100 del módulo; cuerpo con una cifra o con filas.\n' +
'     Subió de clientes.css a card.css el 2026-12-09. -->\n' +
'<div class="cbi-kpis">\n' +
'  <div class="cbi-kpi">\n' +
'    <div class="cbi-kpi__head">Total facturado</div>\n' +
'    <div class="cbi-kpi__body">$1,284,350.00</div>\n' +
'  </div>\n' +
'  <div class="cbi-kpi">\n' +
'    <div class="cbi-kpi__head">Por estatus</div>\n' +
'    <div class="cbi-kpi__body cbi-kpi__body--filas">\n' +
'      <div><span>Vigentes</span><b>124</b></div>\n' +
'      <div><span>Canceladas</span><b>4</b></div>\n' +
'    </div>\n' +
'  </div>\n' +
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
      desc: "Indicador que informa y no filtra: delineada en <code>--color-azul</code>, título <code>h3</code> con ⓘ, valor <code>.v</code> y desglose opcional <code>.desglose</code>; <code>[data-rojo]</code> pinta borde, título y valor en rojo." },
    { nombre: "vgd-kpis", tipo: "clase", def: "—",
      desc: "Rejilla de indicadores: tres columnas; <code>data-cols=\"4\"</code>, cuatro." },
    { nombre: "hz-info", tipo: "clase", def: "—",
      desc: "El ⓘ de 13px en <code>--color-gris-suave</code> con <code>cursor: help</code>; con él, el título pasa a flex centrado (<code>:has()</code>)." },
    { nombre: "cbi-kpi", tipo: "clase", def: "—",
      desc: "Tarjeta con cabecera: blanca con sombra y radio <code>--radius-6</code>; <code>__head</code> en <code>--accent-100</code> (28px, negrita), <code>__body</code> con una cifra o <code>__body--filas</code> con filas rótulo / valor." },
    { nombre: "cbi-kpis", tipo: "clase", def: "—",
      desc: "Rejilla de tarjetas con cabecera en dos columnas; <code>cbi-kpis--3</code>, tres." },
    { nombre: "aria-pressed", tipo: "aria", def: "—",
      desc: "En las tarjetas que actúan como filtro, marca la seleccionada y dispara el tinte." },
    { nombre: "tabla-hz · tabla-k · tabla-erp · grp-tabla", tipo: "clase", def: "—",
      desc: "Tablas cuyas filas son cards: <code>border-collapse: separate</code> y la sombra en el <code>&lt;tr&gt;</code>." },
    { nombre: "data-tono", tipo: "data", def: "—",
      desc: "Solo en <code>.bk-saldo</code>: cambia la banda lateral de verde a rojo." }
  ]
});
