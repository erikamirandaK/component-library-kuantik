/* ============================================================================
   TARJETA — `.kcard`
   Fuente: css/components/card.css · Ficha: js/components/fichas/card.md
   La tipografía interior de `.hz-card` (h3, .monto, .n) y la rejilla base de
   `.hz-resumen` viven todavía en css/views/home.css; el producto carga esa
   hoja en todas sus vistas, así que el preview también.
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "tarjeta",
  nombre: "Tarjeta",
  categoria: "datos",
  alias: ["card", "kcard", "panel", "ficha", "contenedor", "kpi", "indicador", "hz-card"],
  estado: "aprobado",

  descripcion:
    "El patrón de superficie de la plataforma: blanco, **sin borde**, radio medio y " +
    "sombra. La silueta la da la sombra, no un borde — y de ahí sale también la fila-card de la tabla.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/card.css" },
    { tipo: "CSS", ruta: "css/views/home.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/card.md" }
  ],
  /* Mismo orden que plataforma.html. `cargando.css` entra por el estado de carga
     de la tarjeta con ícono (`KTCargando.puntos()` en la cifra) y `home.css` por el
     interior de `.hz-card` y la rejilla base de `.hz-resumen`. */
  assets: { css: ["css/base.css", "css/components/card.css", "css/components/cargando.css", "css/views/home.css"], js: [] },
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
    { id: "acento", nombre: "Tarjeta que filtra", clase: "kui-surface--ancho",
      html:
'<!-- `.hz-card` filtra lo de abajo: botón con aria-pressed y siempre una elegida.\n' +
'     Borde del tono de tabla del módulo; la elegida se rellena al 10% de ese tono.\n' +
'     Título en .hz-tit con su ⓘ centrado; la vista dice cuántas son con data-cols. -->\n' +
'<div class="hz-resumen" data-cols="3" style="margin:0">\n' +
'  <button type="button" class="hz-card" aria-pressed="true">\n' +
'    <h3><span class="hz-tit" data-tip="Emitidas">Emitidas</span><i class="hz-info" data-lucide="info" data-tip="Facturas emitidas en el periodo consultado." data-tip-always></i></h3>\n' +
'    <div class="monto">$1,284,350.00</div>\n' +
'    <div class="n"><span>No. CFDI</span><span>128</span></div>\n' +
'  </button>\n' +
'  <button type="button" class="hz-card" aria-pressed="false">\n' +
'    <h3><span class="hz-tit" data-tip="Recibidas">Recibidas</span></h3>\n' +
'    <div class="monto">$912,400.00</div>\n' +
'    <div class="n"><span>No. CFDI</span><span>96</span></div>\n' +
'  </button>\n' +
'  <button type="button" class="hz-card" aria-pressed="false">\n' +
'    <h3><span class="hz-tit" data-tip="Canceladas">Canceladas</span></h3>\n' +
'    <div class="monto">$48,200.00</div>\n' +
'    <div class="n"><span>No. CFDI</span><span>4</span></div>\n' +
'  </button>\n' +
'</div>' },
    { id: "icono", nombre: "Con ícono", clase: "kui-surface--ancho",
      html:
'<!-- Estándar de tarjeta con ícono (BI › REP): solo donde las tarjetas son ESTADOS.\n' +
'     El tono lo declara el círculo (.kcard-ico--ok | --ambar | --error; sin modificador,\n' +
'     universo en ultramar) y la tarjeta lo toma con :has(): contorno y cifra en el tono,\n' +
'     la elegida rellena con el tono diluido y el círculo en blanco. -->\n' +
'<div class="hz-resumen" data-cols="3" style="margin:0">\n' +
'  <button type="button" class="hz-card hz-card--ico" aria-pressed="true">\n' +
'    <span class="kcard-ico kcard-ico--ok" aria-hidden="true"><i data-lucide="file-check"></i></span>\n' +
'    <h3><span class="hz-tit" data-tip="REP emitidos">REP emitidos</span><i class="hz-info" data-lucide="info" data-tip="Complementos de pago emitidos en el periodo consultado; el importe suma solo los vigentes. Consulta los REP y sus facturas relacionadas." data-tip-always></i></h3>\n' +
'    <div class="monto">$1,284,350.00</div>\n' +
'    <div class="n"><span>No. REP</span><span>42</span></div>\n' +
'  </button>\n' +
'  <button type="button" class="hz-card hz-card--ico" aria-pressed="false">\n' +
'    <span class="kcard-ico kcard-ico--ambar" aria-hidden="true"><i data-lucide="clock"></i></span>\n' +
'    <h3><span class="hz-tit" data-tip="Pendientes de emitir">Pendientes de emitir</span><i class="hz-info" data-lucide="info" data-tip="Cobros de tu estado de cuenta en el periodo que no tienen un complemento de pago vigente. Revisa los cobros y emite los REP que correspondan." data-tip-always></i></h3>\n' +
'    <div class="monto">$4,500.00</div>\n' +
'    <div class="n"><span>No. movimientos</span><span>1</span></div>\n' +
'  </button>\n' +
'  <button type="button" class="hz-card hz-card--ico" aria-pressed="false">\n' +
'    <span class="kcard-ico kcard-ico--error" aria-hidden="true"><i data-lucide="file-x"></i></span>\n' +
'    <h3><span class="hz-tit" data-tip="Por revisar">Por revisar</span><i class="hz-info" data-lucide="info" data-tip="Complementos de pago cancelados en el periodo que no tienen un REP vigente que los sustituya. Identifica la incidencia y emite el sustituto." data-tip-always></i></h3>\n' +
'    <div class="monto">$0.00</div>\n' +
'    <div class="n"><span>No. REP</span><span>0</span></div>\n' +
'  </button>\n' +
'</div>' },
    { id: "icono-estados", nombre: "Con ícono · estados", clase: "kui-surface--ancho",
      html:
'<!-- Cargando: aria-busy y los puntos de KTCargando en la cifra (no se puede elegir).\n' +
'     Apagada: .is-off, sin fuente de datos pero ELEGIBLE; aria-describedby apunta al\n' +
'     texto de la vista que explica por qué. Informativa: un <div>, no filtra. -->\n' +
'<div class="hz-resumen" data-cols="3" style="margin:0">\n' +
'  <button type="button" class="hz-card hz-card--ico" aria-pressed="false" aria-busy="true">\n' +
'    <span class="kcard-ico kcard-ico--ok" aria-hidden="true"><i data-lucide="file-check"></i></span>\n' +
'    <h3><span class="hz-tit" data-tip="REP emitidos">REP emitidos</span></h3>\n' +
'    <div class="monto"><span class="kcargando" role="status" aria-label="Recuperando información..."><i class="kcargando__punto"></i><i class="kcargando__punto"></i><i class="kcargando__punto"></i></span></div>\n' +
'    <div class="n"><span>No. REP</span><span>—</span></div>\n' +
'  </button>\n' +
'  <button type="button" class="hz-card hz-card--ico is-off" aria-pressed="false" aria-describedby="rep-banco-txt">\n' +
'    <span class="kcard-ico kcard-ico--ambar" aria-hidden="true"><i data-lucide="clock"></i></span>\n' +
'    <h3><span class="hz-tit" data-tip="Pendientes de emitir">Pendientes de emitir</span></h3>\n' +
'    <div class="monto">—</div>\n' +
'    <div class="n"><span>No. movimientos</span><span>—</span></div>\n' +
'  </button>\n' +
'  <div class="hz-card hz-card--ico">\n' +
'    <span class="kcard-ico" aria-hidden="true"><i data-lucide="layers"></i></span>\n' +
'    <h3><span class="hz-tit" data-tip="Total operaciones">Total operaciones</span></h3>\n' +
'    <div class="monto">$2,196,750.00</div>\n' +
'    <div class="n"><span>No. operaciones</span><span>186</span></div>\n' +
'  </div>\n' +
'</div>' },
    { id: "desglose", nombre: "Con desglose", clase: "kui-surface--ancho",
      html:
'<!-- `.fp-kpi`: una cifra con su desglose (renglones «concepto · importe»). Las que\n' +
'     filtran son botones (`--btn`, `.is-sel` la elegida); el total es un <div>.\n' +
'     Validación de relaciones › Saldos e IVA › Base flujo. -->\n' +
'<div class="fp-kpis" style="margin:0">\n' +
'  <button type="button" class="fp-kpi fp-kpi--btn is-sel" aria-pressed="true">\n' +
'    <span class="fp-kpi__label">PPD vigentes</span>\n' +
'    <span class="fp-kpi__monto">$845,200.00</span>\n' +
'    <span class="fp-kpi__sep" aria-hidden="true"></span>\n' +
'    <span class="fp-kpi__filas"><div><span>No. CFDI</span><span class="num">64</span></div></span>\n' +
'  </button>\n' +
'  <button type="button" class="fp-kpi fp-kpi--btn" aria-pressed="false">\n' +
'    <span class="fp-kpi__label">PUE vigentes</span>\n' +
'    <span class="fp-kpi__monto">$439,150.00</span>\n' +
'    <span class="fp-kpi__sep" aria-hidden="true"></span>\n' +
'    <span class="fp-kpi__filas"><div><span>No. CFDI</span><span class="num">58</span></div></span>\n' +
'  </button>\n' +
'  <div class="fp-kpi" data-info>\n' +
'    <span class="fp-kpi__label">Ingresos totales vigentes</span>\n' +
'    <span class="fp-kpi__monto">$1,284,350.00</span>\n' +
'  </div>\n' +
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
    { nombre: "hz-card", tipo: "clase", def: "—",
      desc: "La tarjeta que <b>filtra</b>: delineada con el tono de tabla del módulo; con <code>aria-pressed=\"true\"</code> se rellena al 10%. Anatomía: <code>h3</code> (título) · <code>.monto</code> (cifra) · <code>.n</code> (divisor y detalle)." },
    { nombre: "hz-resumen[data-cols]", tipo: "data", def: "4",
      desc: "Rejilla de tarjetas que filtran. La vista dice cuántas son y el componente las reparte: <b>hasta seis en una fila; desde siete, en dos filas parejas</b> (7 → 4 + 3 … 12 → 6 + 6). Sin <code>data-cols</code>, cuatro." },
    { nombre: "hz-tit", tipo: "clase", def: "—",
      desc: "Envuelve el texto del título cuando lleva ⓘ: título y ⓘ comparten renglón, centrados; si no cabe se recorta el texto (con el completo en <code>data-tip</code>) y el ⓘ se queda. Vale para <code>hz-card</code>, <code>vgd-kpi</code> y <code>fp-kpi</code>." },
    { nombre: "hz-card--ico", tipo: "clase", def: "—",
      desc: "Tarjeta con ícono: el círculo a la izquierda del título y la cifra; contorno y cifra en el tono que declara el círculo (<code>--kc-tono</code>), la elegida rellena con el tono diluido (<code>--kc-tinte</code>) y <code>--shadow-md</code>. Solo donde las tarjetas son <b>estados</b>. Como <code>&lt;div&gt;</code> es <b>informativa</b>: contorno gris, fondo gris claro y cifra en el color de texto." },
    { nombre: "kcard-ico", tipo: "clase", def: "—",
      desc: "Círculo de 40px con el ícono Lucide de 20px y <code>aria-hidden</code>. Sin modificador es el universo (ultramar sobre gris); <code>--ok</code> verde · <code>--ambar</code> naranja · <code>--error</code> rojo. En la tarjeta rellena va en blanco." },
    { nombre: "is-off", tipo: "clase", def: "—",
      desc: "En <code>hz-card</code>: <b>apagada pero elegible</b> (sin fuente de datos). Contorno neutro y cifras en <code>--color-gris-disabled</code>; al elegirla, la vista explica por qué y cómo conseguir los datos. Se prefiere a <code>disabled</code>. Pendiente de OK en el prototipo." },
    { nombre: "aria-busy", tipo: "aria", def: "—",
      desc: "En <code>hz-card--ico</code>: cargando. La cifra lleva <code>KTCargando.puntos()</code>, su fila mide lo mismo que con valor y la tarjeta no se puede elegir. Si la consulta falla, cifra y detalle en «—»." },
    { nombre: "disabled", tipo: "atributo", def: "false",
      desc: "En <code>hz-card--ico</code>: no elegible y sin nada que explicar. Todo en gris, sin hover ni sombra." },
    { nombre: "fp-kpi", tipo: "clase", def: "—",
      desc: "Tarjeta con <b>desglose</b>: <code>__label</code> · <code>__monto</code> (<code>--rojo</code> tiñe cifra y borde) · <code>__sep</code> · <code>__filas</code> (renglones «concepto · importe»). Dentro de <code>.fp-kpis</code> (tres columnas). Pendiente de OK en el prototipo." },
    { nombre: "fp-kpi--btn · is-sel", tipo: "clase", def: "—",
      desc: "La <code>fp-kpi</code> que filtra: hover en <code>--color-superficie-50</code>; la elegida, <code>--accent-100</code> con borde <code>--accent</code>. Pendiente de OK en el prototipo." },
    { nombre: "vgd-card", tipo: "clase", def: "—",
      desc: "Variante <b>delineada</b>: borde de 1px y sin sombra. Excepción declarada para Trazabilidad y Hallazgos." },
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
