/* ============================================================================
   SELECTOR DE ÍTEMS — `.ksel` · KTSelectorItems
   Fuentes: js/components/selector-items.js · css/components/selector-items.css
   Compone, sin modificarlos: KTTabla (`checkbox: true`, `onCheck`) y la
   casilla `.krow-check` (checkbox.css).
   Ficha: js/components/fichas/selector-items.md
   Nació el 2026-11-11 (Proveedores › BI › REP › Solicitar REP) ·
   ⏳ pendiente del OK de Erika (R-0).
   ============================================================================ */
"use strict";

(function () {

  /* ---- Datos de muestra --------------------------------------------------
     Inventados para la documentación (Solicitar REP calcula las facturas PPD
     con saldo desde la cartera del proveedor). Columnas: las del consumidor. */
  var FACTURAS = [
    { uuid: "3f2a91c4-7be0-4d15-a8c2-19e6d0b47a21", emision: "04-08-2026", serie: "A", folio: "1182", total: 48720, saldo: 24360 },
    { uuid: "9c0d5e12-44af-4b8e-9d73-6a1f02c8be55", emision: "19-08-2026", serie: "A", folio: "1207", total: 112500, saldo: 112500 },
    { uuid: "b71e08aa-2c39-4f60-8e14-d5a7c3f9026b", emision: "02-09-2026", serie: "B", folio: "0341", total: 36018.4, saldo: 12006.13 },
    { uuid: "e4589d3b-91c7-4a02-b6f8-07cd2e61a9f4", emision: "28-09-2026", serie: "A", folio: "1265", total: 81200, saldo: 81200 }
  ];

  var COLUMNAS = [
    { key: "uuid", label: "UUID", w: "32%", upper: true },
    { key: "emision", label: "Fecha de emisión", w: "16%", cen: true },
    { key: "serie", label: "Serie", w: "9%", cen: true },
    { key: "folio", label: "Folio", w: "9%", cen: true },
    { key: "total", label: "Total", w: "14%", num: true, money: true },
    { key: "saldo", label: "Saldo", w: "14%", num: true, money: true }
  ];

  /* Monta el selector de verdad y, si se pide, marca casillas con el mismo
     clic del usuario: `click()` dispara el `change` que lleva KTTabla. */
  function montar(items, marcar, columnas) {
    return function (surface) {
      var h = surface.querySelector("#kui-ksel");
      if (!h || !window.KTSelectorItems) return;
      KTSelectorItems.montar(h, {
        modulo: "proveedores",
        etiquetaTodos: "Seleccionar todas las facturas",
        vacio: "Este proveedor no tiene facturas PPD con saldo",
        columnas: columnas || COLUMNAS,
        items: items,
        onCambio: function () {}
      });
      if (marcar === "todos") {
        var t = h.querySelector("[data-sel-todos]");
        if (t) t.click();
      } else if (marcar) {
        var filas = h.querySelectorAll("tbody [data-check]");
        marcar.forEach(function (i) { if (filas[i]) filas[i].click(); });
      }
    };
  }

  var HOST = '<div id="kui-ksel" style="width:100%"></div>';

  KUI.registrar({
    slug: "selector-de-items",
    nombre: "Selector de ítems",
    categoria: "formulario",
    alias: ["selector", "seleccionar todos", "select all", "lista de seleccion", "checkbox list",
            "tabla con casillas", "ksel", "ktselectoritems"],
    estado: "pendiente de OK R-0",

    descripcion:
      "Tabla de selección para un formulario: una casilla por fila y «Seleccionar todos» en el encabezado, " +
      "con estado mixto. **No es otra tabla**: compone `KTTabla` y no pagina, así que «todos» son todos.",

    fuentes: [
      { tipo: "JS", ruta: "js/components/selector-items.js" },
      { tipo: "CSS", ruta: "css/components/selector-items.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/selector-items.md" }
    ],

    /* Mismo orden que plataforma.html; `shell.css` y `datahub.css` por la piel
       base de `.tabla-k`, como en la ficha de Tabla. */
    assets: {
      css: [
        "css/base.css",
        "css/components/kit.css",
        "css/components/card.css",
        "css/components/checkbox.css",
        "css/components/tabla.css",
        "css/components/selector-items.css",
        "css/shell.css",
        "css/views/datahub.css"
      ],
      js: [
        "js/core/icons.js",
        "js/core/util.js",
        "js/components/kt-extra.js",
        "js/components/tabla.js",
        "js/components/selector-items.js",
        "js/components/proceso-estado.js"   /* el vacío de KTTabla lo usa para su animación */
      ]
    },
    modulo: "proveedores",
    anchoPreview: true,

    /* La tarjeta del listado no cabe seis columnas: folio y saldo, tres filas.
       Sin marcar nada: un `click()` burbujearía hasta el enlace de la tarjeta. */
    miniatura: {
      html: '<div id="kui-ksel" style="width:280px"></div>',
      init: montar(FACTURAS.slice(0, 3), null, [
        { key: "folio", label: "Folio", w: "40%", cen: true },
        { key: "saldo", label: "Saldo", w: "60%", num: true, money: true }
      ])
    },

    variantes: [
      { id: "parcial", nombre: "Selección parcial", html: HOST, init: montar(FACTURAS, [0, 2]),
        codigo: [
          { titulo: "HTML", txt: '<div class="krs-sel"></div>  <!-- un nodo NUEVO por cada lista -->' },
          { titulo: "JS", txt:
'var sel = KTSelectorItems.montar(host, {\n' +
'  modulo: "proveedores",\n' +
'  etiquetaTodos: "Seleccionar todas las facturas",\n' +
'  vacio: "Este proveedor no tiene facturas PPD con saldo",\n' +
'  columnas: [\n' +
'    { key: "uuid",    label: "UUID",             w: "32%", upper: true },\n' +
'    { key: "emision", label: "Fecha de emisión", w: "16%", cen: true },\n' +
'    { key: "serie",   label: "Serie",            w: "9%",  cen: true },\n' +
'    { key: "folio",   label: "Folio",            w: "9%",  cen: true },\n' +
'    { key: "total",   label: "Total",            w: "14%", num: true, money: true },\n' +
'    { key: "saldo",   label: "Saldo",            w: "14%", num: true, money: true }\n' +
'  ],\n' +
'  items: facturas,\n' +
'  onCambio: function (seleccionadas) { habilitarSiguiente(seleccionadas.length > 0); }\n' +
'});\n' +
'\n' +
'sel.seleccionados();   // → copia de las filas marcadas' }
        ] },
      { id: "ninguna", nombre: "Sin selección", html: HOST, init: montar(FACTURAS, null) },
      { id: "todas", nombre: "Todas", html: HOST, init: montar(FACTURAS, "todos"),
        codigo: [{ titulo: "Comportamiento", txt:
'// La casilla del encabezado marca cada fila disparando su `change`:\n' +
'// la selección la sigue llevando KTTabla y onCambio recibe todas.' }] },
      { id: "vacio", nombre: "Sin ítems", html: HOST, init: montar([], null),
        codigo: [{ titulo: "Comportamiento", txt:
'// Sin ítems: el vacío de KTTabla y SIN casilla en el encabezado.\n' +
'// ⚠ Desde el 2026-11-30 KTTabla solo lee `vacio` con vacioAnimacion: false,\n' +
'// y KTSelectorItems no lo pasa: la celda dice «No se encontraron resultados».\n' +
'// La animación del vacío no se monta en este preview: KTTabla pide su JSON con\n' +
'// ruta relativa al documento (assets/animaciones/…).' }] }
    ],

    anatomia: {
      clase: "kui-surface--ancho",
      html: HOST,
      init: function (surface) {
        var h = surface.querySelector("#kui-ksel");
        if (!h || !window.KTSelectorItems) return;
        KTSelectorItems.montar(h, {
          modulo: "proveedores", etiquetaTodos: "Seleccionar todas las facturas",
          columnas: [
            { key: "folio", label: "Folio", w: "30%", cen: true },
            { key: "saldo", label: "Saldo", w: "70%", num: true, money: true }
          ],
          items: FACTURAS.slice(0, 3),
          onCambio: function () {}
        });
        var filas = h.querySelectorAll("tbody [data-check]");
        if (filas[1]) filas[1].click();
      },
      partes: [
        { sel: "thead th.col-acciones", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: "th.col-acciones",
          desc: "56px: un solo control, no la batería de acciones de 150px" },
        { sel: "[data-sel-todos]", tipo: "punto", lado: "der", etiqueta: "[data-sel-todos]",
          desc: "«Seleccionar todos»: .krow-check alineada con las de las filas; mixta con selección parcial" },
        { sel: "tbody [data-check]:checked", tipo: "punto", lado: "izq", etiqueta: ".krow-check",
          desc: "La casilla de fila de KTTabla, en el color del módulo" },
        { sel: "tbody", tipo: "zona", lado: "der", etiqueta: "KTTabla · kt-densa",
          desc: "thead «col», densa y sin paginación" }
      ]
    },

    props: [
      { nombre: "KTSelectorItems.montar(host, o)", tipo: "opción JS", def: "—",
        desc: "Monta la tabla en <code>host</code> (le agrega <code>.ksel</code>) y devuelve <code>{ seleccionados() }</code>." },
      { nombre: "columnas", tipo: "opción JS", def: "—",
        desc: "Las de <code>KTTabla</code>: <code>{ key, label, w?, num?, cen?, upper?, money?, render? }</code>." },
      { nombre: "items", tipo: "opción JS", def: "[]",
        desc: "Filas. Todas en pantalla: sin paginación. Pensado para listas cortas." },
      { nombre: "modulo", tipo: "opción JS", def: "—",
        desc: "Color de la tabla y de las casillas (la prop <code>modulo</code> de <code>KTTabla</code>)." },
      { nombre: "vacio", tipo: "opción JS", def: "texto genérico",
        desc: "Por omisión, «Sin elementos para seleccionar». ⚠ Hoy no se ve: desde el 2026-11-30 <code>KTTabla</code> solo lee <code>vacio</code> con <code>vacioAnimacion: false</code>, que el selector no pasa; la tabla vacía dice «No se encontraron resultados». Sin ítems no se pinta la casilla del encabezado." },
      { nombre: "etiquetaTodos", tipo: "opción JS", def: '"Seleccionar todos"',
        desc: "<code>aria-label</code> de la casilla del encabezado (no tiene texto visible)." },
      { nombre: "onCambio(seleccionados)", tipo: "evento", def: "—",
        desc: "En cada cambio, incluido «todas». Recibe una copia de las filas marcadas." },
      { nombre: "seleccionados()", tipo: "opción JS", def: "—",
        desc: "Copia de las filas marcadas." },
      { nombre: "indeterminate", tipo: "atributo", def: "false",
        desc: "Casilla del encabezado con selección parcial. ⚠ <code>checkbox.css</code> no le da dibujo propio: se ve desmarcada; el lector de pantalla sí lo anuncia." },
      { nombre: "data-sel-todos", tipo: "data", def: "—",
        desc: "Marca la casilla del encabezado que el componente inserta en <code>th.col-acciones</code>." }
    ]
  });
})();
