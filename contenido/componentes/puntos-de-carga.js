/* ============================================================================
   PUNTOS DE CARGA — `.kcargando` · KTCargando.puntos()
   Fuentes: css/components/cargando.css · js/components/cargando.js
   Ficha: js/components/fichas/cargando.md
   Nació el 2026-11-17 con los ajustes de Fiscal › IVA › Base flujo contra
   preprod (IVA-008). El markup de las variantes es exactamente el que emite
   `KTCargando.puntos()`; «Ver código» muestra además la llamada.
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "puntos-de-carga",
  nombre: "Puntos de carga",
  categoria: "retroalimentacion",
  alias: ["loader", "cargando", "spinner", "puntos", "loading", "kcargando", "espera"],
  estado: "aprobado",

  descripcion:
    "Tres puntos que laten en el color del módulo **en el lugar de una cifra** mientras su consulta corre. " +
    "Solo para un valor: el bloque de una tabla o una gráfica usa la variante compacta de `Estado de proceso`.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/cargando.css" },
    { tipo: "JS", ruta: "js/components/cargando.js" },
    { tipo: "Ficha", ruta: "js/components/fichas/cargando.md" }
  ],
  assets: {
    css: ["css/base.css", "css/components/card.css", "css/components/franjas.css", "css/components/cargando.css"],
    js: []
  },
  modulo: "fiscal",

  variantes: [
    { id: "solo", nombre: "Solo", clase: "kui-surface--fila",
      html:
'<span class="kcargando" role="status" aria-label="Recuperando información...">\n' +
'  <i class="kcargando__punto"></i><i class="kcargando__punto"></i><i class="kcargando__punto"></i>\n' +
'</span>',
      codigo: [
        { titulo: "JS", txt:
'// Devuelve el markup; quien lo pinta lo sustituye por la cifra cuando llega.\n' +
'celda.innerHTML = KTCargando.puntos();\n' +
'// etiqueta para lector de pantalla (por omisión «Recuperando información...»)\n' +
'celda.innerHTML = KTCargando.puntos("Recuperando resultados...");' },
        { titulo: "HTML que emite", txt:
'<span class="kcargando" role="status" aria-label="Recuperando información...">\n' +
'  <i class="kcargando__punto"></i><i class="kcargando__punto"></i><i class="kcargando__punto"></i>\n' +
'</span>' }
      ] },
    { id: "tarjetas", nombre: "En tarjetas KPI", clase: "kui-surface--ancho",
      html:
'<!-- Fiscal › IVA › Base flujo mientras corre la consulta (IVA-008): TODOS los\n' +
'     valores de la tarjeta van con puntos, nunca cifras viejas mezcladas. -->\n' +
'<div class="fp-kpis" style="margin:0">\n' +
'  <button type="button" class="fp-kpi fp-kpi--btn" data-kpi="tras">\n' +
'    <span class="fp-kpi__label">IVA trasladado</span>\n' +
'    <span class="fp-kpi__monto"><span class="kcargando" role="status" aria-label="Recuperando información..."><i class="kcargando__punto"></i><i class="kcargando__punto"></i><i class="kcargando__punto"></i></span></span>\n' +
'    <span class="fp-kpi__sep" aria-hidden="true"></span>\n' +
'    <span class="fp-kpi__filas">\n' +
'      <div><span>IVA retenido</span><span><span class="kcargando" role="status" aria-label="Recuperando información..."><i class="kcargando__punto"></i><i class="kcargando__punto"></i><i class="kcargando__punto"></i></span></span></div>\n' +
'    </span>\n' +
'  </button>\n' +
'  <button type="button" class="fp-kpi fp-kpi--btn" data-kpi="acred">\n' +
'    <span class="fp-kpi__label">IVA acreditable</span>\n' +
'    <span class="fp-kpi__monto"><span class="kcargando" role="status" aria-label="Recuperando información..."><i class="kcargando__punto"></i><i class="kcargando__punto"></i><i class="kcargando__punto"></i></span></span>\n' +
'    <span class="fp-kpi__sep" aria-hidden="true"></span>\n' +
'    <span class="fp-kpi__filas">\n' +
'      <div><span>IVA retenido</span><span><span class="kcargando" role="status" aria-label="Recuperando información..."><i class="kcargando__punto"></i><i class="kcargando__punto"></i><i class="kcargando__punto"></i></span></span></div>\n' +
'      <div><span>IVA retenido enterado</span><span><span class="kcargando" role="status" aria-label="Recuperando información..."><i class="kcargando__punto"></i><i class="kcargando__punto"></i><i class="kcargando__punto"></i></span></span></div>\n' +
'    </span>\n' +
'  </button>\n' +
'  <button type="button" class="fp-kpi fp-kpi--btn" data-kpi="dif">\n' +
'    <span class="fp-kpi__label">IVA a cargo</span>\n' +
'    <span class="fp-kpi__monto fp-kpi__monto--rojo"><span class="kcargando" role="status" aria-label="Recuperando información..."><i class="kcargando__punto"></i><i class="kcargando__punto"></i><i class="kcargando__punto"></i></span></span>\n' +
'  </button>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'// fiscal-iva.js · cada cifra de las tarjetas pasa por aquí\n' +
'function monto(v) {\n' +
'  return st.cargando ? KTCargando.puntos() : KT.util.money(v);\n' +
'}' }
      ] },
    { id: "franja", nombre: "En la franja de resultados", clase: "kui-surface--ancho",
      html:
'<!-- Fiscal › Validaciones Anexo 20: el conteo de «Resultados encontrados»\n' +
'     espera con puntos mientras carga la consulta. -->\n' +
'<div class="fp-res-strip">\n' +
'  <span class="fp-strip">Resultados encontrados:&nbsp; <b id="fpv-res-n"><span class="kcargando" role="status" aria-label="Recuperando resultados..."><i class="kcargando__punto"></i><i class="kcargando__punto"></i><i class="kcargando__punto"></i></span></b></span>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'// fiscal-validaciones.js\n' +
'resN.innerHTML = KTCargando.puntos("Recuperando resultados...");\n' +
'// …cuando llegan los datos\n' +
'resN.textContent = filas.length;' }
      ] }
  ],

  anatomia: {
    clase: "kui-surface--fila",
    html:
'<div class="fp-kpi" style="width:260px">' +
'<span class="fp-kpi__label">IVA trasladado</span>' +
'<span class="fp-kpi__monto"><span class="kcargando" role="status" aria-label="Recuperando información...">' +
'<i class="kcargando__punto"></i><i class="kcargando__punto"></i><i class="kcargando__punto"></i></span></span>' +
'<span class="fp-kpi__sep" aria-hidden="true"></span>' +
'<span class="fp-kpi__filas"><div><span>IVA retenido</span><span>' +
'<span class="kcargando" role="status" aria-label="Recuperando información...">' +
'<i class="kcargando__punto"></i><i class="kcargando__punto"></i><i class="kcargando__punto"></i></span>' +
'</span></div></span>' +
'</div>',
    partes: [
      { sel: ".fp-kpi__monto .kcargando", tipo: "zona", lado: "izq", etiqueta: ".kcargando",
        desc: "inline-flex del alto de una línea --leading-xl: la tarjeta no salta al volver la cifra" },
      { sel: ".fp-kpi__monto .kcargando__punto", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kcargando__punto",
        desc: "8px (--space-2), --radius-full, en --accent (--color-primary de respaldo)" },
      { sel: ".fp-kpi__monto .kcargando__punto:nth-child(3)", tipo: "punto", lado: "der", ancla: "centro", etiqueta: "gap --space-1",
        desc: "Laten en secuencia: 1.2 s, desfase de 0.15 s por punto" },
      { sel: ".fp-kpi__filas .kcargando", tipo: "punto", lado: "der", ancla: "fin", etiqueta: 'role="status"',
        desc: "Todos los valores de la tarjeta esperan a la vez; el lector anuncia «Recuperando información...»" }
    ]
  },

  props: [
    { nombre: "KTCargando.puntos(etiqueta?)", tipo: "opción JS", def: "—",
      desc: "Devuelve el markup de los tres puntos. Es la única API: quien lo pinta lo sustituye por la cifra cuando el dato llega." },
    { nombre: "etiqueta", tipo: "opción JS", def: '"Recuperando información..."',
      desc: "Texto para lector de pantalla; va escapado en <code>aria-label</code>. Anexo 20 pasa <code>\"Recuperando resultados...\"</code>." },
    { nombre: "kcargando", tipo: "clase", def: "—",
      desc: "Contenedor <code>inline-flex</code>, <code>gap: --space-1</code>, alto <code>--leading-xl</code> y <code>vertical-align: middle</code>." },
    { nombre: "kcargando__punto", tipo: "clase", def: "—",
      desc: "Cada punto: 8px, <code>--radius-full</code>, fondo <code>--accent</code>; animación <code>kcargando-late</code> de 1.2 s con desfase de 0.15 s y 0.3 s. Con <code>prefers-reduced-motion</code> quedan quietos al 60 %." },
    { nombre: "role · aria-label", tipo: "aria", def: '"status" · etiqueta',
      desc: "El lector anuncia la espera sin leer los puntos." }
  ]
});
