/* ============================================================================
   PEGAR LISTADO — `.kpl` · KTPegarLista
   Fuentes: js/components/pegar-lista.js · css/components/pegar-lista.css
   Compone, sin modificarlos: `.kds-pegar` / `.kds-link-btn` / `.kds-keys` y
   `.kds-btns` (drawer.css), `.fp-strip` (franjas.css), KTTabla y KTInput.
   Ficha: js/components/fichas/pegar-lista.md
   Nació el 2026-11-12 (Fiscal › BI › Listas negras › Consulta masiva) ·
   ⏳ pendiente del OK de Erika (R-0).
   ============================================================================ */
"use strict";

(function () {

  /* La configuración real de Listas negras (js/views/fiscal-bi.js) y su lote de
     ejemplo (data/fiscal.js, `listas.loteMasivo`): cinco RFC, uno inválido. */
  var OPCIONES = {
    plantilla: "Descargar plantilla con encabezados",
    instrucciones: "Completa los campos con tu información y, a continuación, copia la información con encabezados y presiona ⌘ + V para pegar.",
    titulo: "Listado de RFCs", columna: "RFCs", validar: "rfc", mayusculas: true
  };
  var EJEMPLO = ["TEC250101009", "GME850214AB1", "abc123", "INV250101007", "SER250101001"];

  /* `html()` arma la imagen de teclas con `src="assets/imagenes/teclas-pegar.png"`,
     relativa al DOCUMENTO. Desde la biblioteca esa ruta cae en esta carpeta, no en
     el repositorio, y el componente no ofrece opción para cambiarla: el preview la
     reescribe hacia el repositorio antes de insertar el markup. En la plataforma
     la ruta es correcta. */
  function markup() {
    return KTPegarLista.html(OPCIONES)
      .replace('src="assets/', 'src="' + KUIPreview.REPO + "assets/");
  }

  /* Monta y, según el paso, recorre el flujo real: la imagen de teclas «pega» el
     ejemplo, «Omitir elementos» quita los inválidos y el lápiz edita una fila. */
  function montar(paso, ejemplo) {
    return function (surface) {
      var h = surface.querySelector("#kui-kpl");
      if (!h || !window.KTPegarLista) return;
      h.innerHTML = markup();
      KTPegarLista.wire(h, {
        ejemplo: ejemplo || EJEMPLO,
        onPlantilla: function () {},
        onConsultar: function () {}
      });
      if (!paso) return;
      /* Clic que NO burbujea: el escucha está en la propia imagen, y en el
         listado la miniatura vive dentro del enlace de su tarjeta. */
      var teclas = h.querySelector("[data-kpl-teclas]");
      if (teclas) teclas.dispatchEvent(new MouseEvent("click", { bubbles: false }));
      if (paso === "omitir") {
        var b = h.querySelector("[data-kpl-accion]");
        if (b) b.click();
      }
      if (paso === "editar") {
        var lapiz = h.querySelector('tbody tr[data-idx] .row-action[aria-label="Editar"]') ||
                    h.querySelector("tbody tr[data-idx] .row-action");
        if (lapiz) lapiz.click();
      }
    };
  }

  var HOST = '<div id="kui-kpl" style="width:100%;max-width:640px;margin:0 auto"></div>';

  var CODIGO = [
    { titulo: "JS", txt:
'var d = KTDrawer.open({\n' +
'  icon: "circle-plus", title: "Consulta masiva", fab: fab,\n' +
'  body: KTPegarLista.html({\n' +
'    plantilla: "Descargar plantilla con encabezados",\n' +
'    instrucciones: "Completa los campos con tu información y, a continuación, " +\n' +
'      "copia la información con encabezados y presiona ⌘ + V para pegar.",\n' +
'    titulo: "Listado de RFCs",\n' +
'    columna: "RFCs",        // rótulo de la columna Y encabezado a buscar en lo pegado\n' +
'    validar: "rfc",         // validador de KTInput; omitido = todo es válido\n' +
'    mayusculas: true\n' +
'  }),\n' +
'  onClose: function () { if (ctl) ctl.destruir(); }\n' +
'});\n' +
'\n' +
'var ctl = KTPegarLista.wire(d.body, {\n' +
'  ejemplo: listas.loteMasivo,          // la imagen de teclas pega este listado\n' +
'  onPlantilla: function () { descargarPlantilla(); },\n' +
'  onConsultar: function (rfcs, boton) { consultar(rfcs); }\n' +
'});\n' +
'\n' +
'ctl.valores();   // → ["TEC250101009", …]' }
  ];

  KUI.registrar({
    slug: "pegar-listado",
    nombre: "Pegar listado",
    categoria: "formulario",
    alias: ["pegar", "paste", "carga masiva", "consulta masiva", "listado", "importar lista",
            "validar lista", "kpl", "ktpegarlista"],
    estado: "pendiente de OK R-0",

    descripcion:
      "Recibe un listado **pegado desde Excel** en cualquier punto de la ventana, lo valida y deja " +
      "corregirlo en la misma fila antes de consultar. Los inválidos van primero, en rojo.",

    fuentes: [
      { tipo: "JS", ruta: "js/components/pegar-lista.js" },
      { tipo: "CSS", ruta: "css/components/pegar-lista.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/pegar-lista.md" }
    ],

    /* Mismo orden que plataforma.html. `drawer.css` trae el bloque de pegado y
       el pie; `shell.css` la paginación; `datahub.css` la piel base de `.tabla-k`. */
    assets: {
      css: [
        "css/base.css",
        "css/components/kit.css",
        "css/components/card.css",
        "css/components/franjas.css",
        "css/components/checkbox.css",
        "css/components/tabla.css",
        "css/components/drawer.css",
        "css/components/pegar-lista.css",
        "css/shell.css",
        "css/views/datahub.css"
      ],
      js: [
        "js/core/icons.js",
        "js/core/util.js",
        "js/components/input-clear.js",
        "js/components/kt-extra.js",
        "js/components/tabla.js",
        "js/components/pegar-lista.js"
      ]
    },
    modulo: "fiscal",
    anchoPreview: true,

    /* La tarjeta del listado no cabe el bloque de pegado completo: se muestra
       el listado con dos valores del mismo lote, uno inválido. */
    miniatura: {
      html: '<div id="kui-kpl" style="width:300px"></div>',
      init: montar("pegar", ["abc123", "TEC250101009"])
    },

    variantes: [
      { id: "vacio", nombre: "Vacío", html: HOST, init: montar(null),
        codigo: [{ titulo: "Nota", txt:
'// Pega un listado (⌘ + V) en cualquier lugar de la página, o haz clic\n' +
'// en la imagen de teclas: con `ejemplo`, pega ese listado.' }].concat(CODIGO) },
      { id: "invalidos", nombre: "Con inválidos", html: HOST, init: montar("pegar"),
        codigo: CODIGO },
      { id: "valido", nombre: "Todo válido", html: HOST, init: montar("omitir"),
        codigo: [{ titulo: "Comportamiento", txt:
'// «Omitir elementos» quita los inválidos y el botón pasa a «Consultar»,\n' +
'// que llama a onConsultar(valores, boton).' }] },
      { id: "editar", nombre: "Editando una fila", html: HOST, init: montar("editar"),
        codigo: [{ titulo: "Comportamiento", txt:
'// El lápiz vuelve la celda un .kt-input con borrar y validación en vivo.\n' +
'// ✓ o Enter guardan (revalida y reordena); ✕ o Escape cancelan.\n' +
'// Una fila a la vez: las demás acciones se apagan y el botón espera.' }] }
    ],

    anatomia: {
      clase: "kui-surface--ancho",
      html: '<div id="kui-kpl" style="width:100%"></div>',
      init: montar("pegar"),
      partes: [
        { sel: ".kpl__titulo", tipo: "punto", lado: "izq", etiqueta: ".kpl__titulo",
          desc: "--text-sm en negrita, a la izquierda" },
        { sel: ".kpl__cab .fp-strip", tipo: "punto", lado: "der", etiqueta: ".fp-strip",
          desc: "Franja gris «Resultados encontrados: N»" },
        { sel: "tbody tr.is-error", tipo: "zona", lado: "izq", etiqueta: "tr.is-error",
          desc: "Inválido primero: fondo --color-rojo-a10 y borde rojo al 20 %" },
        { sel: ".kpl__alerta", tipo: "punto", lado: "der", etiqueta: ".kpl__alerta",
          desc: "circle-alert en --color-rojo, con tooltip del mensaje" },
        { sel: "tbody tr:not(.is-error) td.col-acciones", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: "td.col-acciones",
          desc: "96px: lápiz y papelera; en edición, ✓ y ✕" },
        { sel: "[data-kpl-accion]", tipo: "punto", lado: "der", etiqueta: "[data-kpl-accion]",
          desc: "«Omitir elementos» con inválidos; «Consultar» con todo válido" }
      ]
    },

    props: [
      { nombre: "KTPegarLista.html(opts)", tipo: "opción JS", def: "—",
        desc: "Devuelve el markup: bloque de pegado vacío, zona de datos oculta y pie con el botón." },
      { nombre: "KTPegarLista.wire(raiz, opts)", tipo: "opción JS", def: "—",
        desc: "Engancha el pegado y la tabla. Devuelve <code>{ valores(), destruir() }</code>." },
      { nombre: "plantilla", tipo: "opción JS", def: "texto de preprod",
        desc: "Texto del enlace <code>.kds-link-btn</code> con ícono <code>download</code>. Por omisión, «Descargar plantilla con encabezados»." },
      { nombre: "instrucciones", tipo: "opción JS", def: '""',
        desc: "Texto de ayuda del estado vacío." },
      { nombre: "titulo", tipo: "opción JS", def: '""',
        desc: "Título del listado con datos (<code>.kpl__titulo</code>)." },
      { nombre: "columna", tipo: "opción JS", def: '"Valor"',
        desc: "Rótulo de la columna <b>y</b> encabezado a buscar en lo pegado; compara sin mayúsculas, sin acentos y sin la «s» final." },
      { nombre: "validar", tipo: "opción JS", def: "—",
        desc: "Nombre de un validador de <code>KTInput</code> (hoy solo <code>\"rfc\"</code>). Omitido: todo es válido." },
      { nombre: "mayusculas", tipo: "opción JS", def: "false",
        desc: "Los valores pegados y editados pasan a mayúsculas." },
      { nombre: "mensaje", tipo: "opción JS", def: '"El RFC no es válido"',
        desc: "Tooltip y <code>aria-label</code> del ícono de valor inválido." },
      { nombre: "ejemplo", tipo: "opción JS", def: "—",
        desc: "<code>wire()</code>: listado que pega la imagen de teclas (clic, Enter o Espacio). Sin él, la imagen es solo ilustración." },
      { nombre: "onConsultar(valores, boton)", tipo: "evento", def: "—",
        desc: "<code>wire()</code>: «Consultar» con todo válido." },
      { nombre: "onPlantilla()", tipo: "evento", def: "—",
        desc: "<code>wire()</code>: clic en el enlace de plantilla." },
      { nombre: "destruir()", tipo: "opción JS", def: "—",
        desc: "Suelta el escucha de <code>paste</code> del documento. Llámalo al cerrar el drawer." },
      { nombre: "paste (documento)", tipo: "evento", def: "—",
        desc: "Se escucha en todo el documento mientras el componente esté en el DOM; un pegado dentro de un campo se deja pasar. Filas por salto de línea, celdas por tabulador o coma. Un pegado nuevo reemplaza el listado." }
    ]
  });
})();
