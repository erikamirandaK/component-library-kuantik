/* ============================================================================
   ENVIAR A — `KTEnviarA` · `.kea-alta` · `.kea-vacio` (+ `.kpc-tabla`, `.kdoc-acc__*`)
   Fuentes: js/components/enviar-a.js · css/components/enviar-a.css
   API `montar` desde el 2026-12-09 (`27d5cd0`; `mount` hasta el cierre de la ronda 2).
   Ficha: js/components/fichas/enviar-a.md
   Nació en la ronda 2 de la auditoría de patrones (2026-12-09, `03f733e`): el
   paso «Seleccionar destinatarios» que los drawers de compartir de Perfil de
   Cumplimiento, Perfil de Operación y Perfil de empresa copiaban clase por clase.
   ----------------------------------------------------------------------------
   Las variantes montan el componente con su API real. Propio de la
   documentación, no del producto:
     · los usuarios internos salen de `KT_DH.docs.usuariosInternos`; aquí se
       siembra un directorio de muestra si la biblioteca no cargó el dataset;
     · las dos capas que el paso abre sobre el drawer —«Personalizada» de la
       vigencia (KTVigencia.abrirPerso) y «Compartir con otro RFC» (KTPickRFC)—
       se montan en `document`, fuera del shadow root: aquí se ven sin piel.
       Están documentadas en «Capa apilada»;
     · `onEnviar` escribe la selección bajo el componente en vez de cerrar un
       drawer y emitir el acuse (`KTModal.dialog`), que es lo que hace el producto;
     · el componente repinta su árbol con `KT.icons()`, que no entra al shadow
       root: un MutationObserver repasa los íconos de la superficie.
   ============================================================================ */
"use strict";

