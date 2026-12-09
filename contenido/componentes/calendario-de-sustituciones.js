/* ============================================================================
   CALENDARIO DE SUSTITUCIONES — `.kcs` · KTCalendarioSust
   Fuentes: js/components/calendario-sustituciones.js ·
            css/components/calendario-sustituciones.css
   Ficha: js/components/fichas/calendario-sustituciones.md
   ⏳ Nuevo (2026-11-19), pendiente de OK R-0 en el prototipo.
   Todas las variantes montan el componente con su API real: posiciones de
   tramos y marcas las calcula `montar`, no esta documentación.
   ============================================================================ */
"use strict";

(function () {

  /* ---- Datos de muestra --------------------------------------------------
     Inventados para la documentación (UUID, fechas e importes). Los resúmenes
     y los días cuadran con las fechas, como los calcula Ingresos / Egresos. */
  var MESES = [6, 7, 8, 9, 10, 11].map(function (m) { return { y: 2026, m: m }; });   // jul–dic 2026
  var OCT = { y: 2026, m: 9 };

  var POSTERIORES = {
    titulo: "Facturas de octubre sustituidas o canceladas después del cierre, por mes del primer movimiento",
    conteos: [
      { y: 2026, m: 10, n: 2, importe: 237160.5, id: "m24322",
        etiqueta: "Facturas de octubre con su primer movimiento en noviembre 2026" },
      { y: 2026, m: 11, n: 1, importe: 96415.8, id: "m24323",
        etiqueta: "Facturas de octubre con su primer movimiento en diciembre 2026" }
    ],
    cadenas: [
      { id: "cad:3f1a9c2e", resumen: "2 sustituciones, 47 días",
        etiqueta: "3F1A9C2E (cancelada) emitida el 6 Oct 2026, 39 días hasta su sustitución. " +
          "B72E04D1 (cancelada) emitida el 14 Nov 2026, 8 días hasta su sustitución. E5C8A713 (vigente) emitida el 22 Nov 2026.",
        nodos: [
          { uuid: "3f1a9c2e-7b44-4d1e-9a6c-0e2f5b8d1c47", fecha: { y: 2026, m: 9, d: 6 }, estado: "cancelada" },
          { uuid: "b72e04d1-58c3-4f0a-8e19-6d2a9c4b7e05", fecha: { y: 2026, m: 10, d: 14 }, estado: "cancelada" },
          { uuid: "e5c8a713-2d9f-4b6e-a1c0-93f7e4d2b618", fecha: { y: 2026, m: 10, d: 22 }, estado: "vigente" }
        ], fin: null },
      { id: "cad:91d0b6fa", resumen: "44 días",
        etiqueta: "91D0B6FA (cancelada) emitida el 20 Oct 2026, 44 días hasta su sustitución. 4C2F8E90 (vigente) emitida el 3 Dic 2026.",
        nodos: [
          { uuid: "91d0b6fa-3e27-4c85-b4d9-1a6e0f7c2b93", fecha: { y: 2026, m: 9, d: 20 }, estado: "cancelada" },
          { uuid: "4c2f8e90-6a1b-4d73-9e58-b0c3d7a1f264", fecha: { y: 2026, m: 11, d: 3 }, estado: "vigente" }
        ], fin: null },
      { id: "cad:a0e3d5c7", resumen: "24 días",
        etiqueta: "A0E3D5C7 (cancelada) emitida el 9 Oct 2026, 24 días hasta su cancelación. Cancelación total, sin factura sustituta.",
        nodos: [
          { uuid: "a0e3d5c7-9f12-4b68-8d4e-5c7a2b0e1f39", fecha: { y: 2026, m: 9, d: 9 }, estado: "cancelada" }
        ], fin: { y: 2026, m: 10, d: 2 } }
    ]
  };

  var ANTERIORES = {
    titulo: "Facturas de meses anteriores sustituidas en octubre, por mes de la factura original",
    conteos: [
      { y: 2026, m: 7, n: 1, importe: 41870, id: "m24319",
        etiqueta: "Facturas de octubre cuya cadena de sustitución inicia en agosto 2026" }
    ],
    cadenas: [
      { id: "cad:5b9e21c4", resumen: "64 días",
        etiqueta: "5B9E21C4 (cancelada) emitida el 12 Ago 2026, 64 días hasta su sustitución. C3A7F6E2 (vigente) emitida el 15 Oct 2026.",
        nodos: [
          { uuid: "5b9e21c4-0d6a-4f37-b2e8-7c1f9a3d6e50", fecha: { y: 2026, m: 7, d: 12 }, estado: "cancelada" },
          { uuid: "c3a7f6e2-41b9-4e0d-8a75-2f6c0d9b1e83", fecha: { y: 2026, m: 9, d: 15 }, estado: "vigente" }
        ], fin: null }
    ]
  };

  function con(extra) {
    var o = { meses: MESES, actual: OCT, grupos: [POSTERIORES] };
    for (var k in extra) o[k] = extra[k];
    return o;
  }

  var HOST = '<div data-kcs-host style="width:100%"></div>';

  function monta(cfg) {
    return function (surface) {
      if (window.KTCalendarioSust) KTCalendarioSust.montar(surface.querySelector("[data-kcs-host]"), cfg());
    };
  }

  /* Presentación pura: avisa del `id` y quien lo monta repinta con `seleccion`. */
  function interactivo(surface) {
    if (!window.KTCalendarioSust) return;
    var host = surface.querySelector("[data-kcs-host]");
    function pinta(sel) {
      KTCalendarioSust.montar(host, con({ seleccion: sel, alElegir: pinta }));
    }
    pinta("m24322");
  }

  KUI.registrar({
    slug: "calendario-de-sustituciones",
    nombre: "Calendario de sustituciones",
    categoria: "datos",
    alias: ["timeline", "linea de tiempo", "sustituciones", "cancelaciones", "cadena", "gantt", "kcs", "calendario"],
    estado: "pendiente de OK R-0",

    descripcion:
      "Línea de tiempo por meses de las **cadenas de sustitución** de un periodo: cuántas facturas se sustituyen o cancelan " +
      "en cada mes y cuánto estuvo vigente cada una. Es presentación pura: recibe meses, conteos y cadenas ya calculados.",

    fuentes: [
      { tipo: "JS", ruta: "js/components/calendario-sustituciones.js" },
      { tipo: "CSS", ruta: "css/components/calendario-sustituciones.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/calendario-sustituciones.md" }
    ],
    assets: {
      css: ["css/base.css", "css/components/calendario-sustituciones.css"],
      js: ["js/core/icons.js", "js/core/util.js", "js/components/calendario-sustituciones.js"]
    },
    modulo: "clientes",
    anchoPreview: true,

    /* La rejilla mide al menos 250px + 88px por mes: en la tarjeta del listado
       se monta con tres meses y reducida, para que se lean meses y tramos. */
    miniatura: {
      clase: "kui-surface--ancho",
      html: '<div data-kcs-host style="width:600px;zoom:.56"></div>',
      init: monta(function () {
        return con({ interactivo: false, meses: MESES.slice(3),
          grupos: [{ titulo: POSTERIORES.titulo, conteos: POSTERIORES.conteos, cadenas: POSTERIORES.cadenas.slice(0, 2) }] });
      })
    },

    variantes: [
      { id: "interactivo", nombre: "Interactivo", clase: "kui-surface--ancho",
        html: HOST,
        init: interactivo,
        codigo: [
          { titulo: "JS", txt:
'// Por omisión conteos y tramos son <button> con aria-pressed. El componente\n' +
'// solo avisa del id elegido; quien lo monta decide qué significa y repinta.\n' +
'function pinta(sel) {\n' +
'  KTCalendarioSust.montar(host, {\n' +
'    meses: [{ y: 2026, m: 6 }, /* … */ { y: 2026, m: 11 }],   // m: 0 = enero\n' +
'    actual: { y: 2026, m: 9 },                                 // mes analizado\n' +
'    seleccion: sel,\n' +
'    grupos: [{\n' +
'      titulo: "Facturas de octubre sustituidas o canceladas después del cierre, …",\n' +
'      conteos: [{ y: 2026, m: 10, n: 2, importe: 237160.5, id: "m24322", etiqueta: "…" }],\n' +
'      cadenas: [{\n' +
'        id: "cad:3f1a9c2e", etiqueta: "3F1A9C2E (cancelada) emitida el 6 Oct 2026, …",\n' +
'        resumen: "2 sustituciones, 47 días",\n' +
'        nodos: [\n' +
'          { uuid: "3f1a9c2e-…", fecha: { y: 2026, m: 9, d: 6 }, estado: "cancelada" },\n' +
'          { uuid: "b72e04d1-…", fecha: { y: 2026, m: 10, d: 14 }, estado: "cancelada" },\n' +
'          { uuid: "e5c8a713-…", fecha: { y: 2026, m: 10, d: 22 }, estado: "vigente" }\n' +
'        ],\n' +
'        fin: null      // { y, m, d }: cancelación sin factura sustituta\n' +
'      }]\n' +
'    }],\n' +
'    alElegir: pinta\n' +
'  });\n' +
'  KT.icons();   // íconos de estado: circle-check / ban\n' +
'}' }
        ] },
      { id: "informativo", nombre: "Informativo", clase: "kui-surface--ancho",
        html: HOST,
        init: monta(function () { return con({ interactivo: false }); }),
        codigo: [
          { titulo: "JS", txt:
'// Validación de relaciones › Ingresos / Egresos: el calendario informa, no\n' +
'// filtra. Conteos y tramos son <span class="… is-info"> con su tooltip.\n' +
'KTCalendarioSust.montar(host, {\n' +
'  meses: meses,\n' +
'  actual: { y: P.y, m: P.m },\n' +
'  interactivo: false,\n' +
'  grupos: [{ titulo: titulo, cadenas: cadenas, conteos: conteos }]\n' +
'});' }
        ] },
      { id: "atenuado", nombre: "Grupo atenuado", clase: "kui-surface--ancho",
        html: HOST,
        init: monta(function () {
          var ant = {}; for (var k in ANTERIORES) ant[k] = ANTERIORES[k];
          ant.atenuado = true;
          return con({ interactivo: false, grupos: [ant, POSTERIORES] });
        }),
        codigo: [
          { titulo: "JS", txt:
'// `atenuado` pinta el grupo al 30 % de opacidad (.is-atenuado) sin dejar de\n' +
'// ser usable: señala que es de la otra etapa del periodo.\n' +
'grupos: [\n' +
'  { titulo: "Facturas de meses anteriores sustituidas en octubre, …",\n' +
'    atenuado: true, conteos: conteosAnt, cadenas: cadenasAnt },\n' +
'  { titulo: "Facturas de octubre sustituidas o canceladas después del cierre, …",\n' +
'    conteos: conteosPost, cadenas: cadenasPost }\n' +
']' }
        ] },
      { id: "vacio", nombre: "Sin cadenas", clase: "kui-surface--ancho",
        html: HOST,
        init: monta(function () {
          return con({ grupos: [{ titulo: POSTERIORES.titulo, conteos: [], cadenas: [] }] });
        }),
        codigo: [
          { titulo: "JS", txt:
'// Sin cadenas en ningún grupo, solo el mensaje (`vacio` lo reemplaza).\n' +
'KTCalendarioSust.montar(host, { meses: meses, actual: actual, grupos: [{ titulo: t, cadenas: [] }] });' },
          { titulo: "HTML que emite", txt:
'<p class="kcs-vacio">Sin sustituciones ni cancelaciones en el periodo.</p>' }
        ] }
    ],

    anatomia: {
      clase: "kui-surface--ancho",
      html: HOST,
      /* Tres meses (oct–dic, donde viven las cadenas) para que el calendario no
         se desborde del lienzo de la anatomía y las etiquetas queden fuera. */
      init: monta(function () {
        return con({ seleccion: "m24322", meses: MESES.slice(3) });
      }),
      partes: [
        { sel: ".kcs-mes.is-actual", tipo: "punto", lado: "der", ancla: "inicio", etiqueta: ".kcs-mes.is-actual",
          desc: "Mes analizado: fondo --color-superficie-50 y filete superior --accent-tabla" },
        { sel: ".kcs-grupo", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kcs-grupo",
          desc: "Título del grupo en negrita, columna de rótulos de 250–300px" },
        { sel: ".kcs-conteo", tipo: "zona", lado: "der", etiqueta: ".kcs-conteo",
          desc: "Facturas e importe del mes; elegido con --accent-tabla-a10" },
        { sel: ".kcs-cadena", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kcs-cadena",
          desc: "Facturas en orden: ícono de estado (circle-check verde · ban rojo) + UUID corto" },
        { sel: ".kcs-pista:nth-child(12) .kcs-tramo", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".kcs-tramo",
          desc: "Vigencia de emisión a sustitución, píldora 8px en --accent-100; los siguientes al 70 %" },
        { sel: ".kcs-resumen", tipo: "punto", lado: "der", ancla: "fin", etiqueta: ".kcs-resumen",
          desc: "«2 sustituciones, 47 días»: a la derecha de la línea o a su izquierda si no cabe" },
        { sel: ".kcs-leyenda", tipo: "zona", lado: "izq", etiqueta: ".kcs-leyenda",
          desc: "Leyenda centrada, como .ws-chart-leyenda" }
      ]
    },

    props: [
      { nombre: "KTCalendarioSust.montar(host, cfg)", tipo: "opción JS", def: "—",
        desc: "Pinta en <code>host</code>. El host se reutiliza entre pintados: la delegación de clics se ata una vez." },
      { nombre: "cfg.meses · cfg.actual", tipo: "opción JS", def: "—",
        desc: "<code>[{ y, m }]</code> con <code>m</code> de 0 a 11, una columna por mes (mín. 88px); <code>actual</code> es el mes analizado y se resalta." },
      { nombre: "cfg.grupos[]", tipo: "opción JS", def: "—",
        desc: "<code>{ titulo, atenuado, conteos, cadenas }</code>: un renglón de título con un conteo por mes y un renglón por cadena." },
      { nombre: "conteos[]", tipo: "opción JS", def: "—",
        desc: "<code>{ y, m, n, importe, id, etiqueta }</code>: número de facturas e importe (<code>KT.util.money</code>) del mes." },
      { nombre: "cadenas[]", tipo: "opción JS", def: "—",
        desc: "<code>{ id, etiqueta, resumen, nodos: [{ uuid, fecha: { y, m, d }, estado }], fin }</code>. <code>estado</code>: <code>\"vigente\"</code> o <code>\"cancelada\"</code>. Con <code>fin</code> (cancelación sin sustituta) dibuja un solo tramo." },
      { nombre: "cfg.seleccion · cfg.alElegir(id)", tipo: "opción JS", def: "null · —",
        desc: "Conteo o cadena marcada (<code>aria-pressed</code>) y aviso del <code>id</code> elegido. Qué significa elegir lo decide quien lo monta." },
      { nombre: "cfg.interactivo", tipo: "opción JS", def: "true",
        desc: "<code>false</code>: conteos y tramos son <code>&lt;span class=\"… is-info\"&gt;</code> informativos, sin botones. Lo usa Ingresos / Egresos." },
      { nombre: "grupos[].atenuado", tipo: "opción JS", def: "false",
        desc: "El grupo se ve al 30 % (<code>.is-atenuado</code>) y sigue siendo usable." },
      { nombre: "cfg.vacio", tipo: "opción JS", def: '"Sin sustituciones ni cancelaciones en el periodo."',
        desc: "Mensaje (<code>.kcs-vacio</code>) cuando ningún grupo trae cadenas." },
      { nombre: "data-tip", tipo: "atributo", def: "—",
        desc: "UUID completo, estado de la factura y etiqueta de conteos y tramos van en el tooltip de plataforma. Dentro del preview no aparece: el tooltip delega en <code>document</code>." },
      { nombre: "aria-pressed · aria-label", tipo: "aria", def: "—",
        desc: "En los botones; el <code>aria-label</code> del tramo describe cada factura, su estado y los días que estuvo vigente." }
    ]
  });
})();
