/* ============================================================================
   TOAST — `#toast` · KT.toast
   Fuentes: css/base.css · js/core/icons.js
   Ficha: js/components/fichas/toast.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "toast",
  nombre: "Toast",
  categoria: "retroalimentacion",
  alias: ["notificacion", "snackbar", "confirmacion", "mensaje", "aviso breve"],
  estado: "aprobado",

  descripcion:
    "Confirmación **transitoria**: aparece, se lee y se va sola a los 2.2 segundos. " +
    "Si el usuario tiene que decidir algo, no es un toast — es un diálogo.",

  fuentes: [
    { tipo: "CSS", ruta: "css/base.css" },
    { tipo: "JS", ruta: "js/core/icons.js" },
    { tipo: "Ficha", ruta: "js/components/fichas/toast.md" }
  ],
  assets: { css: ["css/base.css"], js: [] },
  modulo: "home",
  anchoPreview: true,

  variantes: [
    { id: "simple", nombre: "Simple", clase: "kui-surface--ancho",
      html:
'<!-- El id `#toast` es único por árbol: dentro del shadow root funciona igual. -->\n' +
'<div style="position:relative;height:80px">\n' +
'  <div id="toast" class="is-visible" role="status" aria-live="polite"\n' +
'       style="position:absolute;bottom:16px">Escribe un correo electrónico</div>\n' +
'</div>' },
    { id: "rich", nombre: "Enriquecido", clase: "kui-surface--ancho",
      html:
'<div style="position:relative;height:120px">\n' +
'  <div id="toast" class="is-rich is-visible" role="status" aria-live="polite"\n' +
'       style="position:absolute;right:0;bottom:16px">\n' +
'    <span class="toast__icon"><i data-lucide="shield-check"></i></span>\n' +
'    <span class="toast__copy">\n' +
'      <strong>Credenciales cargadas</strong>\n' +
'      <span>La e.firma quedó registrada en el expediente.</span>\n' +
'      <small>Vigencia hasta el 12-03-2028</small>\n' +
'    </span>\n' +
'  </div>\n' +
'</div>' },
    { id: "success", nombre: "Éxito", clase: "kui-surface--ancho",
      html:
'<div style="position:relative;height:120px">\n' +
'  <div id="toast" class="is-rich is-success is-visible" role="status" aria-live="polite"\n' +
'       style="position:absolute;right:0;bottom:16px">\n' +
'    <span class="toast__icon"><i data-lucide="check"></i></span>\n' +
'    <span class="toast__copy">\n' +
'      <strong>Reporte solicitado</strong>\n' +
'      <span>Te llegará al correo en unos minutos.</span>\n' +
'    </span>\n' +
'  </div>\n' +
'</div>' },
    { id: "api", nombre: "Cómo se invoca", clase: "kui-surface--ancho",
      html:
'<div style="position:relative;height:120px">\n' +
'  <div id="toast" class="is-rich is-success is-visible" role="status"\n' +
'       style="position:absolute;right:0;bottom:16px">\n' +
'    <span class="toast__icon"><i data-lucide="check"></i></span>\n' +
'    <span class="toast__copy"><strong>Listo</strong><span>Cambios guardados.</span></span>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'// Simple\n' +
'KT.toast("Escribe un correo electrónico");\n' +
'\n' +
'// Enriquecido: basta con pasar titulo, icono o meta\n' +
'KT.toast({\n' +
'  titulo: "Listo",\n' +
'  mensaje: "Cambios guardados.",\n' +
'  icono: "check",\n' +
'  variante: "success",\n' +
'  duracion: 2200\n' +
'});' }
      ] }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div style="position:relative;height:130px">' +
'<div id="toast" class="is-rich is-success is-visible" role="status" style="position:absolute;right:0;bottom:16px">' +
'<span class="toast__icon"><i data-lucide="check"></i></span>' +
'<span class="toast__copy"><strong>Reporte solicitado</strong>' +
'<span>Te llegará al correo en unos minutos.</span>' +
'<small>Solicitud 4821</small></span></div></div>',
    partes: [
      { sel: "#toast", tipo: "zona", lado: "izq", etiqueta: "#toast.is-rich",
        desc: "Máx. 400px, radio --radius-lg, --shadow-float" },
      { sel: ".toast__icon", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".toast__icon",
        desc: "38×38 radio md; con .is-success pasa a verde" },
      { sel: ".toast__copy strong", tipo: "punto", lado: "der", etiqueta: "strong",
        desc: "Título 14px peso medio" },
      { sel: ".toast__copy small", tipo: "punto", lado: "der", ancla: "fin", etiqueta: "small",
        desc: "Metadato 12px en --color-gris" }
    ]
  },

  props: [
    { nombre: "KT.toast(mensaje)", tipo: "opción JS", def: "—",
      desc: "Forma breve: pastilla oscura centrada abajo." },
    { nombre: "KT.toast(cfg)", tipo: "opción JS", def: "—",
      desc: "<code>{ titulo, mensaje, meta, icono, variante, duracion }</code>. Con <code>titulo</code>, <code>meta</code> o <code>icono</code> pasa solo a la forma enriquecida." },
    { nombre: "cfg.variante", tipo: "opción JS", def: "—",
      desc: '<code>"success"</code> tiñe el ícono de verde. Es la única variante del catálogo.' },
    { nombre: "cfg.duracion", tipo: "opción JS", def: "2200",
      desc: "Milisegundos antes de ocultarse. Un toast no se cierra a mano." },
    { nombre: "is-visible", tipo: "clase", def: "—",
      desc: "La enciende el script; la quita el temporizador. Es opacidad y desplazamiento." },
    { nombre: "is-rich", tipo: "clase", def: "—",
      desc: "Forma enriquecida: tarjeta blanca abajo a la derecha, con ícono, título, cuerpo y meta." },
    { nombre: "role · aria-live", tipo: "aria", def: '"status" · "polite"',
      desc: "Van en el nodo del shell. El lector anuncia el texto sin interrumpir." }
  ]
});
