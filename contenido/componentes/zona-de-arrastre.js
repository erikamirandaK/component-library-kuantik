/* ============================================================================
   ZONA DE ARRASTRE — `.km-drop` · KTDropzone
   Fuentes: js/components/dropzone.js (sin CSS propio) ·
            piel `.km-drop` entera en css/components/modal.css (`.is-over` vivió en
            drawer.css hasta el 2026-12-09, ronda 2 de la auditoría de patrones)
   Ficha: js/components/fichas/dropzone.md
   Nació el 2026-10-29 (Bancos › Importar transacciones, paridad con preprod).
   ============================================================================ */
"use strict";

(function () {

  function montar(surface, cfg) {
    var h = surface.querySelector("#kui-dz");
    if (!h || !window.KTDropzone) return null;
    return { host: h, dz: KTDropzone.montar(h, cfg) };
  }

  /* Elige un archivo por la MISMA vía que el usuario: el `change` del input
     oculto. Así el preview pasa por la validación real del componente. */
  function elegir(host, nombre, bytes) {
    var input = host.querySelector('input[type="file"]');
    if (!input || typeof DataTransfer === "undefined") return;
    var dt = new DataTransfer();
    dt.items.add(new File([new Uint8Array(bytes)], nombre, { type: "application/pdf" }));
    input.files = dt.files;
    input.dispatchEvent(new Event("change"));
  }

  var HOST = '<div id="kui-dz" style="width:460px"></div>';

  KUI.registrar({
    slug: "zona-de-arrastre",
    nombre: "Zona de arrastre",
    categoria: "formulario",
    alias: ["dropzone", "drag and drop", "subir archivo", "cargar archivo", "upload", "km-drop",
            "arrastrar", "ktdropzone"],
    estado: "aprobado",

    descripcion:
      "Caja punteada para soltar o elegir **un** archivo. Valida tipo y tamaño antes de aceptarlo: " +
      "un archivo inválido avisa con toast y **no** reemplaza al que ya estaba elegido.",

    fuentes: [
      { tipo: "JS", ruta: "js/components/dropzone.js" },
      { tipo: "CSS", ruta: "css/components/modal.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/dropzone.md" }
    ],
    assets: {
      css: ["css/base.css", "css/components/modal.css"],
      js: ["js/core/icons.js", "js/core/util.js", "js/components/dropzone.js"]
    },
    modulo: "datahub",

    /* La tarjeta del listado mide ~330px: la zona de 460 se recortaba. */
    miniatura: {
      html: '<div id="kui-dz" style="width:280px"></div>',
      init: function (surface) { montar(surface, { accept: [".pdf"], maxMB: 20, onFile: function () {} }); }
    },

    variantes: [
      { id: "vacia", nombre: "Vacía", clase: "kui-surface--izq",
        html: HOST,
        init: function (surface) { montar(surface, { accept: [".pdf"], maxMB: 20, onFile: function () {} }); },
        codigo: [
          { titulo: "HTML", txt: '<div id="dz-estado-cuenta"></div>  <!-- KTDropzone pinta aquí -->' },
          { titulo: "JS", txt:
'var dz = KTDropzone.montar(document.getElementById("dz-estado-cuenta"), {\n' +
'  accept: [".pdf"],      // extensiones con punto, en minúsculas\n' +
'  maxMB: 20,\n' +
'  onFile: function (archivo) {   // File válido, o null al limpiar\n' +
'    sincroniza();\n' +
'  }\n' +
'});\n' +
'\n' +
'dz.archivo();   // → File | null\n' +
'dz.limpiar();   // vuelve al estado inicial y llama onFile(null)' }
        ] },

      { id: "archivo", nombre: "Con archivo", clase: "kui-surface--izq",
        html: HOST,
        init: function (surface) {
          var m = montar(surface, { accept: [".pdf"], maxMB: 20, onFile: function () {} });
          if (m) elegir(m.host, "estado-de-cuenta-octubre-2026.pdf", 1258291);
        },
        codigo: [
          { titulo: "HTML que emite", txt:
'<!-- Con un archivo válido la zona pasa a verde (.is-ok);\n' +
'     un clic permite cambiarlo. -->\n' +
'<div class="km-drop is-ok" role="button" tabindex="0">\n' +
'  <i data-lucide="circle-check"></i>\n' +
'  <b>estado-de-cuenta-octubre-2026.pdf</b>\n' +
'  <span>1.2 MB · clic para cambiarlo</span>\n' +
'</div>\n' +
'<input type="file" hidden accept=".pdf" />' }
        ] },

      { id: "arrastrando", nombre: "Arrastrando", clase: "kui-surface--izq",
        html: HOST,
        init: function (surface) {
          var m = montar(surface, { accept: [".csv"], maxMB: 30, onFile: function () {} });
          var z = m && m.host.querySelector(".km-drop");
          if (z) z.dispatchEvent(new Event("dragenter", { cancelable: true }));
        },
        codigo: [
          { titulo: "Comportamiento", txt:
'// dragenter / dragover  → .km-drop.is-over (borde y fondo del hover)\n' +
'// dragleave / drop      → quita .is-over; drop recibe el primer archivo\n' +
'KTDropzone.montar(host, { accept: [".csv"], maxMB: 30, onFile: sincroniza });' }
        ] },

      { id: "texto", nombre: "Texto propio", clase: "kui-surface--izq",
        html: HOST,
        init: function (surface) {
          montar(surface, {
            accept: [".pdf"], maxMB: 30, onFile: function () {},
            mensaje: "Arrastra tu archivo aquí | Haz click para seleccionarlo.",
            permitidos: "application/pdf,.pdf"
          });
        },
        codigo: [
          { titulo: "JS", txt:
'// Visor de bancos › Subir comprobante de pago: `mensaje` y `permitidos`\n' +
'// reemplazan los dos textos de la zona; la validación no cambia.\n' +
'KTDropzone.montar(host, {\n' +
'  accept: [".pdf"],\n' +
'  maxMB: 30,\n' +
'  onFile: sincroniza,\n' +
'  mensaje: "Arrastra tu archivo aquí | Haz click para seleccionarlo.",\n' +
'  permitidos: "application/pdf,.pdf"\n' +
'});' }
        ] }
    ],

    anatomia: {
      clase: "kui-surface--izq",
      html: '<div id="kui-dz" style="width:420px"></div>',
      init: function (surface) { montar(surface, { accept: [".pdf"], maxMB: 20, onFile: function () {} }); },
      partes: [
        { sel: ".km-drop", tipo: "zona", lado: "izq", etiqueta: ".km-drop",
          desc: "Borde punteado 1.5px --color-borde-suave, radio md, padding --space-6 / --space-4" },
        { sel: ".km-drop .lucide", tipo: "punto", lado: "der", etiqueta: "upload",
          desc: "24px en --accent; con .is-ok pasa a circle-check en --color-verde" },
        { sel: ".km-drop > b", tipo: "punto", lado: "der", ancla: "fin", etiqueta: "b · mensaje",
          desc: "Instrucción; se cambia con `mensaje`" },
        { sel: ".km-drop > span", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: "span · permitidos",
          desc: "Tipos y tamaño máximo, en --text-xs y --color-muted-foreground" }
      ]
    },

    props: [
      { nombre: "KTDropzone.montar(host, cfg)", tipo: "opción JS", def: "—",
        desc: "Pinta la zona y un <code>&lt;input type=\"file\" hidden&gt;</code> en <code>host</code>. Devuelve <code>{ archivo(), limpiar() }</code>." },
      { nombre: "accept", tipo: "opción JS", def: "[]",
        desc: "Extensiones permitidas, con punto y en minúsculas (<code>[\".pdf\"]</code>). También van al <code>accept</code> del input y, en mayúsculas, al texto de la zona." },
      { nombre: "maxMB", tipo: "opción JS", def: "—",
        desc: "Tamaño máximo en MB. <b>Pásalo siempre</b>: sin él la validación usa 30 MB pero el texto dice «undefinedMB»." },
      { nombre: "onFile(archivo)", tipo: "evento", def: "—",
        desc: "Con el <code>File</code> válido al elegir o soltar, y con <code>null</code> al llamar <code>limpiar()</code>." },
      { nombre: "mensaje", tipo: "opción JS", def: "texto de preprod",
        desc: "Reemplaza la instrucción de la zona. Por omisión, «Arrastra tu archivo o haz clic para seleccionarlo.»" },
      { nombre: "permitidos", tipo: "opción JS", def: "extensiones",
        desc: "Reemplaza el texto de «Archivos permitidos». No cambia la validación." },
      { nombre: "archivo()", tipo: "opción JS", def: "—",
        desc: "Devuelve el <code>File</code> elegido o <code>null</code>." },
      { nombre: "limpiar()", tipo: "opción JS", def: "—",
        desc: "Vuelve al estado inicial y llama <code>onFile(null)</code>." },
      { nombre: "km-drop.is-ok", tipo: "clase", def: "—",
        desc: "Con archivo válido: borde e ícono en <code>--color-verde</code>, nombre y tamaño del archivo." },
      { nombre: "km-drop.is-over", tipo: "clase", def: "—",
        desc: "Mientras se arrastra encima: borde en <code>--accent</code> y fondo <code>--color-superficie-50</code>; misma piel que el hover, en <code>modal.css</code> desde el 2026-12-09." },
      { nombre: "role · tabindex", tipo: "aria", def: '"button" · "0"',
        desc: "La zona es un botón: <code>Enter</code> o <code>Espacio</code> abren el selector de archivos." }
    ]
  });
})();
