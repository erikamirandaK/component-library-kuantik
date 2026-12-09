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
  alias: ["notificacion", "snackbar", "confirmacion", "mensaje", "aviso breve", "atencion", "error", "exito"],
  estado: "aprobado",

  descripcion:
    "Confirmación **transitoria**: aparece, se lee y se va sola (2.2 segundos por omisión). " +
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
    { id: "atencion", nombre: "Atención", clase: "kui-surface--ancho",
      html:
'<!-- `variante: "atencion"` · arriba a la derecha y con ✕, como lo usa la plataforma.\n' +
'     En el producto el video vive en assets/animaciones/ del repositorio. -->\n' +
'<div style="position:relative;height:130px">\n' +
'  <div id="toast" class="is-rich is-top is-atencion is-visible" role="status" aria-live="polite"\n' +
'       style="position:absolute;right:0;top:16px">\n' +
'    <span class="toast__icon">\n' +
'      <video class="toast__gif" src="../kuantik_prototipo/assets/animaciones/alerta-de-proceso.mp4" muted loop autoplay playsinline aria-hidden="true"></video>\n' +
'    </span>\n' +
'    <span class="toast__copy">\n' +
'      <strong>Atención</strong>\n' +
'      <span>Ingrese un RFC válido</span>\n' +
'    </span>\n' +
'    <button type="button" class="toast__close" aria-label="Cerrar aviso"><i data-lucide="x"></i></button>\n' +
'  </div>\n' +
'</div>' },
    { id: "error", nombre: "Error", clase: "kui-surface--ancho",
      html:
'<!-- `variante: "error"` · el código del fallo va en `meta`. -->\n' +
'<div style="position:relative;height:170px">\n' +
'  <div id="toast" class="is-rich is-top is-error is-visible" role="status" aria-live="polite"\n' +
'       style="position:absolute;right:0;top:16px">\n' +
'    <span class="toast__icon">\n' +
'      <video class="toast__gif" src="../kuantik_prototipo/assets/animaciones/proceso-erroneo.mp4" muted loop autoplay playsinline aria-hidden="true"></video>\n' +
'    </span>\n' +
'    <span class="toast__copy">\n' +
'      <strong>Error</strong>\n' +
'      <span>Por favor, vuelve a intentarlo en unos momentos. Si el problema persiste, comunícate con nuestro equipo de soporte para que te ayude.</span>\n' +
'      <small>FIBL-B403LISTAS_NEGRAS_SEARCH_RFC</small>\n' +
'    </span>\n' +
'    <button type="button" class="toast__close" aria-label="Cerrar aviso"><i data-lucide="x"></i></button>\n' +
'  </div>\n' +
'</div>' },
    { id: "exito", nombre: "Éxito animado", clase: "kui-surface--ancho",
      html:
'<!-- `variante: "exito"` · la animación de éxito de la plataforma (la de KTModal.dialog).\n' +
'     No sustituye a "success": las dos conviven. -->\n' +
'<div style="position:relative;height:130px">\n' +
'  <div id="toast" class="is-rich is-top is-exito is-visible" role="status" aria-live="polite"\n' +
'       style="position:absolute;right:0;top:16px">\n' +
'    <span class="toast__icon">\n' +
'      <video class="toast__gif" src="../kuantik_prototipo/assets/animaciones/proceso-exitoso.mp4" muted loop autoplay playsinline aria-hidden="true"></video>\n' +
'    </span>\n' +
'    <span class="toast__copy">\n' +
'      <strong>Éxito</strong>\n' +
'      <span>Consulta masiva realizada correctamente.</span>\n' +
'    </span>\n' +
'    <button type="button" class="toast__close" aria-label="Cerrar aviso"><i data-lucide="x"></i></button>\n' +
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
'});\n' +
'\n' +
'// Atención, error o éxito animado: arriba a la derecha y con ✕\n' +
'KT.toast({\n' +
'  titulo: "Error",\n' +
'  mensaje: "Por favor, vuelve a intentarlo en unos momentos.",\n' +
'  meta: "FIBL-B403LISTAS_NEGRAS_SEARCH_RFC",\n' +
'  variante: "error",        // "atencion" · "error" · "exito"\n' +
'  posicion: "arriba",\n' +
'  cerrar: true,\n' +
'  duracion: 6000\n' +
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
      desc: "<code>{ titulo, mensaje, meta, icono, variante, posicion, cerrar, duracion }</code>. Con <code>titulo</code>, <code>meta</code> o <code>icono</code> pasa solo a la forma enriquecida. También <code>KT.toast(mensaje, opciones)</code>." },
    { nombre: "cfg.variante", tipo: "opción JS", def: "—",
      desc: '<code>"success"</code> tiñe de verde la caja del ícono y el título. <code>"atencion"</code>, <code>"error"</code> y <code>"exito"</code> (2026-11-12) cambian el ícono por la animación de proceso de la plataforma y activan la forma enriquecida aunque no haya <code>titulo</code>.' },
    { nombre: "cfg.posicion", tipo: "opción JS", def: "abajo",
      desc: '<code>"arriba"</code> ancla la tarjeta arriba a la derecha (<code>.is-top</code>). Solo aplica en la forma enriquecida.' },
    { nombre: "cfg.cerrar", tipo: "opción JS", def: "false",
      desc: "Añade la ✕ (<code>.toast__close</code>, 24px, <code>aria-label=\"Cerrar aviso\"</code>) para descartarlo antes de tiempo. Solo en la forma enriquecida." },
    { nombre: "cfg.duracion", tipo: "opción JS", def: "2200",
      desc: "Milisegundos antes de ocultarse. Con <code>cerrar</code> conviene alargarla (la plataforma usa 4200 y 6000): con 2.2 s la ✕ casi no se alcanza con teclado." },
    { nombre: "is-visible", tipo: "clase", def: "—",
      desc: "La enciende el script; la quita el temporizador. Es opacidad y desplazamiento." },
    { nombre: "is-rich", tipo: "clase", def: "—",
      desc: "Forma enriquecida: tarjeta blanca abajo a la derecha, con ícono, título, cuerpo y meta." },
    { nombre: "is-top", tipo: "clase", def: "—",
      desc: "Forma enriquecida anclada arriba a la derecha. La pone <code>posicion: \"arriba\"</code>." },
    { nombre: "is-atencion · is-error · is-exito", tipo: "clase", def: "—",
      desc: "Tarjeta de 384px y radio 6; ícono animado de 60px sin caja (<code>video.toast__gif</code>, fundido con el blanco por <code>mix-blend-mode: multiply</code>); título <code>--text-base</code> seminegrita en <code>--color-amarillo-400</code>, <code>--color-rojo</code> o <code>--color-verde</code>." },
    { nombre: "toast__gif", tipo: "clase", def: "—",
      desc: "El video de la animación: <code>alerta-de-proceso.mp4</code>, <code>proceso-erroneo.mp4</code> o <code>proceso-exitoso.mp4</code>, en <code>assets/animaciones/</code> del repositorio. Lo inserta el script con autoplay explícito." },
    { nombre: "role · aria-live", tipo: "aria", def: '"status" · "polite"',
      desc: "Van en el nodo del shell. El lector anuncia el texto sin interrumpir." }
  ]
});
