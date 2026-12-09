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

  /* Resumen de ingresos por mes: la forma de la tabla de líneas del Expediente UUID. */
  var INGRESOS = [
    { anio: "2026", mes: "Agosto", moneda: "MXN", ingreso: 182400 },
    { anio: "2026", mes: "Septiembre", moneda: "MXN", ingreso: 94250 },
    { anio: "2026", mes: "Octubre", moneda: "MXN", ingreso: 51900 }
  ];

  /* Chip de la base `.chip` en su tamaño base. En una celda, el rótulo va en un
     <span> para recortarse sin perder el punto (regla «toda celda en una línea»). */
  var CHIP = {
    "Vigente": "chip--verde",
    "Por vencer": "chip--amarillo",
    "Cancelado": "chip--rojo"
  };
  function chip(f) {
    return '<span class="chip chip--punto ' + CHIP[f.est] + '"><span>' + f.est + "</span></span>";
  }

  function columnas(extra, opts) {
    opts = opts || {};
    var cols = [
      { key: "folio", label: "Folio", w: "14%", sort: true, upper: true },
      { key: "rfc", label: "RFC", w: "18%", sort: true, upper: true },
      { key: "razon", label: "Razón social", sort: true, izq: !!opts.izq },
      { key: "fecha", label: "Fecha", w: "13%", sort: "fecha" },
      { key: "total", label: "Total", w: "15%", num: true, money: true, sort: true }
    ];
    if (extra !== false) {
      cols.push({ key: "est", label: "Estatus", w: "15%", cen: true, render: chip });
    }
    return cols;
  }

  /* Con la columna de atajos, el RFC sale para que la razón social no se recorte. */
  function sinRfc() {
    return columnas().filter(function (c) { return c.key !== "rfc"; });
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
      "selección, el recorte con tooltip, el vacío único y el color del módulo. " +
      "Toda tabla sigue este canon: la referencia aporta contenido, no la piel.",

    fuentes: [
      { tipo: "JS", ruta: "js/components/tabla.js" },
      { tipo: "CSS", ruta: "css/components/tabla.css" },
      { tipo: "CSS", ruta: "css/components/card.css" },
      { tipo: "CSS", ruta: "css/views/datahub.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/tabla.md" }
    ],

    /* Mismo orden que plataforma.html. `shell.css` entra por `.pagination` y
       `datahub.css` porque ahí vive la piel base de `.tabla-k`.
       `proceso-estado.js` va después de `tabla.js`, como en la plataforma: el
       vacío lo pide (`KTProcesoEstado.cargaLottie`) para su animación; sin él la
       celda queda solo con el texto. */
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
        "js/components/tabla.js",
        "js/components/proceso-estado.js"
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
          { key: "est", label: "Estatus", w: "42%", cen: true, render: chip }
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
'    // importe: `num` lleva valor y rótulo a la derecha (canon)\n' +
'    { key: "total", label: "Total", w: "15%", num: true, money: true, sort: true },\n' +
'    { key: "est",   label: "Estatus", w: "15%", cen: true,\n' +
'      render: function (f) {\n' +
'        // chip en celda: el rótulo en <span> para recortarse sin perder el punto\n' +
'        return \'<span class="chip chip--punto chip--verde"><span>\' + f.est + "</span></span>";\n' +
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
        id: "primario", nombre: "Header primario",
        html: HOST,
        init: montar({ modulo: "fiscal", thead: "primario", columnas: columnas(), datos: DATOS.slice(0, 4) }),
        codigo: [
          { titulo: "JS", txt:
'// `--color-primary-100` fijo con texto blanco 14/700 y extremos r=6, sin importar\n' +
'// el módulo. Excepción declarada al canon de 12px (Expediente UUID › Documentos).\n' +
'KTTabla.mount(host, {\n' +
'  thead: "primario",\n' +
'  paginacion: 8,\n' +
'  columnas: COLUMNAS,\n' +
'  datos: DOCUMENTOS\n' +
'});' }
        ]
      },
      {
        id: "seleccion", nombre: "Con selección",
        html: HOST,
        init: montar({
          modulo: "clientes", thead: "col", checkbox: true,
          columnas: sinRfc(), datos: DATOS,
          acciones: [
            { icon: "eye", tip: "Ver detalle", onClick: function () {} },
            { icon: "download", tip: "Descargar XML", onClick: function () {},
              off: function (f) { return f.est === "Cancelado"; } }
          ]
        }),
        codigo: [
          { titulo: "JS", txt:
'KTTabla.mount(host, {\n' +
'  modulo: "clientes",\n' +
'  thead: "col",\n' +
'  checkbox: true,\n' +
'  columnas: COLUMNAS,\n' +
'  datos: FACTURAS,\n' +
'  acciones: [\n' +
'    { icon: "eye", tip: "Ver detalle", onClick: verDetalle },\n' +
'    // `off(fila)` APAGA el atajo (gris, disabled) sin quitarlo de la columna;\n' +
'    // `si(fila)` lo quita y deja un hueco del mismo ancho\n' +
'    { icon: "download", tip: "Descargar XML", onClick: descargar,\n' +
'      off: function (f) { return f.est === "Cancelado"; } }\n' +
'  ],\n' +
'  onCheck: function (marcadas) { /* … */ }\n' +
'});' }
        ]
      },
      {
        id: "controlado", nombre: "Checkbox de estado",
        html: HOST,
        init: montar({
          modulo: "fiscal", thead: "col", checkbox: true,
          columnas: sinRfc(), datos: DATOS.slice(0, 4),
          checkControlado: {
            marcada: function (f) { return f.est !== "Vigente"; },
            bloqueada: function (f) { return f.est === "Cancelado"; },
            onCambio: function () {}
          }
        }),
        codigo: [
          { titulo: "JS", txt:
'// El checkbox refleja un ESTADO de la fila que decide la vista, no una selección:\n' +
'// marcado y bloqueado conserva la palomita. No toca marcadas() ni onCheck.\n' +
'KTTabla.mount(host, {\n' +
'  thead: "col",\n' +
'  checkbox: true,\n' +
'  columnas: COLUMNAS,\n' +
'  datos: FACTURAS,\n' +
'  checkControlado: {\n' +
'    marcada:   function (f) { return f.excluida; },\n' +
'    bloqueada: function (f) { return f.cancelada; },\n' +
'    onCambio:  function (f, marcada, input) { /* … */ }\n' +
'  }\n' +
'});' }
        ]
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
        id: "pie-fila", nombre: "Pie con piel de fila",
        html: HOST,
        init: montar({
          modulo: "fiscal", thead: "col", clase: "kt-pie-fila",
          columnas: columnas(true, { izq: true }), datos: DATOS.slice(0, 3),
          totales: { label: "Total", cols: ["total"] }
        }),
        codigo: [
          { titulo: "JS", txt:
'// `kt-pie-fila`: la fila de totales con la piel de las filas (blanca, sombra en el\n' +
'// <tr>, radios y 32px) en vez del pie del canon. Opt-in de Fiscal › Validaciones Anexo 20.\n' +
'// `izq` alinea una columna de TEXTO a la izquierda (el canon centra).\n' +
'KTTabla.mount(host, {\n' +
'  thead: "col",\n' +
'  clase: "kt-pie-fila",\n' +
'  columnas: [\n' +
'    { key: "razon", label: "Razón social", izq: true },\n' +
'    { key: "total", label: "Total", num: true, money: true }\n' +
'  ],\n' +
'  datos: FACTURAS,\n' +
'  totales: { label: "Total", cols: ["total"] }\n' +
'});' }
        ]
      },
      {
        id: "densa", nombre: "Densa",
        html: HOST,
        init: montar({ modulo: "empleados", thead: "col", clase: "kt-densa", columnas: columnas(), datos: DATOS })
      },
      {
        id: "compacta", nombre: "Compacta",
        html: HOST,
        init: montar({ modulo: "fiscal", thead: "col", clase: "kt-compacta", columnas: columnas(), datos: DATOS }),
        codigo: [
          { titulo: "JS", txt:
'// Filas-card de 20px en vez de 32 (Fiscal › IVA › Base flujo).\n' +
'// `kt-densa` solo reduce el padding lateral.\n' +
'KTTabla.mount(host, { thead: "col", clase: "kt-compacta", columnas: COLUMNAS, datos: FILAS });' }
        ]
      },
      {
        id: "lineas", nombre: "Tabla de líneas",
        html:
'<!-- La caja blanca con borde la pone la vista (.kgf-resumen en el Expediente UUID). -->\n' +
'<div style="width:100%;background:var(--color-blanco);border:1px solid var(--color-borde);border-radius:var(--radius-md)">\n' +
'  <div id="kui-tabla"></div>\n' +
'</div>',
        init: montar({
          thead: "gris", clase: "kt-lineas",
          columnas: [
            { key: "anio", label: "Año", w: "20%", render: function (f) { return "<b>" + f.anio + "</b>"; } },
            { key: "mes", label: "Mes", w: "25%" },
            { key: "moneda", label: "Moneda", w: "25%" },
            { key: "ingreso", label: "Monto ingreso", w: "30%", num: true, money: true }
          ],
          datos: INGRESOS,
          totales: { label: "Total", cols: [{ key: "moneda", texto: "MXN" }, "ingreso"] }
        }),
        codigo: [
          { titulo: "JS", txt:
'// Sin filas-card: renglones de 36px separados por filete, header de 32 sobre blanco\n' +
'// con el rótulo 14/regular, todo a la izquierda salvo `num` y pie en gris claro.\n' +
'// `{ key, texto }` imprime un rótulo en el pie, sin sumar ni formatear.\n' +
'KTTabla.mount(host, {\n' +
'  thead: "gris",\n' +
'  clase: "kt-lineas",\n' +
'  columnas: [\n' +
'    { key: "anio",    label: "Año",           w: "20%" },\n' +
'    { key: "mes",     label: "Mes",           w: "25%" },\n' +
'    { key: "moneda",  label: "Moneda",        w: "25%" },\n' +
'    { key: "ingreso", label: "Monto ingreso", w: "30%", num: true }\n' +
'  ],\n' +
'  datos: INGRESOS,\n' +
'  totales: { label: "Total", cols: [{ key: "moneda", texto: "MXN" }, "ingreso"] }\n' +
'});' }
        ]
      },
      {
        id: "tarjetas", nombre: "Tarjetas (< 1536px)",
        html: HOST,
        init: montar({ modulo: "fiscal", thead: "col", tarjetas: true, columnas: columnas(), datos: DATOS }),
        codigo: [
          { titulo: "JS", txt:
'// Por debajo de 1536px la tabla se pinta como tarjetas apiladas —rótulo a la\n' +
'// izquierda, valor a la derecha— en un área con scroll de 480px; arriba de ese\n' +
'// ancho es la tabla de siempre. Excepción a «envolver, no apilar» (Fiscal › IVA).\n' +
'KTTabla.mount(host, { thead: "col", tarjetas: true, columnas: COLUMNAS, datos: FILAS });' }
        ]
      },
      {
        id: "vacio", nombre: "Sin resultados",
        html: HOST,
        init: montar({ modulo: "fiscal", thead: "col", columnas: columnas(), datos: [] }),
        codigo: [
          { titulo: "JS", txt:
'// Sin filas, la celda dice SIEMPRE «No se encontraron resultados» (texto único):\n' +
'// la vista no trae el suyo. En el producto lleva encima la animación Lottie\n' +
'// «resultados no encontrados»; en esta documentación no se carga (ver vacioAnimacion).\n' +
'KTTabla.mount(host, { thead: "col", columnas: COLUMNAS, datos: [] });' }
        ]
      },
      {
        id: "estado", nombre: "Error o carga",
        html: HOST,
        init: montar({
          modulo: "clientes", thead: "col", columnas: columnas(), datos: [],
          vacioAnimacion: false,
          vacio: "No se pudo recuperar la información. Usa «Buscar» para intentarlo de nuevo."
        }),
        codigo: [
          { titulo: "JS", txt:
'// La celda no dice «sin resultados» sino otro estado —un error de la consulta (R-15),\n' +
'// una carga en texto o un aviso de demo—: conserva el texto de la vista y va sin animación.\n' +
'KTTabla.mount(host, {\n' +
'  thead: "col",\n' +
'  columnas: COLUMNAS,\n' +
'  datos: [],\n' +
'  vacioAnimacion: false,\n' +
'  vacio: "No se pudo recuperar la información. Usa «Buscar» para intentarlo de nuevo."\n' +
'});' }
        ]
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
          { key: "est", label: "Estatus", w: "36%", cen: true, render: chip }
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
        { sel: ".chip", tipo: "punto", lado: "der", etiqueta: "render(fila)",
          desc: "Celda con HTML propio de la vista: aquí un chip, con el rótulo en <span>" },
        { sel: "tbody tr:last-child td:last-child", tipo: "punto", lado: "der", ancla: "fin", etiqueta: "td · data-tip",
          desc: "Una línea con ellipsis; el globo solo aparece si el texto se recorta" }
      ]
    },

    props: [
      { nombre: "columnas", tipo: "opción JS", def: "[]",
        desc: "<code>{ key, label, w?, num?, cen?, izq?, sort?, upper?, money?, rfcLink?, render?(fila) }</code>. Una sola columna sin <code>w</code> se queda con todo el sobrante. <code>num</code> pone valor <b>y rótulo</b> a la derecha (canon); un importe nunca va <code>cen</code>. <code>izq</code> alinea una columna de texto a la izquierda." },
      { nombre: "datos", tipo: "opción JS", def: "[]",
        desc: "Arreglo de filas. Se lee por <code>key</code>." },
      { nombre: "thead", tipo: "opción JS", def: '"gris"',
        desc: '<code>"col"</code> (tono claro del módulo) · <code>"gris"</code> · <code>"mod"</code> (relleno pleno) · <code>"primario"</code> (<code>--color-primary-100</code> fijo, 14/700, sin importar el módulo). El canon es <code>"col"</code>.' },
      { nombre: "modulo", tipo: "opción JS", def: "body[data-module]",
        desc: "Módulo dueño de las filas. Estampa <code>--col</code> y <code>--col-100</code> en el host; de ahí salen los íconos de fila y el header. <code>\"shell\"</code> fija el primario para tablas que no son de un módulo (popups del shell)." },
      { nombre: "paginacion", tipo: "opción JS", def: "0",
        desc: "Filas por página. <code>0</code> u omitido = sin paginar. Paginación REAL, no visual." },
      { nombre: "checkbox", tipo: "opción JS", def: "false",
        desc: "Añade <code>.krow-check</code> por fila en la columna de acciones." },
      { nombre: "acciones", tipo: "opción JS", def: "[]",
        desc: "<code>{ icon | img, tip, clase?, si?(fila), off?(fila), onClick(fila, btn) }</code>. <code>si()</code> quita el atajo y deja un hueco del mismo ancho; <code>off()</code> lo dibuja <b>apagado</b> (<code>.is-off</code>, <code>disabled</code>, <code>aria-disabled</code>)." },
      { nombre: "expandible", tipo: "opción JS", def: "—",
        desc: "<code>(fila) → html | null</code>. Se invoca en CADA pintado: debe ser pura y barata." },
      { nombre: "sortInicial", tipo: "opción JS", def: "—",
        desc: '<code>{ key, dir: "asc" | "desc" }</code>.' },
      { nombre: "totales", tipo: "opción JS", def: "—",
        desc: "<code>{ label, cols }</code>. Clave suelta = suma como importe; <code>{ key, money:false }</code> = conteo; <code>{ key, valor }</code> = cifra fija; <code>{ key, texto }</code> = rótulo en regular, sin sumar (la moneda bajo su columna). Cada cifra cae bajo su columna." },
      { nombre: "clase", tipo: "opción JS", def: "—",
        desc: "Clases extra del <code>&lt;table&gt;</code>. <code>kt-densa</code> es la del canon. Excepciones declaradas, sin precedente para otra tabla: <code>kt-compacta</code> (filas de 20px) · <code>kt-lineas</code> (tabla de líneas, sin filas-card) · <code>kt-pie-fila</code> (pie con la piel de las filas) · <code>kt-txt-sm</code> (14px; sin consumidores desde el 2026-11-17)." },
      { nombre: "vacioAnimacion", tipo: "opción JS", def: "true",
        desc: "Sin filas, la celda gris lleva la animación Lottie «resultados no encontrados» sobre «No se encontraron resultados». <code>false</code>: la celda dice otro estado (error, carga en texto, aviso de demo) con el texto de <code>vacio</code> y sin animación. ⚠ En esta documentación la animación no aparece: su JSON se pide con ruta relativa al documento." },
      { nombre: "vacio", tipo: "opción JS", def: '"No se encontraron resultados"',
        desc: "Solo se lee con <code>vacioAnimacion: false</code>. Sin resultados el texto es único: la vista ya no trae el suyo." },
      { nombre: "checkControlado", tipo: "opción JS", def: "—",
        desc: "Con <code>checkbox</code>: <code>{ marcada(fila), bloqueada?(fila), onCambio(fila, marcada, input) }</code>. El checkbox refleja un <b>estado</b> que decide la vista; marcado y bloqueado conserva la palomita. No toca <code>marcadas()</code> ni <code>onCheck</code>." },
      { nombre: "tarjetas", tipo: "opción JS", def: "false",
        desc: "Por debajo de 1536px la tabla se pinta como tarjetas apiladas (rótulo a la izquierda, valor a la derecha) en un área con scroll de 480px. Estampa <code>data-label</code> en cada celda." },
      { nombre: "layout", tipo: "opción JS", def: '"tabla"',
        desc: '<code>"flex"</code> pinta filas en vez de <code>&lt;table&gt;</code> (piloto del Expediente RFC).' },
      { nombre: "rfc", tipo: "opción JS", def: "—",
        desc: "<code>{ tipo(fila), nombre, rfcKey }</code>. Vuelve enlace las columnas de razón social y RFC hacia el Expediente RFC." },
      { nombre: "onCheck", tipo: "evento", def: "—",
        desc: "<code>(filasMarcadas)</code> cada vez que cambia la selección." },
      { nombre: "setDatos(datos)", tipo: "opción JS", def: "—",
        desc: "Repinta con datos nuevos <b>sin volver a montar</b>. Es la vía correcta al filtrar." },
      { nombre: "setPageSize(n)", tipo: "opción JS", def: "—",
        desc: "Cambia el tamaño de página después de montar y vuelve a la página 1." },
      { nombre: "refrescar()", tipo: "opción JS", def: "—",
        desc: "Repinta con los datos y el estado actuales." },
      { nombre: "marcadas()", tipo: "opción JS", def: "—",
        desc: "Devuelve las filas seleccionadas." },
      { nombre: "KTTabla.vacioFila(nCols[, txt])", tipo: "opción JS", def: "—",
        desc: "Para una tabla que <b>no</b> es KTTabla: la misma fila vacía. Con <code>txt</code>, otro estado y sin animación. <code>KTTabla.vacioBloque()</code> da el vacío para una tabla de divs y <code>KTTabla.animaVacio(raiz)</code> monta la animación." },
      { nombre: "data-sort", tipo: "data", def: "—",
        desc: "Lo pone el componente en cada <code>&lt;th&gt;</code> ordenable; el ícono se recrea en cada pintado (R-9)." },
      { nombre: "data-tip", tipo: "data", def: "—",
        desc: "<b>Toda celda en una línea</b>: el componente lo pone en cada celda —también en las de <code>render</code> y en las del nido—; el globo solo aparece si el texto se recorta. Un chip lleva su rótulo en <code>&lt;span&gt;</code> para recortarse sin perder el punto." },
      { nombre: "--kt-nest-tono", tipo: "opción JS", def: "--accent-100",
        desc: "Tono -100 del contexto del detalle desplegado: su header va en ese tono al 40% sobre blanco, un escalón por debajo de la tabla madre, con el texto en <code>--color-texto</code>. Lo declaran los contextos que no son el módulo (expediente, Mi expediente, Buzón)." },
      { nombre: "aria-expanded", tipo: "aria", def: '"false"',
        desc: "En el chevron de fila, refleja si el detalle está abierto." }
    ]
  });
})();
