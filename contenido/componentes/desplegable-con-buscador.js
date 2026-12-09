/* ============================================================================
   DESPLEGABLE CON BUSCADOR — `.kdd` · KTDesplegable
   Fuentes: js/components/desplegable.js · css/components/desplegable.css
            (campo y popover: `.dp` de css/components/kit.css)
   Ficha: js/components/fichas/desplegable.md
   Nació el 2026-11-12 (REPSE contra preprod); variante `multiple` el 2026-11-27
   (Fiscal › Validaciones Anexo 20); `punto` y `campoVacio` el 2026-11-30.
   ============================================================================ */
"use strict";

(function () {

  /* ---- Catálogos reales del prototipo ------------------------------------
     Relaciones: data/clientes.js (REPSE › Por cliente › Relación).
     Validaciones: data/fiscal.js (Anexo 20, con el punto de cada una).
     Colores y operadores: data/validaciones-cfdi.js (modal «Nueva validación»). */
  var RELACIONES = [{ id: "all", label: "Todas las relaciones" }].concat([
    ["GFN920315AB1", "Grupo Ferretero del Norte"],
    ["SIC080722QK4", "Servicios Industriales Cobalto"],
    ["LTA151030RT9", "Logística y Transportes Aurora"],
    ["CME110218MC3", "Consultores Meridiano SC"],
    ["MVE130905VX7", "Mantenimientos Vértice"]
  ].map(function (r, i) { return { id: String(i), label: r[1] + " · " + r[0] }; }));

  var VALIDACIONES = [
    ["gasolina", "Gasolina", "--color-ultramar"],
    ["pue99", "PUE 99", "--color-lima"],
    ["ppd99", "PPD <> 99", "--color-celeste"],
    ["ncpue", "N/C <> PUE", "--color-morado"],
    ["ncsindoc", "N/C sin Doc. Relacionado", "--color-naranja-200"],
    ["efectivo", "Factura efectivo > $2,000.00", "--color-rosa"],
    ["intermediario", "Factura intermediario pagos > $2,000", "--color-rojo"],
    ["reptotal", "REP Total vs Detalle", "--color-rosa-100"],
    ["pueconrep", "PUE con REP", "--color-ultramar-100"],
    ["saldoppd", "Saldo PPD vs REPs", "--color-morado"],
    ["posibleret", "Posible retención", "--color-verde"],
    ["retincorr", "Retención incorrecta", "--color-violeta"],
    ["tcppdrep", "TC PPD <> TC REP", "--color-violeta"]
  ].map(function (v) { return { id: v[0], label: v[1], punto: v[2] }; });

  var COLORES = [
    { id: "--color-primary", label: "Azul marino" }, { id: "--color-azul", label: "Azul" },
    { id: "--color-verde", label: "Verde" }, { id: "--color-amarillo-400", label: "Amarillo" },
    { id: "--color-naranja-400", label: "Naranja" }, { id: "--color-rojo", label: "Rojo" },
    { id: "--met-manual", label: "Morado" }
  ].map(function (c) { return { id: c.id, label: c.label, punto: c.id }; });

  var OPERADORES = [
    { id: "=", label: "= Igual" }, { id: "<", label: "< Menor que" }, { id: ">", label: "> Mayor que" },
    { id: "<=", label: "<= Menor o igual que" }, { id: ">=", label: ">= Mayor o igual que" }
  ];

  /* El ancho lo pone quien lo monta (`.dp` mide 200px): REPSE deja el de
     Relación a 260px y Validaciones Anexo 20 el suyo a 220px como mínimo. */
  function ancho(host, px) {
    var dd = host.querySelector(".kdd");
    if (dd) dd.style.width = px;
  }

  function relacion(host) {
    return KTDesplegable.montar(host, {
      opciones: RELACIONES, valor: "all", buscar: true,
      placeholder: "Buscar relación", aria: "Relación",
      onCambio: function () {}
    });
  }

  function multiple(host) {
    return KTDesplegable.montar(host, {
      multiple: true, opciones: VALIDACIONES,
      todos: "Seleccionar todos",
      resumen: function (n) { return "Seleccionados: (" + n + ")"; },
      icono: "list-filter", iconoResumen: "circle-x",
      aria: "Validaciones",
      onCambio: function () {}
    });
  }

  /* El popover se abre con el mismo clic del usuario: el campo detiene la
     propagación, así que el «clic fuera» del documento no lo cierra. */
  function abrir(surface) {
    var f = surface.querySelector(".kdd__field");
    if (f) f.click();
  }

  var CAMPO = function (id, label, alto) {
    return '<div style="min-height:' + alto + 'px">\n' +
      '  <div class="kt-campo">\n' +
      '    <label class="kt-label">' + label + '</label>\n' +
      '    <div id="' + id + '"></div>\n' +
      '  </div>\n' +
      '</div>';
  };

  var CODIGO_UNICA =
'var relacion = KTDesplegable.montar(host, {\n' +
'  opciones: [{ id: "all", label: "Todas las relaciones" }].concat(\n' +
'    relaciones.map(function (r, i) {\n' +
'      return { id: String(i), label: r.nombre + " · " + r.rfc };\n' +
'    })\n' +
'  ),\n' +
'  valor: "all",\n' +
'  buscar: true,\n' +
'  placeholder: "Buscar relación",\n' +
'  aria: "Relación",\n' +
'  onCambio: function (id, opcion) { filtrar(id); }\n' +
'});\n' +
'\n' +
'relacion.valor();      // → "all"\n' +
'relacion.set("2");     // cambia sin disparar onCambio\n' +
'\n' +
'/* El ancho lo pone la hoja de la vista: */\n' +
'/* .mi-vista .kt-filtros .kdd { width: 260px; } */';

  KUI.registrar({
    slug: "desplegable-con-buscador",
    nombre: "Desplegable con buscador",
    categoria: "formulario",
    alias: ["dropdown", "combobox", "select con buscador", "autocomplete", "multiselect",
            "seleccion multiple", "kdd", "lista desplegable", "ktdesplegable"],
    estado: "aprobado",

    descripcion:
      "Campo que abre una lista con buscador para elegir **una** opción de un catálogo largo. " +
      "Con `multiple: true` elige varias con casillas y resume la selección en un chip. " +
      "Campo y popover son los del datepicker: no trae caja propia.",

    fuentes: [
      { tipo: "JS", ruta: "js/components/desplegable.js" },
      { tipo: "CSS", ruta: "css/components/desplegable.css" },
      { tipo: "CSS", ruta: "css/components/kit.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/desplegable.md" }
    ],

    /* `checkbox.css` entra por las casillas `.krow-check` de la variante múltiple. */
    assets: {
      css: ["css/base.css", "css/components/kit.css", "css/components/desplegable.css", "css/components/checkbox.css"],
      js: ["js/core/icons.js", "js/core/util.js", "js/components/desplegable.js"]
    },
    modulo: "clientes",

    variantes: [
      { id: "unica", nombre: "Selección única", clase: "kui-surface--izq",
        html: CAMPO("kui-dd-rel", "Relación", 400),
        init: function (surface) {
          var h = surface.querySelector("#kui-dd-rel");
          if (!h || !window.KTDesplegable) return;
          relacion(h); ancho(h, "260px");
        },
        codigo: [
          { titulo: "HTML", txt:
'<div class="kt-campo">\n' +
'  <label class="kt-label">Relación</label>\n' +
'  <div id="filtro-relacion"></div>  <!-- KTDesplegable pinta aquí -->\n' +
'</div>' },
          { titulo: "JS", txt: CODIGO_UNICA }
        ] },

      { id: "abierto", nombre: "Abierto", clase: "kui-surface--izq",
        html: CAMPO("kui-dd-abierto", "Relación", 400),
        init: function (surface) {
          var h = surface.querySelector("#kui-dd-abierto");
          if (!h || !window.KTDesplegable) return;
          var d = relacion(h); ancho(h, "260px");
          d.set("2");
          abrir(surface);
        },
        codigo: [
          { titulo: "HTML que emite", txt:
'<div class="dp kdd">\n' +
'  <button type="button" class="dp__field kdd__field" aria-haspopup="listbox"\n' +
'          aria-expanded="true" aria-label="Relación">\n' +
'    <span class="kdd__valor"></span>\n' +
'    <span class="dp__value">Logística y Transportes Aurora · LTA151030RT9</span>\n' +
'    <i data-lucide="chevron-down"></i>\n' +
'  </button>\n' +
'  <div class="dp__pop kdd__pop">\n' +
'    <input type="text" class="kt-input kdd__buscar" placeholder="Buscar relación" aria-label="Buscar relación" />\n' +
'    <div class="kdd__lista" role="listbox">\n' +
'      <button type="button" class="kdd__op" role="option" aria-selected="false" data-kdd="all">Todas las relaciones</button>\n' +
'      <button type="button" class="kdd__op is-selected" role="option" aria-selected="true" data-kdd="2">Logística y Transportes Aurora · LTA151030RT9</button>\n' +
'      …\n' +
'    </div>\n' +
'  </div>\n' +
'</div>' }
        ] },

      { id: "vacio", nombre: "Sin coincidencias", clase: "kui-surface--izq",
        html: CAMPO("kui-dd-vacio", "Relación", 200),
        init: function (surface) {
          var h = surface.querySelector("#kui-dd-vacio");
          if (!h || !window.KTDesplegable) return;
          relacion(h); ancho(h, "260px");
          abrir(surface);
          var b = surface.querySelector(".kdd__buscar");
          if (b) { b.value = "Monterrey"; b.dispatchEvent(new Event("input")); }
        },
        codigo: [
          { titulo: "JS", txt:
'// El buscador filtra por rótulo sin distinguir acentos ni mayúsculas.\n' +
'// Sin resultados pinta <p class="kdd__vacio"> con el texto de `vacio`.\n' +
'KTDesplegable.montar(host, {\n' +
'  opciones: relaciones,\n' +
'  buscar: true,\n' +
'  placeholder: "Buscar relación",\n' +
'  vacio: "Sin coincidencias"     // es el valor por omisión\n' +
'});' }
        ] },

      { id: "punto", nombre: "Punto y campo vacío", clase: "kui-surface--fila",
        html:
'<div style="display:flex;gap:16px;align-items:flex-start;min-height:120px">\n' +
'  <div class="kt-campo">\n' +
'    <label class="kt-label">Color</label>\n' +
'    <div id="kui-dd-color"></div>\n' +
'  </div>\n' +
'  <div class="kt-campo">\n' +
'    <label class="kt-label">Operador</label>\n' +
'    <div id="kui-dd-op"></div>\n' +
'  </div>\n' +
'</div>',
        init: function (surface) {
          if (!window.KTDesplegable) return;
          var c = surface.querySelector("#kui-dd-color"), o = surface.querySelector("#kui-dd-op");
          if (c) KTDesplegable.montar(c, { aria: "Color", valor: "--color-verde", opciones: COLORES, onCambio: function () {} });
          if (o) KTDesplegable.montar(o, {
            aria: "Operador", buscar: true, placeholder: "Buscar...", campoVacio: "Operador",
            opciones: OPERADORES, onCambio: function () {}
          });
        },
        codigo: [
          { titulo: "JS", txt:
'// ⏳ Opciones aditivas de la selección única (2026-11-30), pendientes de OK.\n' +
'// `punto`: token del color; se pinta en la lista y junto al valor del campo.\n' +
'KTDesplegable.montar(hostColor, {\n' +
'  aria: "Color",\n' +
'  valor: "--color-verde",\n' +
'  opciones: COLORES.map(function (x) {\n' +
'    return { id: x.id, label: x.label, punto: x.id };\n' +
'  })\n' +
'});\n' +
'\n' +
'// `campoVacio`: el campo arranca SIN valor, con ese texto en tono de\n' +
'// placeholder (.kdd--vacio). valor() devuelve "" hasta que se elige.\n' +
'KTDesplegable.montar(hostOperador, {\n' +
'  aria: "Operador",\n' +
'  buscar: true,\n' +
'  placeholder: "Buscar...",\n' +
'  campoVacio: "Operador",\n' +
'  opciones: OPERADORES\n' +
'});' }
        ] },

      { id: "multiple", nombre: "Múltiple", clase: "kui-surface--izq",
        html: CAMPO("kui-dd-multi", "Validaciones", 380),
        init: function (surface) {
          var h = surface.querySelector("#kui-dd-multi");
          if (!h || !window.KTDesplegable) return;
          var d = multiple(h); ancho(h, "220px");
          d.set(["gasolina", "pue99", "ppd99", "efectivo", "intermediario", "posibleret", "retincorr"]);
          abrir(surface);
        },
        codigo: [
          { titulo: "HTML", txt:
'<div class="kt-campo">\n' +
'  <label class="kt-label">Validaciones</label>\n' +
'  <div id="filtro-validaciones"></div>\n' +
'</div>' },
          { titulo: "JS", txt:
'var filtro = KTDesplegable.montar(host, {\n' +
'  multiple: true,\n' +
'  opciones: catalogo.map(function (c) {\n' +
'    return { id: c.id, label: c.label, punto: c.punto };  // punto: "--color-lima"\n' +
'  }),\n' +
'  valores: elegidas,                 // por omisión, todas marcadas\n' +
'  todos: "Seleccionar todos",\n' +
'  resumen: function (n, total) { return "Seleccionados: (" + n + ")"; },\n' +
'  icono: "list-filter",\n' +
'  iconoResumen: "circle-x",          // ícono dentro del chip; no es un control\n' +
'  aria: "Validaciones",\n' +
'  onCambio: function (ids) { elegidas = ids; }   // se aplica al pulsar Buscar\n' +
'});\n' +
'\n' +
'filtro.valor();   // → ["gasolina", "pue99", …] en el orden del catálogo' }
        ] }
    ],

    /* Markup ESTÁTICO, idéntico al que emite `montar` con el popover abierto:
       montado con JS, el «clic fuera» del documento lo cerraría con el primer
       clic en cualquier parte de la página y las anotaciones quedarían en el aire. */
    anatomia: {
      clase: "kui-surface--izq",
      html:
'<div style="min-height:250px">' +
'<div class="dp kdd" style="width:260px">' +
'<button type="button" class="dp__field kdd__field" aria-haspopup="listbox" aria-expanded="true" aria-label="Relación">' +
'<span class="kdd__valor"></span><span class="dp__value">Servicios Industriales Cobalto · SIC080722QK4</span>' +
'<i data-lucide="chevron-down"></i></button>' +
'<div class="dp__pop kdd__pop">' +
'<input type="text" class="kt-input kdd__buscar" placeholder="Buscar relación" aria-label="Buscar relación" />' +
'<div class="kdd__lista" role="listbox">' +
'<button type="button" class="kdd__op" role="option" aria-selected="false" data-kdd="all">Todas las relaciones</button>' +
'<button type="button" class="kdd__op" role="option" aria-selected="false" data-kdd="0">Grupo Ferretero del Norte</button>' +
'<button type="button" class="kdd__op is-selected" role="option" aria-selected="true" data-kdd="1">Servicios Industriales Cobalto</button>' +
'<button type="button" class="kdd__op" role="option" aria-selected="false" data-kdd="2">Logística y Transportes Aurora</button>' +
'</div></div></div></div>',
      partes: [
        { sel: ".kdd__field", tipo: "zona", lado: "izq", etiqueta: ".dp__field.kdd__field",
          desc: "Caja del datepicker (30px, borde, radio md) en peso regular y --color-texto" },
        { sel: ".kdd__field .dp__value", tipo: "punto", lado: "der", ancla: "inicio", etiqueta: ".dp__value",
          desc: "Rótulo de la opción elegida; recorta con ellipsis" },
        { sel: ".kdd__field .lucide", tipo: "punto", lado: "der", ancla: "centro", etiqueta: "chevron-down",
          desc: "16px en --accent, el color del módulo" },
        { sel: ".kdd__buscar", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kdd__buscar",
          desc: "kt-input del kit; filtra sin acentos ni mayúsculas" },
        { sel: ".kdd__op.is-selected", tipo: "punto", lado: "der", ancla: "fin", etiqueta: ".kdd__op.is-selected",
          desc: "Elegida: fondo --color-superficie, texto --accent en peso medio" },
        { sel: ".kdd__lista", tipo: "zona", lado: "izq", etiqueta: ".kdd__lista",
          desc: "role=listbox; tope de 240px con scroll" }
      ]
    },

    props: [
      { nombre: "KTDesplegable.montar(host, cfg)", tipo: "opción JS", def: "—",
        desc: "Pinta el campo en <code>host</code> y devuelve <code>{ valor(), set(id), opciones(lista) }</code>." },
      { nombre: "opciones", tipo: "opción JS", def: "[]",
        desc: "<code>[{ id, label, punto? }]</code>. La primera suele ser «todas» o «ninguna»." },
      { nombre: "valor", tipo: "opción JS", def: "primera opción",
        desc: "Id inicial. Con <code>campoVacio</code>, el campo arranca sin valor." },
      { nombre: "buscar", tipo: "opción JS", def: "false",
        desc: "Pone el buscador <code>.kdd__buscar</code> arriba de la lista; al abrir recibe el foco." },
      { nombre: "placeholder", tipo: "opción JS", def: '"Buscar"',
        desc: "Placeholder y <code>aria-label</code> del buscador." },
      { nombre: "vacio", tipo: "opción JS", def: '"Sin coincidencias"',
        desc: "Texto en itálica (<code>.kdd__vacio</code>) cuando la búsqueda no encuentra nada." },
      { nombre: "aria", tipo: "opción JS", def: "—",
        desc: "Nombre accesible del campo (<code>aria-label</code>); en la múltiple, también del grupo." },
      { nombre: "onCambio(id, opcion)", tipo: "evento", def: "—",
        desc: "Al elegir una opción. El popover se cierra antes de avisar." },
      { nombre: "set(id)", tipo: "opción JS", def: "—",
        desc: "Cambia el valor desde fuera <b>sin</b> disparar <code>onCambio</code>." },
      { nombre: "opciones(lista)", tipo: "opción JS", def: "—",
        desc: "Reemplaza el catálogo. Si el valor actual ya no existe, vuelve a la primera opción (o a vacío con <code>campoVacio</code>)." },
      { nombre: "punto", tipo: "opción JS", def: "—",
        desc: "⏳ <b>Pendiente de OK</b> en la selección única (2026-11-30). Token del color por opción (<code>\"--color-verde\"</code>); se pinta en la lista (<code>.kdd__op--punto</code>) y junto al valor (<code>.kdd__valor</code>). En la múltiple está aprobado." },
      { nombre: "campoVacio", tipo: "opción JS", def: "—",
        desc: "⏳ <b>Pendiente de OK</b> (2026-11-30). Texto del campo sin valor, en tono de placeholder (<code>.kdd--vacio</code>); <code>valor()</code> devuelve <code>\"\"</code> hasta elegir." },
      { nombre: "multiple", tipo: "opción JS", def: "false",
        desc: "Variante de casillas <code>.krow-check</code> en <code>--color-primary</code>. El popover <b>no</b> se cierra al marcar." },
      { nombre: "valores", tipo: "opción JS", def: "todas",
        desc: "Múltiple: ids marcados al montar. <code>valor()</code> devuelve el arreglo en el orden del catálogo." },
      { nombre: "todos", tipo: "opción JS", def: "—",
        desc: "Múltiple: rótulo de la fila maestra con divisor; queda mixta (<code>indeterminate</code>) con selección parcial." },
      { nombre: "resumen(n, total)", tipo: "opción JS", def: '"n de total"',
        desc: "Múltiple: texto del chip <code>.kdd__resumen</code> que resume la selección en el campo." },
      { nombre: "icono · iconoResumen", tipo: "opción JS", def: "—",
        desc: "Múltiple: ícono Lucide a la izquierda del campo y dentro del chip. El del chip <b>no es un control</b>: abre el popover como el resto." },
      { nombre: "onCambio(ids)", tipo: "evento", def: "—",
        desc: "Múltiple: en cada cambio. Quien lo monta decide cuándo aplicarlo (Validaciones lo aplica al pulsar Buscar)." },
      { nombre: "aria-expanded", tipo: "aria", def: '"false"',
        desc: "En el campo. <code>Escape</code> y clic fuera cierran sin cambiar el valor." },
      { nombre: "kdd--multi", tipo: "clase", def: "—",
        desc: "La pone el componente en la múltiple: popover de 260px con tope de 290 y chip de 20px." }
    ]
  });
})();
