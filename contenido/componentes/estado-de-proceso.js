/* ============================================================================
   ESTADO DE PROCESO — `.kpe` · KTProcesoEstado
   Fuentes: js/components/proceso-estado.js · css/components/proceso-estado.css
   Ficha: js/components/fichas/proceso-estado.md
   ----------------------------------------------------------------------------
   Las variantes montan el componente con su API real. Tres cosas propias de la
   documentación, ninguna del producto:
     · Las rutas de la ilustración (Lottie, video) se arman relativas al
       DOCUMENTO; aquí el documento es la biblioteca, así que se les antepone
       `KUIPreview.REPO`. En el producto se escriben tal cual («assets/…»), que
       es lo que muestra «Ver código».
     · `pintaPasos` llama a `KT.icons()`, que no entra al shadow root: un
       MutationObserver repasa los íconos de la superficie al repintar.
     · Al montar una variante se cancela la anterior, para que no siga su
       animación de 45 s fuera de la vista.
   ============================================================================ */
"use strict";

(function () {

  var REPO = KUIPreview.REPO;
  var LOTTIE = "assets/animaciones/estado-de-cuenta-lottie.json";
  var VIDEO = "assets/videos/estado-de-cuenta-fondo-blanco.mp4";
  var HOST = '<div data-kpe-host></div>';

  /* Pasos y duración reales de Estados de cuenta › Importar transacciones
     (bancos-drawers.js): el peso de cada paso son los cuadros de su capa en el
     JSON y la duración, la del JSON. */
  var PASOS_ESTADO = [
    { t: "Subiendo el archivo", w: 360 },
    { t: "Validando el RFC", w: 450 },
    { t: "Leyendo el documento", w: 360 },
    { t: "Extrayendo los movimientos", w: 390 },
    { t: "Clasificando cargos y abonos", w: 390 },
    { t: "Guardando la información", w: 450 }
  ];

  var vivo = null;
  function corre(p) {
    if (vivo && vivo !== p) { try { vivo.cancelar(); } catch (e) {} }
    vivo = p;
    return p;
  }

  function iconosVivos(surface, ctx) {
    if (!ctx || !ctx.shadow || !window.MutationObserver) return;
    new MutationObserver(function () {
      if (ctx.shadow.querySelector("i[data-lucide]")) KUIPreview.iconos(ctx.shadow);
    }).observe(surface, { childList: true, subtree: true });
  }

  function monta(cfg, despues) {
    return function (surface, ctx) {
      if (!window.KTProcesoEstado) return;
      iconosVivos(surface, ctx);
      var p = corre(KTProcesoEstado.montar(surface.querySelector("[data-kpe-host]"), cfg()));
      if (despues) despues(p);
    };
  }

  /* ---- Fotograma fijo para la anatomía y la miniatura ---------------------
     El mismo markup que emite `montar` (placeholder del documento, 52 %, paso 4
     en curso), congelado para que las anotaciones no persigan una animación. */
  function docHTML() {
    var l = "";
    for (var i = 0; i < 9; i++) l += '<span class="kpe__linea' + (i === 0 ? " kpe__linea--tit" : "") + '" style="--i:' + i + '"></span>';
    return '<div class="kpe__doc" aria-hidden="true">' + l + '<span class="kpe__scan"></span></div>';
  }
  function pasoHTML(t, cls) {
    return '<li class="kpe__paso ' + cls + '"><span class="kpe__ico">' +
      (cls === "is-hecho" ? '<i data-lucide="check"></i>' : "") + "</span>" + t + "</li>";
  }
  var PASOS_DEF = ["Subiendo el archivo", "Validando el RFC", "Leyendo el documento",
    "Extrayendo los movimientos", "Clasificando cargos y abonos", "Guardando la información"];
  function barraHTML(pct) {
    return '<div class="kpe__pct" aria-hidden="true">' + pct + "%</div>" +
      '<div class="kpe__bar" role="progressbar" aria-label="Avance del procesamiento" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '">' +
      '<i style="width:' + pct + '%"></i></div>';
  }
  var FOTOGRAMA =
    '<div class="kpe">' +
      '<h3 class="kpe__tit">Procesando el estado de cuenta</h3>' +
      '<p class="kpe__sub">estado-de-cuenta-octubre-2026.pdf</p>' +
      docHTML() + barraHTML(52) +
      '<ul class="kpe__pasos">' + PASOS_DEF.map(function (t, k) {
        return pasoHTML(t, k < 3 ? "is-hecho" : k === 3 ? "is-actual" : "");
      }).join("") + "</ul>" +
      '<p class="sr-only" role="status" aria-live="polite">Extrayendo los movimientos</p>' +
      '<div class="kpe__acciones"><button type="button" class="kt-btn kt-btn--gris" data-kpe-cancelar><i data-lucide="x"></i> Cancelar</button></div>' +
    "</div>";

  KUI.registrar({
    slug: "estado-de-proceso",
    nombre: "Estado de proceso",
    categoria: "retroalimentacion",
    alias: ["procesando", "procesando documento", "loader", "spinner", "cargando", "progreso",
            "recuperando resultados", "animacion", "kpe", "lottie"],
    estado: "aprobado",

    descripcion:
      "Animación de estatus mientras un documento se procesa: ilustración, porcentaje, barra y pasos, ~45 s. " +
      "Su variante **compacta** («Recuperando resultados...») es el estado de carga de cualquier tabla o gráfica. " +
      "No procesa nada: quien la monta hace el trabajo y decide qué pasa en `onFin`.",

    fuentes: [
      { tipo: "JS", ruta: "js/components/proceso-estado.js" },
      { tipo: "CSS", ruta: "css/components/proceso-estado.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/proceso-estado.md" }
    ],
    assets: {
      css: ["css/base.css", "css/components/kit.css", "css/components/proceso-estado.css"],
      js: ["js/core/icons.js", "js/core/util.js", "js/components/proceso-estado.js"]
    },
    modulo: "datahub",
    anchoPreview: true,

    miniatura: {
      html:
        '<div class="kpe" style="padding-top:0;padding-bottom:0">' + barraHTML(52) +
        '<ul class="kpe__pasos">' + pasoHTML("Leyendo el documento", "is-hecho") +
        pasoHTML("Extrayendo los movimientos", "is-actual") + pasoHTML("Clasificando cargos y abonos", "") +
        "</ul></div>",
      clase: "kui-surface--ancho"
    },

    variantes: [
      { id: "procesando", nombre: "Procesando documento", clase: "kui-surface--ancho",
        html: HOST,
        init: monta(function () {
          return {
            titulo: "Procesando el estado de cuenta",
            subtitulo: "estado-de-cuenta-octubre-2026.pdf",
            duracion: 45000,
            onCancelar: function () {}
          };
        }),
        codigo: [
          { titulo: "JS", txt:
'// Sin `ilustracion`: el documento que se escanea (placeholder).\n' +
'// Sin `pasos`: KTProcesoEstado.PASOS_ESTADO_DE_CUENTA.\n' +
'var p = KTProcesoEstado.montar(host, {\n' +
'  titulo: "Procesando el estado de cuenta",\n' +
'  subtitulo: archivo.name,\n' +
'  duracion: 45000,\n' +
'  onFin: function () { /* el trabajo real ya terminó: siguiente paso */ },\n' +
'  onCancelar: function () { /* aparece «Cancelar» solo si se pasa */ }\n' +
'});\n' +
'\n' +
'// Si el contenedor se cierra (drawer, modal), quien la monta la detiene:\n' +
'p.cancelar();' }
        ] },
      { id: "lottie", nombre: "Ilustración Lottie", clase: "kui-surface--ancho",
        html: HOST,
        init: monta(function () {
          return {
            titulo: "Procesando el estado de cuenta",
            subtitulo: "estado-de-cuenta-octubre-2026.pdf",
            duracion: 40000,
            pasos: PASOS_ESTADO,
            ilustracion: { lottie: REPO + LOTTIE, nativa: true }
          };
        }),
        codigo: [
          { titulo: "JS", txt:
'// Estados de cuenta › Importar transacciones (bancos-drawers.js).\n' +
'// `nativa`: el JSON corre a su velocidad; la duración y el peso de cada paso\n' +
'// son los del JSON (los cuadros de cada capa).\n' +
'var p = KTProcesoEstado.montar(host, {\n' +
'  titulo: "Procesando el estado de cuenta",\n' +
'  subtitulo: archivo.name,\n' +
'  duracion: 40000,\n' +
'  pasos: [\n' +
'    { t: "Subiendo el archivo", w: 360 },\n' +
'    { t: "Validando el RFC", w: 450 },\n' +
'    { t: "Leyendo el documento", w: 360 },\n' +
'    { t: "Extrayendo los movimientos", w: 390 },\n' +
'    { t: "Clasificando cargos y abonos", w: 390 },\n' +
'    { t: "Guardando la información", w: 450 }\n' +
'  ],\n' +
'  ilustracion: { lottie: "assets/animaciones/estado-de-cuenta-lottie.json", nativa: true },\n' +
'  onFin: leer\n' +
'});' }
        ] },
      { id: "video", nombre: "Video con fondo blanco", clase: "kui-surface--ancho",
        html: HOST,
        init: monta(function () {
          return {
            titulo: "Procesando el estado de cuenta",
            subtitulo: "estado-de-cuenta-octubre-2026.pdf",
            duracion: 28000,
            ilustracion: { video: REPO + VIDEO, fondo: "blanco" }
          };
        }),
        codigo: [
          { titulo: "JS", txt:
'// El video va mudo, en bucle y a la velocidad que lo hace durar `duracion`\n' +
'// (entre 0.5× y 2×). fondo: "blanco" lo funde con la superficie\n' +
'// (mix-blend-mode: multiply). Si no carga, queda el placeholder.\n' +
'var p = KTProcesoEstado.montar(host, {\n' +
'  titulo: "Procesando el estado de cuenta",\n' +
'  subtitulo: archivo.name,\n' +
'  duracion: 28000,\n' +
'  ilustracion: {\n' +
'    video: "assets/videos/estado-de-cuenta-fondo-blanco.mp4",\n' +
'    fondo: "blanco"\n' +
'  }\n' +
'});' }
        ] },
      { id: "error", nombre: "Error · fallar()", clase: "kui-surface--ancho",
        html: HOST,
        /* Acelerado para la documentación: falla al 25 % de 4 s, en «Validando
           el RFC», como la causa «RFC» de Estados de cuenta (al 25 % de 40 s). */
        init: monta(function () {
          return {
            titulo: "Procesando el estado de cuenta",
            subtitulo: "estado-de-cuenta-rfc.pdf",
            duracion: 4000,
            pasos: PASOS_ESTADO,
            ilustracion: { lottie: REPO + LOTTIE, nativa: true }
          };
        }, function (p) {
          setTimeout(function () { if (p === vivo) p.fallar(); }, 1000);
        }),
        codigo: [
          { titulo: "JS", txt:
'// El proceso real falló: se detiene la animación y el paso en curso queda\n' +
'// en rojo, igual que la barra. Devuelve el índice del paso.\n' +
'var idx = p.fallar();\n' +
'\n' +
'// Estados de cuenta, además, cambia el título y explica la causa en un modal:\n' +
'q(".kpe__tit").textContent = "Procesamiento interrumpido";' }
        ] },
      { id: "compacta", nombre: "Compacta · Recuperando resultados", clase: "kui-surface--ancho",
        html: HOST,
        init: monta(function () {
          return { compacta: true, texto: "Recuperando resultados...", ilustracion: { lottie: REPO + LOTTIE } };
        }),
        codigo: [
          { titulo: "JS", txt:
'// Estado de carga de una tabla, una gráfica o una lista (REPSE, Fiscal › IVA,\n' +
'// Anexo 20, gestor documental). Solo ilustración y texto: no avanza ni termina\n' +
'// sola; quien la monta pinta su contenido en el host cuando llegan los datos.\n' +
'var c = KTProcesoEstado.montar(host, {\n' +
'  compacta: true,\n' +
'  texto: "Recuperando resultados...",\n' +
'  ilustracion: { lottie: "assets/animaciones/estado-de-cuenta-lottie.json" }\n' +
'});\n' +
'// …al llegar los datos\n' +
'c.cancelar();\n' +
'pinta();' }
        ] }
    ],

    anatomia: {
      clase: "kui-surface--ancho",
      html: FOTOGRAMA,
      partes: [
        { sel: ".kpe__tit", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kpe__tit",
          desc: "titulo · --text-md en --font-bold; «Procesando documento...» por omisión" },
        { sel: ".kpe__sub", tipo: "punto", lado: "der", ancla: "fin", etiqueta: ".kpe__sub",
          desc: "subtitulo opcional, --text-xs; suele ser el nombre del archivo" },
        { sel: ".kpe__doc", tipo: "zona", lado: "izq", etiqueta: ".kpe__doc",
          desc: "Placeholder 150×190: líneas que se «leen» y barra de lectura. Lo sustituye .kpe__media (video o Lottie)" },
        { sel: ".kpe__pct", tipo: "punto", lado: "der", etiqueta: ".kpe__pct",
          desc: "Porcentaje en --text-lg, --color-primary; aria-hidden" },
        { sel: ".kpe__bar", tipo: "zona", lado: "der", etiqueta: ".kpe__bar",
          desc: 'role="progressbar", máx. 420px, 8px; .is-error la pinta de rojo' },
        { sel: ".kpe__paso.is-hecho", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".is-hecho",
          desc: "Círculo verde con ✓" },
        { sel: ".kpe__paso.is-actual", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".is-actual",
          desc: "Aro --color-primary que gira; texto en peso medio" },
        { sel: ".kpe__paso:last-child", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kpe__paso",
          desc: "Pendiente: círculo vacío, texto en --color-gris-suave" },
        { sel: ".kpe__acciones", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".kpe__acciones",
          desc: "«Cancelar» (kt-btn--gris), solo si se pasa onCancelar" }
      ]
    },

    props: [
      { nombre: "KTProcesoEstado.montar(host, cfg)", tipo: "opción JS", def: "—",
        desc: "Pinta en <code>host</code> y arranca. Devuelve <code>{ cancelar, terminar, fallar, avance }</code>." },
      { nombre: "cfg.titulo · cfg.subtitulo", tipo: "opción JS", def: '"Procesando documento..." · —',
        desc: "Textos de arriba. El subtítulo suele ser el nombre del archivo." },
      { nombre: "cfg.duracion", tipo: "opción JS", def: "45000",
        desc: "Milisegundos. El avance es lineal y se reparte entre los pasos según su peso." },
      { nombre: "cfg.pasos", tipo: "opción JS", def: "PASOS_ESTADO_DE_CUENTA",
        desc: "<code>[{ t, w }]</code>: rótulo y peso relativo. Por omisión, los seis de un estado de cuenta (8 · 10 · 20 · 35 · 17 · 10)." },
      { nombre: "cfg.ilustracion.video · fondo", tipo: "opción JS", def: "—",
        desc: "<code>&lt;video&gt;</code> mudo en bucle de 200×200 cuya velocidad se ajusta a <code>duracion</code> (0.5×–2×). <code>fondo: \"blanco\"</code> lo funde con la superficie (<code>.kpe__media--claro</code>). Si no carga, placeholder." },
      { nombre: "cfg.ilustracion.lottie · segmentos · final · nativa", tipo: "opción JS", def: "—",
        desc: "Animación Lottie en SVG (lottie-web 5.12.2 bajo demanda). <code>segmentos</code> la sincroniza por paso, <code>final</code> se reproduce al 100 %, <code>nativa</code> la deja a la velocidad del JSON. La ficha la marca ⏳ pendiente de OK R-0." },
      { nombre: "cfg.onFin", tipo: "evento", def: "—",
        desc: "≈0.6 s después de marcar el último paso. No se llama si antes hubo <code>cancelar()</code> o <code>fallar()</code>." },
      { nombre: "cfg.onCancelar", tipo: "evento", def: "—",
        desc: "Si se pasa, aparece «Cancelar» (<code>.kpe__acciones</code>); el clic detiene la animación y lo llama." },
      { nombre: "cfg.compacta · cfg.texto", tipo: "opción JS", def: 'false · "Recuperando resultados..."',
        desc: "Variante compacta (<code>.kpe--compacta</code>): ilustración de 120px y texto, sin pasos, porcentaje ni barra; no avanza ni termina sola." },
      { nombre: "p.cancelar() · p.terminar()", tipo: "opción JS", def: "—",
        desc: "<code>cancelar</code> detiene sin llamar a <code>onFin</code> (obligatorio si se cierra el contenedor). <code>terminar</code> salta al 100 % (pruebas)." },
      { nombre: "p.fallar() · p.avance()", tipo: "opción JS", def: "—",
        desc: "<code>fallar</code> detiene y marca el paso en curso con <code>.is-error</code> y la barra en rojo; devuelve el índice. <code>avance</code> da la fracción 0-1." },
      { nombre: "KTProcesoEstado.cargaLottie()", tipo: "opción JS", def: "—",
        desc: "Promesa con <code>lottie</code>: una sola carga de lottie-web por página. La usa también el vacío animado de <code>KTTabla</code>." },
      { nombre: "kpe__paso.is-hecho · .is-actual · .is-error", tipo: "clase", def: "—",
        desc: "Estado de cada paso: círculo verde con ✓, aro que gira en <code>--color-primary</code>, o círculo rojo con ✕." },
      { nombre: "role · aria-live", tipo: "aria", def: '"status" · "polite"',
        desc: "Región viva <code>.sr-only</code> que anuncia el cambio de paso, el fin y el error, no cada 1 %. La barra es <code>progressbar</code> con <code>aria-valuenow</code>." }
    ]
  });
})();
