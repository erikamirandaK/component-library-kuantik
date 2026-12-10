/* ============================================================================
   MATRIZ ÁRBOL × MESES — `KTMatrizMeses` · `.erp-grid` · `.erp-tree` · `.erp-stepper`
   Fuentes: js/components/matriz-meses.js · css/components/matriz-meses.css
   API `montar` desde el 2026-12-09 (`27d5cd0`; `mount` hasta el cierre de la ronda 2).
   Ficha: js/components/fichas/matriz-meses.md · Estructura base E5 (PLAN.md § 3.1)
   Nació en la ronda 2 de la auditoría de patrones (2026-12-09, `cbb5880`): la
   composición que Data Hub › ERP, Fiscal › Conciliaciones, Link › Conciliación
   SAT ×3 y Expediente RFC · Alta ×2 escribían a mano con las clases `erp-*`.
   ----------------------------------------------------------------------------
   Las variantes montan el componente con su API real. Propio de la
   documentación, no del producto:
     · los datos de los meses, el stepper, los archivos y los reportes son de
       muestra (inventados); en el producto salen de `data/*.js`;
     · las acciones del panel (subir, descargar) y las del árbol escriben bajo
       el componente en vez de abrir el acuse o el diálogo del producto;
     · el árbol se repinta con `KT.icons()`, que no entra al shadow root: un
       MutationObserver repasa los íconos de la superficie.
   ============================================================================ */
"use strict";