(function () {

  var HOST = '<div data-kea-host></div>' +
    '<p data-kea-salida hidden style="margin:var(--space-2) 0 0;font-size:var(--text-xs);color:var(--color-gris)"></p>';

  /* Directorio de muestra (inventado, ninguna persona real). */
  var USUARIOS = [
    { nombre: "Ximena López", correo: "ximena@kuantik.mx" },
    { nombre: "Luis Mendoza", correo: "luis@kuantik.mx" },
    { nombre: "Ana García", correo: "ana@kuantik.mx" },
    { nombre: "Rodrigo Salas", correo: "rodrigo@kuantik.mx" }
  ];

  function siembra() {
    window.KT_DH = window.KT_DH || {};
    KT_DH.docs = KT_DH.docs || {};
    if (!KT_DH.docs.usuariosInternos) KT_DH.docs.usuariosInternos = USUARIOS;
  }

  function iconosVivos(surface, ctx) {
    if (!ctx || !ctx.shadow || !window.MutationObserver) return;
    new MutationObserver(function () {
      if (ctx.shadow.querySelector("i[data-lucide]")) KUIPreview.iconos(ctx.shadow);
    }).observe(surface, { childList: true, subtree: true });
  }

  /* Monta el paso con `opts` y, si se pide, deja destinatarios ya agregados. */
  function montar(opts, despues) {
    return function (surface, ctx) {
      if (!window.KTEnviarA) return;
      siembra();
      iconosVivos(surface, ctx);
      var host = surface.querySelector("[data-kea-host]");
      var salida = surface.querySelector("[data-kea-salida]");
      var api = KTEnviarA.montar(host, Object.assign({
        onCancelar: function () { if (salida) { salida.hidden = false; salida.textContent = "Cancelar: en el producto cierra el drawer."; } },
        onEnviar: function (sel) {
          if (!salida) return;
          salida.hidden = false;
          salida.textContent = "onEnviar(sel): " + sel.n + " destinatario" + (sel.n === 1 ? "" : "s") +
            (sel.vence ? " · vence el " + sel.vence : " · sin vigencia") +
            (sel.mensaje ? " · mensaje: «" + sel.mensaje + "»" : "") +
            ". En el producto el drawer se cierra y se emite el acuse (KTModal.dialog).";
        }
      }, opts || {}));
      api.pinta();   // como el drawer al entrar al paso ②: montar no pinta solo
      if (despues) despues(api, host);
      KUIPreview.iconos(ctx && ctx.shadow ? ctx.shadow : surface);
    };
  }

  var CUMPLIMIENTO = {
    aviso: { icon: "id-card", html: "Compartes <b>3 categorías</b> y <b>12 documentos</b> de tu perfil de cumplimiento." },
    vacio: "Todavía no has elegido con quién compartir tu perfil.",
    boton: { icon: "share-2", label: "Compartir perfil" }
  };

  var DOS = [
    { tipo: "interno", nombre: "Ximena López", ref: "ximena@kuantik.mx" },
    { tipo: "correo", nombre: "", ref: "contador@despacho-externo.mx" }
  ];
  var TRES = DOS.concat([{ tipo: "rfc", nombre: "Manufacturas Bajío", ref: "MABC850214H29" }]);

  function agregaConVigencia(filas, vig) {
    return function (api, host) {
      api.agrega(filas);
      if (vig) {
        var s = host.querySelector('[data-kea-vig="1"]');
        if (s) { s.value = vig; s.dispatchEvent(new Event("change", { bubbles: true })); }
      }
    };
  }

  KUI.registrar({
    slug: "enviar-a",
    nombre: "Enviar a",
    categoria: "formulario",
    alias: ["destinatarios", "compartir", "enviar", "correo", "vigencia", "otro rfc", "kea", "seleccionar destinatarios"],
    estado: "aprobado",

    descripcion:
      "El paso «Seleccionar destinatarios» de un drawer de compartir: un solo campo de correo que resuelve " +
      "interno o externo con sugerencias, «Compartir con otro RFC», la tabla de destinatarios con vigencia por " +
      "renglón, un mensaje opcional y los dos botones del paso. Quien lo monta declara solo el aviso, el vacío, el botón y qué pasa al enviar.",

    fuentes: [
      { tipo: "JS", ruta: "js/components/enviar-a.js" },
      { tipo: "CSS", ruta: "css/components/enviar-a.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/enviar-a.md" }
    ],

    /* Mismo orden que plataforma.html. `docs.css` trae el alta `.kdoc-acc__*` y
       el error; `drawer.css`, la banda `.kds-info` y los botones `.kds-btns`;
       `expediente.css`, el botón `.kex-acc`; `lista-filas.css`, la Lista de
       filas-card `.kpc-tabla` / `.kpc-fila` que el paso comparte con el paso ①
       de esos drawers (hoja propia desde `1d0ffaa`; antes vivía en
       perfil-cumplimiento.css). Los JS son los de las capas que el paso abre. */
    assets: {
      css: [
        "css/base.css",
        "css/components/kit.css",
        "css/components/modal.css",
        "css/components/drawer.css",
        "css/components/docs.css",
        "css/components/expediente.css",
        "css/components/lista-filas.css",
        "css/components/enviar-a.css"
      ],
      js: [
        "js/core/icons.js",
        "js/core/util.js",
        "js/components/modal.js",
        "js/components/capa.js",
        "js/components/datepicker.js",
        "js/components/vigencia.js",
        "js/components/input-clear.js",
        "js/components/crumbtabs.js",
        "js/components/pick-rfc.js",
        "js/components/enviar-a.js"
      ]
    },
    modulo: "home",
    anchoPreview: true,

    /* La tarjeta del listado no cabe el paso entero: aviso, campo y un destinatario. */
    miniatura: {
      html: HOST,
      clase: "kui-surface--ancho",
      init: montar({ aviso: CUMPLIMIENTO.aviso, vacio: CUMPLIMIENTO.vacio, boton: CUMPLIMIENTO.boton, mensaje: false },
        agregaConVigencia(DOS.slice(0, 1)))
    },

    variantes: [
      { id: "vacio", nombre: "Sin destinatarios", clase: "kui-surface--ancho", html: HOST,
        init: montar(CUMPLIMIENTO),
        codigo: [
          { titulo: "HTML", txt: '<div id="kpc-dest"></div>' },
          { titulo: "JS", txt:
'// Dentro del drawer «Compartir perfil» (paso ②). Solo se declara lo que cambia entre drawers.\n' +
'var ea = KTEnviarA.montar(d.body.querySelector("#kpc-dest"), {\n' +
'  aviso: function () {           // se evalúa en cada pintado\n' +
'    return { icon: "id-card", html: "Compartes <b>" + n + " categorías</b> y <b>" + m + " documentos</b>…" };\n' +
'  },\n' +
'  vacio: "Todavía no has elegido con quién compartir tu perfil.",\n' +
'  boton: { icon: "share-2", label: "Compartir perfil" },\n' +
'  onEnviar: function (sel) {     // sel = { dest, mensaje, vence, n }, ya validada\n' +
'    guarda(sel); KTDrawer.close();\n' +
'    KTModal.dialog({ icon: "share-2", titulo: "Perfil compartido", texto: sel.n + " destinatarios…" });\n' +
'  }\n' +
'});\n' +
'// al volver a este paso desde el ①: ea.pinta()' }
        ] },
      { id: "dos", nombre: "Con destinatarios y vigencia", clase: "kui-surface--ancho", html: HOST,
        init: montar(CUMPLIMIENTO, agregaConVigencia(TRES, "30")),
        codigo: [{ titulo: "JS", txt:
'// Un usuario interno (está en KT_DH.docs.usuariosInternos), uno externo y otro RFC.\n' +
'// La vigencia se elige por renglón: los atajos se aplican solos y «Personalizada» abre la capa.\n' +
'ea.agrega([\n' +
'  { tipo: "interno", nombre: "Ximena López", ref: "ximena@kuantik.mx" },\n' +
'  { tipo: "correo", nombre: "", ref: "contador@despacho-externo.mx" },\n' +
'  { tipo: "rfc", nombre: "Manufacturas Bajío", ref: "MABC850214H29" }\n' +
']);\n' +
'ea.seleccion(); // → { dest: [...], mensaje: "", vence: "08-01-2027", n: 3 }' }] },
      { id: "error", nombre: "Enviar sin destinatarios", clase: "kui-surface--ancho", html: HOST,
        init: montar(CUMPLIMIENTO, function (api, host) {
          var b = host.querySelector("[data-kea-enviar]");
          if (b) b.click();
        }),
        codigo: [{ titulo: "JS", txt:
'// El botón primario valida antes de llamar a onEnviar:\n' +
'//   «Agrega al menos un destinatario.»  (ninguno en la lista)\n' +
'// El alta valida lo suyo en la misma línea:\n' +
'//   «Escribe un correo válido.» · «Ese destinatario ya está en la lista.»\n' +
'ea.error("texto");   // la vista también puede escribir ahí; "" lo limpia' }] },
      { id: "sin-mensaje", nombre: "Sin mensaje, otro botón", clase: "kui-surface--ancho", html: HOST,
        init: montar({
          aviso: { icon: "activity", titulo: "Perfil de operación", html: "Compartes <b>4 indicadores</b> del mes en curso." },
          vacio: "Todavía no has elegido con quién compartir tu operación.",
          boton: { icon: "share-2", label: "Compartir operación" },
          cancelar: { icon: "x", label: "Cancelar" },
          mensaje: false
        }, agregaConVigencia(DOS.slice(0, 1))),
        codigo: [{ titulo: "JS", txt:
'KTEnviarA.montar(host, {\n' +
'  aviso: { icon: "activity", titulo: "Perfil de operación", html: "Compartes <b>4 indicadores</b> del mes en curso." },\n' +
'  vacio: "Todavía no has elegido con quién compartir tu operación.",\n' +
'  boton: { icon: "share-2", label: "Compartir operación" },\n' +
'  cancelar: { icon: "x", label: "Cancelar" },\n' +
'  mensaje: false,          // sin el textarea del mensaje\n' +
'  onEnviar: envia\n' +
'});' }] }
    ],

    anatomia: {
      clase: "kui-surface--ancho",
      html: HOST,
      init: montar(CUMPLIMIENTO, agregaConVigencia(DOS, "30")),
      partes: [
        { sel: ".kds-info", tipo: "zona", lado: "izq", etiqueta: ".kds-info",
          desc: "Aviso de lo que se comparte (opcional; `aviso` como objeto o función)" },
        { sel: ".kea-alta [data-kea-mail]", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: "[data-kea-mail]",
          desc: "Un solo campo: correo interno (sugerencias del directorio) o externo; Enter o «Agregar»" },
        { sel: "[data-kea-rfc]", tipo: "punto", lado: "der", etiqueta: "[data-kea-rfc]",
          desc: "«Compartir con otro RFC»: abre la capa KTPickRFC y agrega lo elegido" },
        { sel: ".kpc-tabla", tipo: "zona", lado: "izq", etiqueta: ".kpc-tabla",
          desc: "Destinatarios en la Lista de filas-card (.kpc-fila): ícono por tipo, nombre y referencia" },
        { sel: "[data-kea-vig]", tipo: "punto", lado: "der", ancla: "centro", etiqueta: "[data-kea-vig]",
          desc: "Vigencia por renglón (KTVigencia.OPS): atajos y «Personalizada», que abre la capa de rango" },
        { sel: "[data-kea-quita]", tipo: "punto", lado: "der", ancla: "centro", etiqueta: "[data-kea-quita]",
          desc: "Quitar el destinatario" },
        { sel: "[data-kea-msg]", tipo: "zona", lado: "izq", etiqueta: "[data-kea-msg]",
          desc: "Mensaje opcional (`mensaje: false` lo omite)" },
        { sel: ".kds-btns", tipo: "zona", lado: "der", etiqueta: ".kds-btns",
          desc: "Cancelar (gris) y el botón primario; este valida y llama a onEnviar(sel)" }
      ]
    },

    props: [
      { nombre: "KTEnviarA.montar(host, opts)", tipo: "opción JS", def: "—",
        desc: "Monta el paso en <code>host</code> y devuelve <code>{ pinta(), seleccion(), error(txt), agrega(filas) }</code>. El estado de los destinatarios es del componente." },
      { nombre: "aviso", tipo: "opción JS", def: "—",
        desc: "<code>{ icon, titulo?, html }</code> o una función que lo devuelve (se evalúa en cada pintado). Sin aviso no se pinta la banda." },
      { nombre: "vacio", tipo: "opción JS", def: "—",
        desc: "Texto de la tabla sin destinatarios (<code>.kea-vacio</code>)." },
      { nombre: "boton · cancelar", tipo: "opción JS", def: "«Compartir» · «Cancelar»",
        desc: "<code>{ icon?, label }</code> del botón primario y del secundario." },
      { nombre: "mensaje", tipo: "opción JS", def: "true",
        desc: "<code>false</code> omite el textarea del mensaje." },
      { nombre: "hoy", tipo: "opción JS", def: "() => new Date()",
        desc: "Función que da la fecha con la que se sella la vigencia de cada destinatario." },
      { nombre: "onCancelar · onEnviar(sel)", tipo: "evento", def: "cierra el drawer · —",
        desc: "<code>onEnviar</code> recibe la selección validada: <code>{ dest, mensaje, vence, n }</code>; <code>vence</code> es la vigencia que antes se pierde entre los destinatarios." },
      { nombre: "dest[]", tipo: "opción JS", def: "—",
        desc: "Cada destinatario: <code>{ tipo: \"interno\" | \"correo\" | \"rfc\", nombre, ref, vig, vigIni }</code>." },
      { nombre: "data-kea-*", tipo: "data", def: "—",
        desc: "Hooks namespaceados (R-14): <code>mail</code>, <code>sug</code>, <code>add</code>, <code>rfc</code>, <code>vig</code>, <code>quita</code>, <code>err</code>, <code>msg</code>, <code>cancel</code>, <code>enviar</code>. Todo por delegación sobre el host." },
      { nombre: "kea-alta · kea-vacio", tipo: "clase", def: "—",
        desc: "Lo único propio del paso en CSS: el ancho del campo del alta (300px, máx. 40%) y el vacío centrado; el resto es piel compartida (<code>.kdoc-acc__*</code>, la Lista de filas-card <code>.kpc-tabla</code>, <code>.kds-*</code>)." }
    ]
  });
})();
