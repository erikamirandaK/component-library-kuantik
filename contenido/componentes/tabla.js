/* ============================================================================
   TABLA — `KTTabla` / `.kt-tabla` · `.tabla-k`
   Fuentes: js/components/tabla.js · css/components/tabla.css · card.css ·
            css/views/datahub.css (la piel base de `.tabla-k` vive ahí)
   Fichas del proyecto: tabla.md · tabla-desplegable.md
   ============================================================================ */
"use strict";

(function () {

  /* ---- Datos de muestra --------------------------------------------------
     Inventados para la documentación; ninguna cifra sale de un dataset real
     del prototipo. */
  var DATOS = [
    { folio: "A-104821", rfc: "KDJ210518TY4", razon: "Kuantik Data Jump Demo", fecha: "04-10-2026", sub: 182400, total: 211584, est: "Vigente" },
    { folio: "A-104822", rfc: "MABC850214H29", razon: "Manufacturas Bajío", fecha: "05-10-2026", sub: 94250, total: 109330, est: "Vigente" },
    { folio: "A-104823", rfc: "SCO9903128N1", razon: "Servicios Corporativos del Norte", fecha: "06-10-2026", sub: 51900, total: 60204, est: "Por vencer" },
    { folio: "A-104824", rfc: "TLM050922QX7", razon: "Transportes La Merced", fecha: "08-10-2026", sub: 38750, total: 44950, est: "Cancelado" },
    { folio: "A-104825", rfc: "IND120704RT2", razon: "Industrias del Pacífico", fecha: "09-10-2026", sub: 126300, total: 146508, est: "Vigente" },
    { folio: "A-104826", rfc: "CMX180411LP5", razon: "Comercializadora de México", fecha: "11-10-2026", sub: 73100, total: 84796, est: "Vigente" },
    { folio: "A-104827", rfc: "AGR020815KK0", razon: "Agroindustrias Reunidas", fecha: "12-10-2026", sub: 29480, total: 34197, est: "Por vencer" }
  ];

  var CHIP = {
    "Vigente": "kdoc-est--vigente",
    "Por vencer": "kdoc-est--porvencer",
    "Cancelado": "kdoc-est--vencido"
  };

  function columnas(extra) {
    var cols = [
      { key: "folio", label: "Folio", w: "14%", sort: true, upper: true },
      { key: "rfc", label: "RFC", w: "18%", sort: true, upper: true },
      { key: "razon", label: "Razón social", sort: true },
      { key: "fecha", label: "Fecha", w: "13%", sort: "fecha" },
      { key: "total", label: "Total", w: "15%", num: true, money: true, sort: true }
    ];
    if (extra !== false) {
      cols.push({
        key: "est", label: "Estatus", w: "15%", cen: true,
        render: function (f) {
          return '<span class="kdoc-est ' + CHIP[f.est] + '">' + f.est + "</span>";
        }
      });
    }
    return cols;
  }

  /* Cada variante monta KTTabla de verdad sobre el host del preview. */
  function montar(cfg) {
    return function (surface) {
      var host = surface.querySelector("#kui-tabla");
      if (!host || !window.KTTabla) return;
      KTTabla.mount(host, cfg);
    };
  }

  var HOST = '<div id="kui-tabla" style="width:100%"></div>';

  KUI.registrar({
    slug: "tabla",
    nombre: "Tabla",
    categoria: "datos",
    alias: ["table", "listado", "grid", "datos", "filas", "kttabla"],
    estado: "aprobado",

    descripcion:
      "La tabla de filas-card de la plataforma, y la única implementación " +
      "permitida (R-4). Resuelve por sí sola el orden, la paginación real, la " +
      "selección, el recorte con tooltip y el color del módulo.",

    fuentes: [
      { tipo: "JS", ruta: "js/components/tabla.js" },
      { tipo: "CSS", ruta: "css/components/tabla.css" },
      { tipo: "CSS", ruta: "css/components/card.css" },
      { tipo: "CSS", ruta: "css/views/datahub.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/tabla.md" }
    ],

    /* Mismo orden que plataforma.html. `shell.css` entra por `.pagination` y
       `datahub.css` porque ahí vive la piel base de `.tabla-k`. */
    assets: {
      css: [
        "css/base.css",
        "css/components/kit.css",
        "css/components/card.css",
        "css/components/checkbox.css",
        "css/components/tabla.css",
        "css/components/chip.css",
        "css/shell.css",
        "css/views/datahub.css"
      ],
      js: [
        "js/core/icons.js",
        "js/core/util.js",
        "js/components/kt-extra.js",
        "js/components/tabla.js"
      ]
    },

    modulo: "fiscal",
    anchoPreview: true,

    /* La tarjeta del listado no puede mostrar una tabla de seis columnas: se
       declara una miniatura con el mismo componente y menos columnas. */
    miniatura: {
      html: HOST,
      clase: "kui-surface--ancho",
      init: montar({
        modulo: "fiscal", thead: "col",
        columnas: [
          { key: "folio", label: "Folio", w: "32%", upper: true },
          { key: "total", label: "Total", w: "26%", num: true, money: true },
          /* 42% al estatus: el chip lleva punto + texto y la celda recorta con
             ellipsis, así que a menos ancho se leía «Vigente …». */
          { key: "est", label: "Estatus", w: "42%", cen: true,
            render: function (f) { return '<span class="kdoc-est ' + CHIP[f.est] + '">' + f.est + "</span>"; } }
        ],
        datos: DATOS.slice(0, 3)
      })
    },



    variantes: [
      {
        id: "col", nombre: "Header del módulo",
        html: HOST,
        init: montar({ modulo: "fiscal", thead: "col", columnas: columnas(), datos: DATOS, sortInicial: { key: "folio", dir: "asc" } }),
        codigo: [
          { titulo: "HTML", txt: '<div id="tabla-facturas"></div>' },
          { titulo: "JS", txt:
'KTTabla.mount(document.getElementById("tabla-facturas"), {\n' +
'  modulo: "fiscal",\n' +
'  thead: "col",\n' +
'  columnas: [\n' +
'    { key: "folio", label: "Folio", w: "14%", sort: true, upper: true },\n' +
'    { key: "rfc",   label: "RFC",   w: "18%", sort: true, upper: true },\n' +
'    { key: "razon", label: "Razón social", sort: true },\n' +
'    { key: "fecha", label: "Fecha", w: "13%", sort: "fecha" },\n' +
'    { key: "total", label: "Total", w: "15%", num: true, money: true, sort: true },\n' +
'    { key: "est",   label: "Estatus", w: "15%", cen: true,\n' +
'      render: function (f) {\n' +
'        return \'<span class="kdoc-est kdoc-est--vigente">\' + f.est + "</span>";\n' +
'      } }\n' +
'  ],\n' +
'  datos: FACTURAS,\n' +
'  sortInicial: { key: "folio", dir: "asc" }\n' +
'});' }
        ]
      },
      {
        id: "gris", nombre: "Header gris",
        html: HOST,
        init: montar({ modulo: "fiscal", thead: "gris", columnas: columnas(), datos: DATOS })
      },
      {
        id: "mod", nombre: "Header oscuro",
        html: HOST,
        init: montar({ modulo: "datahub", thead: "mod", columnas: columnas(), datos: DATOS })
      },
      {
        id: "seleccion", nombre: "Con selección",
        html: HOST,
        init: montar({
          modulo: "clientes", thead: "col", checkbox: true,
          columnas: columnas(), datos: DATOS,
          acciones: [
            { icon: "eye", tip: "Ver detalle", onClick: function () {} },
            { icon: "download", tip: "Descargar XML", onClick: function () {} }
          ]
        })
      },
      {
        id: "desplegable", nombre: "Fila desplegable",
        html: HOST,
        init: montar({
          modulo: "proveedores", thead: "col",
          columnas: columnas(), datos: DATOS.slice(0, 4),
          expandible: function (f) {
            if (f.est === "Cancelado") return null;   /* chevron POR FILA */
            return '<div class="tk-nest"><h4>Detalle de operaciones</h4>' +
              '<table><thead><tr><th>Concepto</th><th>Clave</th><th>Importe</th></tr></thead>' +
              '<tbody>' +
              '<tr><td>Servicios de manufactura</td><td>80141600</td><td class="num">' + (f.sub * 0.7).toFixed(2) + '</td></tr>' +
              '<tr><td>Fletes y maniobras</td><td>78101800</td><td class="num">' + (f.sub * 0.3).toFixed(2) + '</td></tr>' +
              '</tbody></table></div>';
          }
        })
      },
      {
        id: "paginada", nombre: "Paginada y con totales",
        html: HOST,
        init: montar({
          modulo: "fiscal", thead: "col", paginacion: 3,
          columnas: columnas(), datos: DATOS,
          totales: { label: "Total", cols: ["total"] }
        })
      },
      {
        id: "densa", nombre: "Densa",
        html: HOST,
        init: montar({ modulo: "empleados", thead: "col", clase: "kt-densa", columnas: columnas(), datos: DATOS })
      },
      {
        id: "vacio", nombre: "Sin resultados",
        html: HOST,
        init: montar({ modulo: "fiscal", thead: "col", columnas: columnas(), datos: [], vacio: "No hay facturas en el periodo seleccionado" })
      }
    ],
    /* La anatomía usa tres columnas, no seis: el canal central del panel es más
       estrecho que el preview y una tabla de seis columnas se recortaría. */
    anatomia: {
      html: HOST,
      clase: "kui-surface--ancho",
      init: montar({
        modulo: "fiscal", thead: "col", checkbox: true,
        columnas: [
          { key: "folio", label: "Folio", w: "34%", sort: true, upper: true },
          { key: "total", label: "Total", w: "30%", num: true, money: true, sort: true },
          { key: "est", label: "Estatus", w: "36%", cen: true,
            render: function (f) { return '<span class="kdoc-est ' + CHIP[f.est] + '">' + f.est + "</span>"; } }
        ],
        datos: DATOS.slice(0, 3),
        acciones: [{ icon: "eye", tip: "Ver detalle", onClick: function () {} }],
        expandible: function () { return "<div></div>"; }
      }),
      partes: [
        { sel: "thead.thead-col", tipo: "zona", lado: "izq", etiqueta: "thead.thead-col",
          desc: "Header relleno con --accent-thead; el texto se deriva por contraste" },
        { sel: "td.col-acciones", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: "td.col-acciones",
          desc: "Columna de atajos: casilla, chevron y acciones" },
        { sel: ".krow-check", tipo: "punto", lado: "izq", etiqueta: ".krow-check",
          desc: "Casilla de fila, teñida por --col" },
        { sel: "tbody", tipo: "zona", lado: "izq", etiqueta: "tbody · filas-card",
          desc: "Cada <tr> es una card: la sombra va en la fila, nunca en la celda" },
        { sel: "thead th:last-child .th-flex", tipo: "punto", lado: "der", etiqueta: ".th-flex / .th-lbl",
          desc: "Rótulo + ícono de orden; el ellipsis vive en .th-lbl" },
        /* `tbody tr:first-child` sería la fila espaciadora `kt-gap` que KTTabla
           inserta cuando la tabla es desplegable: se ancla al chip directamente. */
        { sel: ".kdoc-est", tipo: "punto", lado: "der", etiqueta: "render(fila)",
          desc: "Celda con HTML propio de la vista: aquí un chip de estado" },
        { sel: "tbody tr:last-child td:last-child", tipo: "punto", lado: "der", ancla: "fin", etiqueta: "td · data-tip",
          desc: "Una línea con ellipsis; el globo solo aparece si el texto se recorta" }
      ]
    },

    props: [
      { nombre: "columnas", tipo: "opción JS", def: "[]",
        desc: "<code>{ key, label, w?, num?, cen?, sort?, upper?, money?, rfcLink?, render?(fila) }</code>. Una sola columna sin <code>w</code> se queda con todo el sobrante." },
      { nombre: "datos", tipo: "opción JS", def: "[]",
        desc: "Arreglo de filas. Se lee por <code>key</code>." },
      { nombre: "thead", tipo: "opción JS", def: '"gris"',
        desc: '<code>"col"</code> (tono claro del módulo) · <code>"gris"</code> · <code>"mod"</code> (relleno pleno). El canon es <code>"col"</code>.' },
      { nombre: "modulo", tipo: "opción JS", def: "body[data-module]",
        desc: "Módulo dueño de las filas. Estampa <code>--col</code> y <code>--col-100</code> en el host; de ahí salen los íconos de fila y el header." },
      { nombre: "paginacion", tipo: "opción JS", def: "0",
        desc: "Filas por página. <code>0</code> u omitido = sin paginar. Paginación REAL, no visual." },
      { nombre: "checkbox", tipo: "opción JS", def: "false",
        desc: "Añade <code>.krow-check</code> por fila en la columna de acciones." },
      { nombre: "acciones", tipo: "opción JS", def: "[]",
        desc: "<code>{ icon | img, tip, clase?, si?(fila), onClick(fila, btn) }</code>. <code>si()</code> deja un hueco del mismo ancho cuando no aplica." },
      { nombre: "expandible", tipo: "opción JS", def: "—",
        desc: "<code>(fila) → html | null</code>. Se invoca en CADA pintado: debe ser pura y barata." },
      { nombre: "sortInicial", tipo: "opción JS", def: "—",
        desc: '<code>{ key, dir: "asc" | "desc" }</code>.' },
      { nombre: "totales", tipo: "opción JS", def: "—",
        desc: "<code>{ label, cols }</code>. Clave suelta = suma como importe; <code>{ key, money:false }</code> = conteo; <code>{ key, valor }</code> = cifra fija." },
      { nombre: "clase", tipo: "opción JS", def: "—",
        desc: "Clases extra del <code>&lt;table&gt;</code>. <code>kt-densa</code> es la única del canon." },
      { nombre: "layout", tipo: "opción JS", def: '"tabla"',
        desc: '<code>"flex"</code> pinta filas en vez de <code>&lt;table&gt;</code> (piloto del Expediente RFC).' },
      { nombre: "vacio", tipo: "opción JS", def: '"Sin resultados"',
        desc: "Texto de la fila <code>.kt-vacio</code> cuando no hay datos." },
      { nombre: "rfc", tipo: "opción JS", def: "—",
        desc: "<code>{ tipo(fila), nombre, rfcKey }</code>. Vuelve enlace las columnas de razón social y RFC hacia el Expediente RFC." },
      { nombre: "onCheck", tipo: "evento", def: "—",
        desc: "<code>(filasMarcadas)</code> cada vez que cambia la selección." },
      { nombre: "setDatos(datos)", tipo: "opción JS", def: "—",
        desc: "Repinta con datos nuevos <b>sin volver a montar</b>. Es la vía correcta al filtrar." },
      { nombre: "setPageSize(n)", tipo: "opción JS", def: "—",
        desc: "Cambia el tamaño de página después de montar." },
      { nombre: "marcadas()", tipo: "opción JS", def: "—",
        desc: "Devuelve las filas seleccionadas." },
      { nombre: "data-sort", tipo: "data", def: "—",
        desc: "Lo pone el componente en cada <code>&lt;th&gt;</code> ordenable; el ícono se recrea en cada pintado (R-9)." },
      { nombre: "data-tip", tipo: "data", def: "—",
        desc: "Lo pone el componente en cada celda; el globo solo aparece si el texto está realmente recortado." },
      { nombre: "aria-expanded", tipo: "aria", def: '"false"',
        desc: "En el chevron de fila, refleja si el detalle está abierto." }
    ]
  });
})();