(function () {

  var HOST = '<div data-kmm-host></div>' +
    '<p data-kmm-salida hidden style="margin:var(--space-2) 0 0;font-size:var(--text-xs);color:var(--color-gris)"></p>';

  /* ---- Datos de muestra (inventados) ---- */
  var MESES = [
    { mes: "Enero",   ejec: "29-01-2026, 01:30 p.m.", carga: 5, estado: "Conciliado" },
    { mes: "Febrero", ejec: "27-02-2026, 11:05 a.m.", carga: 5, estado: "Conciliado" },
    { mes: "Marzo",   ejec: "30-03-2026, 04:48 p.m.", carga: 4, estado: "Iniciado" },
    { mes: "Abril",   ejec: "29-04-2026, 09:12 a.m.", carga: 3, estado: "Iniciado" },
    { mes: "Mayo",    ejec: "28-05-2026, 02:20 p.m.", carga: 1, estado: "No Conciliado" },
    { mes: "Junio",   ejec: "-",                      carga: 0, estado: "No Conciliado" }
  ];
  var STEPPER = [
    { icono: "file-clock", n: 2, label: "Cotización pendiente" },
    { icono: "send",       n: 3, label: "Enviadas" },
    { icono: "file-check", n: 4, label: "Aprobadas" },
    { icono: "receipt",    n: 0, label: "Facturadas" },
    { icono: "banknote",   n: 1, label: "Pagadas" }
  ];
  var ARCHIVOS = [
    { nombre: "Facturación", autor: "Kuantik Administrador", fecha: "10-01-2026", estatus: "Cargado" },
    { nombre: "Cobranza",    autor: "Ana García",            fecha: "12-01-2026", estatus: "Cargado" },
    { nombre: "Inventarios", autor: "Luis Mendoza",          fecha: "14-01-2026", estatus: "Pendiente" }
  ];
  var REPORTES = [
    { fecha: "14-01-2026, 03:30 p.m.", nombre: "Facturación", detalle: "-",             por: "administrador@kuantik.mx", estatus: "Conciliado" },
    { fecha: "15-01-2026, 10:10 a.m.", nombre: "Cobranza",    detalle: "2 diferencias", por: "ana@kuantik.mx",           estatus: "Pendiente" }
  ];

  function iconosVivos(surface, ctx) {
    if (!ctx || !ctx.shadow || !window.MutationObserver) return;
    new MutationObserver(function () {
      if (ctx.shadow.querySelector("i[data-lucide]")) KUIPreview.iconos(ctx.shadow);
    }).observe(surface, { childList: true, subtree: true });
  }

  /* `cfg(salida)` arma las opciones de montar con una función que escribe bajo el componente. */
  function montar(cfg, despues) {
    return function (surface, ctx) {
      if (!window.KTMatrizMeses) return;
      iconosVivos(surface, ctx);
      var host = surface.querySelector("[data-kmm-host]");
      var out = surface.querySelector("[data-kmm-salida]");
      function salida(t) { if (out) { out.hidden = false; out.textContent = t; } }
      var api = KTMatrizMeses.montar(host, cfg(salida));
      if (despues) despues(api, host);
      KUIPreview.iconos(ctx && ctx.shadow ? ctx.shadow : surface);
    };
  }

  function panel(salida) {
    return {
      archivos: ARCHIVOS, reportes: REPORTES,
      acciones: [
        { acc: "subir", icon: "upload", tip: "Subir", clase: "act-cielo", solo: "archivos" },
        { acc: "descargar", icon: "download", tip: "Descargar" }
      ],
      onAccion: function (acc, tipo, fila) { salida("onAccion(" + acc + ", " + tipo + "): " + fila.nombre + ". En el producto «descargar» emite KTModal.descarga()."); }
    };
  }

  /* Data Hub › ERP: un grupo con acción, un proyecto con engrane, stepper y panel. */
  function ERP(salida) {
    return {
      modulo: "datahub",
      arbol: {
        buscar: { placeholder: "Buscar proyecto" },
        grupos: [{
          label: "Proyectos",
          accion: { icon: "settings-2", tip: "Configurar relación", clase: "act-cielo", onClick: function () { salida("Acción del grupo: Configurar relación."); } },
          items: [
            { label: "Concentrado General", activo: true, gear: { tip: "Configurar proyecto", onClick: function (it) { salida("Engrane de «" + it.label + "»."); } } },
            { label: "Planta Norte" },
            { label: "Centro de distribución" }
          ]
        }],
        onItem: function (it) { salida("Proyecto activo: " + it.label + "."); }
      },
      stepper: { pasos: STEPPER },
      tabla: { datos: MESES, panel: panel(salida) }
    };
  }

  /* Link › Conciliación SAT: casillas por mes, grupo de contrapartes, el activo no cambia si no tiene datos. */
  function LINK(salida) {
    return {
      modulo: "clientes",
      arbol: {
        buscar: { placeholder: "Buscar proyecto" },
        grupos: [{ label: "CLIENTES", items: [
          { label: "Ingresos: PUE + PPD", activo: true },
          { label: "Anticipos" },
          { label: "Notas de crédito" }
        ] }],
        onItem: function (it) { if (!it.activo) { salida("«" + it.label + "» no tiene datos: el activo no cambia (onItem devuelve false)."); return false; } }
      },
      stepper: { pasos: STEPPER },
      tabla: { datos: MESES, checkbox: true, panel: panel(salida) }
    };
  }

  /* Grupos colapsables por contraparte (Expediente RFC · Alta) con botón en la barra del stepper. */
  function COLAPSABLE(salida) {
    return {
      modulo: "proveedores",
      arbol: {
        buscar: { placeholder: "Buscar contraparte" },
        grupos: [
          { label: "Manufacturas Bajío", colapsable: true, abierto: true, icono: "building-2",
            items: [{ label: "Suministro 2026", activo: true }, { label: "Mantenimiento" }] },
          { label: "Transportes La Merced", colapsable: true, abierto: false, icono: "building-2",
            items: [{ label: "Fletes" }] }
        ],
        onGrupo: function (g) { salida("Grupo «" + g.label + "»: " + (g.abierto ? "abierto" : "plegado") + "."); }
      },
      stepper: { pasos: STEPPER, boton: { icon: "list", label: "Mostrar solicitudes", onClick: function () { salida("Botón del stepper: Mostrar solicitudes."); } } },
      tabla: { datos: MESES.slice(0, 4), panel: panel(salida) }
    };
  }

  function abrePrimera(api, host) {
    var b = host.querySelector('[data-exp="0"]');
    if (b) b.click();
  }

  KUI.registrar({
    slug: "matriz-arbol-por-meses",
    nombre: "Matriz árbol × meses",
    categoria: "datos",
    alias: ["matriz", "meses", "árbol", "arbol", "erp", "conciliación", "conciliacion", "stepper", "E5", "kmm", "proyecto"],
    estado: "aprobado",

    descripcion:
      "La estructura E5: un árbol con buscador (un cuarto del ancho) junto al stepper de estados y la tabla de meses " +
      "(`KTTabla`) con fila desplegable Archivos | Reportes. La vista describe grupos, ítems, pasos y datos; " +
      "las columnas estándar son Mes · Última ejecución · Estado de carga · Estado de conciliación.",

    fuentes: [
      { tipo: "JS", ruta: "js/components/matriz-meses.js" },
      { tipo: "CSS", ruta: "css/components/matriz-meses.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/matriz-meses.md" }
    ],

    /* Mismo orden que plataforma.html. `card.css` pone la tarjeta blanca del
       árbol y del stepper; `chip.css`, la pastilla de carga y el punto de
       estado; `shell.css` y `datahub.css`, la paginación y la piel base de
       `.tabla-k`; `proceso-estado.js`, la animación del vacío de KTTabla. */
    assets: {
      css: [
        "css/base.css",
        "css/components/kit.css",
        "css/components/card.css",
        "css/components/checkbox.css",
        "css/components/tabla.css",
        "css/components/chip.css",
        "css/components/matriz-meses.css",
        "css/shell.css",
        "css/views/datahub.css"
      ],
      js: [
        "js/core/icons.js",
        "js/core/util.js",
        "js/components/kt-extra.js",
        "js/components/tabla.js",
        "js/components/proceso-estado.js",
        "js/components/matriz-meses.js"
      ]
    },
    modulo: "datahub",
    anchoPreview: true,

    /* La tarjeta del listado no cabe la rejilla entera: árbol y stepper, estáticos. */
    miniatura: {
      clase: "kui-surface--ancho",
      html:
'<div class="erp-grid" style="grid-template-columns:110px minmax(0,1fr);gap:var(--space-2)">' +
'<aside class="erp-tree"><div class="t-grupo"><i data-lucide="chevron-down"></i> Proyectos</div>' +
'<button type="button" class="t-item is-active">Concentrado</button><button type="button" class="t-item">Planta Norte</button></aside>' +
'<div class="erp-stepper">' +
'<div class="erp-paso tiene"><span class="p-ico"><i data-lucide="file-clock"></i></span><b>2</b><span>Pendientes</span></div>' +
'<div class="erp-paso tiene"><span class="p-ico"><i data-lucide="send"></i></span><b>3</b><span>Enviadas</span></div>' +
'<div class="erp-paso"><span class="p-ico"><i data-lucide="receipt"></i></span><b>0</b><span>Facturadas</span></div>' +
'</div></div>'
    },

    variantes: [
      { id: "erp", nombre: "Data Hub › ERP", clase: "kui-surface--ancho", html: HOST,
        init: montar(ERP),
        codigo: [
          { titulo: "HTML", txt: '<div id="erp-matriz"></div>' },
          { titulo: "JS", txt:
'KTMatrizMeses.montar(root.querySelector("#erp-matriz"), {\n' +
'  modulo: "datahub",\n' +
'  arbol: {\n' +
'    buscar: { id: "erp-buscar-proy", placeholder: "Buscar proyecto" },\n' +
'    grupos: [{\n' +
'      label: "Proyectos",\n' +
'      accion: { icon: "settings-2", tip: "Configurar relación", clase: "act-cielo", onClick: configurarRelacion },\n' +
'      items: [{ label: "Concentrado General", activo: true, gear: { tip: "Configurar proyecto", onClick: configurarProyecto } }]\n' +
'    }]\n' +
'  },\n' +
'  stepper: { pasos: d.stepper },                 // [{ icono, n, label }]\n' +
'  tabla: {\n' +
'    datos: d.meses,                              // [{ mes, ejec, carga, estado }] → columnas estándar\n' +
'    panel: {                                     // fila desplegable Archivos | Reportes\n' +
'      archivos: d.archivos, reportes: d.reportes,\n' +
'      acciones: [{ acc: "subir", icon: "upload", tip: "Subir", clase: "act-cielo", solo: "archivos" },\n' +
'                 { acc: "descargar", icon: "download", tip: "Descargar" }],\n' +
'      onAccion: function (acc, tipo, fila) { … }  // sin onAccion, «descargar» emite KTModal.descarga()\n' +
'    }\n' +
'  }\n' +
'});' }
        ] },
      { id: "abierta", nombre: "Con un mes desplegado", clase: "kui-surface--ancho", html: HOST,
        init: montar(ERP, abrePrimera),
        codigo: [{ titulo: "JS", txt:
'// Cada mes es una fila desplegable de KTTabla (chevron): abre el panel .erp-exp con las\n' +
'// pestañas Archivos | Reportes, sus tablas y las acciones por renglón (data-kmm-acc).\n' +
'// La vista no escribe el panel: lo arma KTMatrizMeses.panelHTML(panel).' }] },
      { id: "casillas", nombre: "Con casillas (Link › Conciliación SAT)", clase: "kui-surface--ancho", html: HOST,
        init: montar(LINK),
        codigo: [{ titulo: "JS", txt:
'KTMatrizMeses.montar(root.querySelector("#cls-matriz"), {\n' +
'  modulo: "clientes",\n' +
'  arbol: {\n' +
'    buscar: { placeholder: "Buscar proyecto" },\n' +
'    grupos: [{ label: "CLIENTES", items: D.proyectos.map(function (p, i) { return { label: p, activo: i === 0 }; }) }],\n' +
'    onItem: function (it) { if (!it.activo) { KT.toast("…"); return false; } }   // false: el activo no cambia\n' +
'  },\n' +
'  stepper: { pasos: D.stepper },\n' +
'  tabla: { datos: D.meses, checkbox: true, panel: { archivos: D.archivos, reportes: D.reportes } }\n' +
'});' }] },
      { id: "colapsable", nombre: "Grupos colapsables y botón del stepper", clase: "kui-surface--ancho", html: HOST,
        init: montar(COLAPSABLE),
        codigo: [{ titulo: "JS", txt:
'arbol: {\n' +
'  grupos: [\n' +
'    { label: "Manufacturas Bajío", colapsable: true, abierto: true, icono: "building-2", items: [...] },\n' +
'    { label: "Transportes La Merced", colapsable: true, abierto: false, icono: "building-2", items: [...] }\n' +
'  ],\n' +
'  onGrupo: function (g) { … }\n' +
'},\n' +
'stepper: { pasos: D.stepper, boton: { icon: "list", label: "Mostrar solicitudes", onClick: … } }' }] },
      { id: "vacia", nombre: "Sin meses", clase: "kui-surface--ancho", html: HOST,
        init: montar(function (salida) { var c = ERP(salida); c.tabla = { datos: [], panel: panel(salida) }; return c; }),
        codigo: [{ titulo: "JS", txt:
'// Sin datos, la tabla muestra el vacío único de KTTabla («No se encontraron resultados»\n' +
'// con la animación); el árbol y el stepper se quedan.\n' +
'tabla: { datos: [] }' }] }
    ],

    anatomia: {
      clase: "kui-surface--ancho",
      html: HOST,
      init: montar(ERP, abrePrimera),
      partes: [
        { sel: ".erp-tree", tipo: "zona", lado: "izq", etiqueta: ".erp-tree",
          desc: "Árbol en tarjeta: buscador, grupos e ítems (un cuarto del ancho, 240px)" },
        { sel: ".erp-tree input", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: "[data-kmm-buscar]",
          desc: "Buscador del árbol (arbol.buscar)" },
        { sel: ".t-grupo", tipo: "punto", lado: "izq", ancla: "centro", etiqueta: ".t-grupo",
          desc: "Grupo fijo o colapsable (.t-grupo--btn), con acción opcional a la derecha" },
        { sel: ".t-item.is-active", tipo: "punto", lado: "izq", ancla: "centro", etiqueta: ".t-item.is-active",
          desc: "Ítem activo (único); el engrane .t-gear si tiene `gear`" },
        { sel: ".erp-stepper", tipo: "zona", lado: "der", etiqueta: ".erp-stepper",
          desc: "Stepper de estados en tarjeta: un .erp-paso por paso (`tiene` cuando n > 0)" },
        { sel: "[data-kmm-tabla] .tabla-k", tipo: "zona", lado: "der", etiqueta: "[data-kmm-tabla]",
          desc: "KTTabla de meses con las columnas estándar; cada fila despliega el panel" },
        { sel: ".erp-carga", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".erp-carga",
          desc: "Estado de carga: barra n/5 (cargaHTML; `cargaDe` cambia el total)" },
        { sel: ".erp-estado", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".erp-estado",
          desc: "Estado de conciliación: punto de color por estatus (estadoHTML, chip.css)" },
        { sel: ".erp-exp", tipo: "zona", lado: "izq", etiqueta: ".erp-exp",
          desc: "Panel desplegado: pestañas Archivos | Reportes, tabla gris y acciones data-kmm-acc" }
      ]
    },

    props: [
      { nombre: "KTMatrizMeses.montar(host, opts)", tipo: "opción JS", def: "—",
        desc: "Monta la rejilla en <code>host</code> y devuelve <code>{ root, tabla, grupos, pintaArbol(), activo() }</code>." },
      { nombre: "modulo", tipo: "opción JS", def: "body[data-module]",
        desc: "Color de la KTTabla." },
      { nombre: "arbol.buscar", tipo: "opción JS", def: "—",
        desc: "<code>{ placeholder, id, onInput }</code>: el input del árbol (opcional)." },
      { nombre: "arbol.grupos[]", tipo: "opción JS", def: "—",
        desc: "<code>{ id, label, items: [{ id, label, activo, gear: { tip, onClick }, accion: { icon, tip, onClick } }], accion, colapsable, abierto, icono }</code>. Un grupo colapsable es un botón que pliega sus ítems." },
      { nombre: "arbol.extra · onItem · onGrupo", tipo: "opción JS", def: "—",
        desc: "<code>extra</code>: HTML propio de la vista bajo el árbol. <code>onItem(item, grupo)</code> devuelve <code>false</code> para no cambiar el activo. <code>onGrupo(grupo)</code> al plegar o abrir." },
      { nombre: "stepper", tipo: "opción JS", def: "—",
        desc: "<code>{ pasos: [{ n, icono, label }], boton: { id, icon, label, onClick } }</code>; el botón va en la barra del stepper." },
      { nombre: "entre", tipo: "opción JS", def: "—",
        desc: "HTML entre el stepper y la tabla (p. ej. los filtros de periodo del ERP)." },
      { nombre: "tabla", tipo: "opción JS", def: "columnas estándar",
        desc: "<code>{ datos, columnas, checkbox, acciones, paginacion, thead, cargaDe }</code>: lo que recibe KTTabla. Sin <code>columnas</code>, Mes · Última ejecución · Estado de carga · Estado de conciliación." },
      { nombre: "tabla.panel · tabla.expandible", tipo: "opción JS", def: "—",
        desc: "<code>panel: { archivos, reportes, acciones: [{ acc, icon, tip, clase, solo }], onAccion(acc, tipo, fila) }</code> arma la fila desplegable Archivos | Reportes; <code>expandible(fila)</code> es la alternativa cuando la vista despliega otra cosa." },
      { nombre: "cargaHTML · estadoHTML · barraHTML · panelHTML · stepperHTML", tipo: "opción JS", def: "—",
        desc: "Las celdas y bloques que el componente expone para columnas propias: barra n/de, punto de estado, porcentaje, panel y stepper." },
      { nombre: "data-kmm-*", tipo: "data", def: "—",
        desc: "Hooks namespaceados (R-14): <code>buscar</code>, <code>arbol</code>, <code>item</code>, <code>gear</code>, <code>item-acc</code>, <code>grupo</code>, <code>grupo-acc</code>, <code>stepper</code>, <code>tabla</code>, <code>tab</code>, <code>exp</code>, <code>acc</code>. Todo por delegación sobre la raíz: KTTabla repinta el cuerpo al desplegar." },
      { nombre: "erp-*", tipo: "clase", def: "—",
        desc: "El prefijo se conserva por historia (lo escriben siete vistas de cinco módulos): <code>.erp-grid</code> (240px + resto), <code>.erp-tree</code>, <code>.t-grupo</code> / <code>.t-item</code>, <code>.erp-stepper</code> / <code>.erp-paso</code>, <code>.erp-exp</code>." }
    ]
  });
})();
