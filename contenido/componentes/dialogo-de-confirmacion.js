/* ============================================================================
   DIÁLOGO DE CONFIRMACIÓN — `.kdialog` · KTModal.dialog
   Fuentes: js/components/modal.js · css/components/modal.css
   Ficha: js/components/fichas/modal.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "dialogo-de-confirmacion",
  nombre: "Diálogo de confirmación",
  categoria: "superposiciones",
  alias: ["dialog", "confirmacion", "acuse", "alerta", "aviso modal"],
  estado: "aprobado",

  descripcion:
    "Acuse compacto de 392px que aparece tras una acción y **se cierra solo a los 2.2 s**. " +
    "Si el usuario tiene que leer y decidir, no es un diálogo: es un modal.",

  fuentes: [
    { tipo: "JS", ruta: "js/components/modal.js" },
    { tipo: "CSS", ruta: "css/components/modal.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/modal.md" }
  ],
  assets: { css: ["css/base.css", "css/components/kit.css", "css/components/modal.css"], js: [] },
  modulo: "fiscal",
  anchoPreview: true,

  miniatura: {
    clase: "kui-surface--ancho",
    html:
'<div class="kui-marco" style="height:150px"><div class="kmodal-backdrop open">' +
'<div class="kmodal kdialog" role="dialog" style="--kmodal-w:260px">' +
'<div class="kmodal__body" style="padding:16px 12px 12px">' +
'<div class="kd-ico"><i data-lucide="check"></i></div>' +
'<h3>Reporte solicitado</h3><p>Te llegará al correo.</p>' +
'</div></div></div></div>'
  },

  variantes: [
    { id: "ok", nombre: "Acuse", clase: "kui-surface--ancho",
      html:
'<!-- Lo genera KTModal.dialog(); aquí se pinta el markup que emite. -->\n' +
'<div class="kui-marco">\n' +
'  <div class="kmodal-backdrop open">\n' +
'    <div class="kmodal kdialog" role="dialog" aria-modal="true">\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body">\n' +
'        <div class="kd-ico"><i data-lucide="check"></i></div>\n' +
'        <h3>Reporte solicitado</h3>\n' +
'        <p>Te llegará al correo registrado en unos minutos.</p>\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'KTModal.dialog({\n' +
'  icon: "check",\n' +
'  titulo: "Reporte solicitado",\n' +
'  texto: "Te llegará al correo registrado en unos minutos."\n' +
'});' }
      ] },
    { id: "warn", nombre: "Tono de advertencia", clase: "kui-surface--ancho",
      html:
'<div class="kui-marco">\n' +
'  <div class="kmodal-backdrop open">\n' +
'    <div class="kmodal kdialog" role="dialog" aria-modal="true">\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body">\n' +
'        <div class="kd-ico kd-ico--warn"><i data-lucide="triangle-alert"></i></div>\n' +
'        <h3>No se pudo cancelar</h3>\n' +
'        <p>El comprobante tiene un complemento de pago relacionado.</p>\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'KTModal.dialog({\n' +
'  icon: "triangle-alert",\n' +
'  tono: "rojo",\n' +
'  titulo: "No se pudo cancelar",\n' +
'  texto: "El comprobante tiene un complemento de pago relacionado."\n' +
'});' }
      ] },
    { id: "apilado", nombre: "Apilado", clase: "kui-surface--ancho",
      html:
'<!-- `apilar: true` lo abre SIN cerrar lo de abajo: un acuse lanzado desde un\n' +
'     modal no puede llevárselo por delante, o al auto-cerrarse dejaría la\n' +
'     pantalla en blanco. -->\n' +
'<div class="kui-marco">\n' +
'  <div class="kmodal-backdrop open">\n' +
'    <div class="kmodal" role="dialog" style="--kmodal-w:520px">\n' +
'      <div class="kmodal__head"><b>Panel de seguridad</b></div>\n' +
'      <div class="kmodal__body" style="min-height:90px;color:var(--color-gris-suave)">Contenido del modal de abajo…</div>\n' +
'    </div>\n' +
'  </div>\n' +
'  <div class="kmodal-backdrop open" style="z-index:122">\n' +
'    <div class="kmodal kdialog" role="dialog" aria-modal="true">\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body">\n' +
'        <div class="kd-ico"><i data-lucide="check"></i></div>\n' +
'        <h3>MFA activado</h3>\n' +
'        <p>Tu cuenta ya pide un segundo factor.</p>\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div class="kui-marco" style="height:340px"><div class="kmodal-backdrop open">' +
'<div class="kmodal kdialog" role="dialog" aria-modal="true">' +
'<button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>' +
'<div class="kmodal__body"><div class="kd-ico"><i data-lucide="check"></i></div>' +
'<h3>Reporte solicitado</h3><p>Te llegará al correo en unos minutos.</p>' +
'</div></div></div></div>',
    partes: [
      { sel: ".kmodal-backdrop", tipo: "zona", lado: "izq", etiqueta: ".kmodal-backdrop",
        desc: "--backdrop-modal con blur de 2px; el clic fuera cierra" },
      { sel: ".kd-ico", tipo: "punto", lado: "izq", etiqueta: ".kd-ico",
        desc: "Círculo de 44 en --color-verde-100; --warn lo pasa a rojo" },
      { sel: ".kdialog", tipo: "punto", lado: "der", ancla: "fin", dy: -40, etiqueta: ".kdialog",
        desc: "Ancho fijo 392px y texto centrado" },
      { sel: ".kdialog h3", tipo: "punto", lado: "der", etiqueta: "h3",
        desc: "14/700" },
      { sel: ".kdialog p", tipo: "punto", lado: "der", etiqueta: "p",
        desc: "12px en --color-muted-foreground" }
    ]
  },

  props: [
    { nombre: "titulo", tipo: "opción JS", def: "—",
      desc: "Texto del <code>&lt;h3&gt;</code>. Es el único campo obligatorio." },
    { nombre: "texto", tipo: "opción JS", def: '""',
      desc: "Cuerpo bajo el título." },
    { nombre: "icon", tipo: "opción JS", def: '"check"',
      desc: "Nombre del ícono Lucide dentro del círculo." },
    { nombre: "tono", tipo: "opción JS", def: "—",
      desc: '<code>"rojo"</code> añade <code>.kd-ico--warn</code>: fondo <code>--color-rojo-a12</code> e ícono rojo.' },
    { nombre: "autoClose", tipo: "opción JS", def: "2200",
      desc: "Milisegundos antes de cerrarse. Con <code>false</code> no se cierra solo." },
    { nombre: "apilar", tipo: "opción JS", def: "false",
      desc: "Lo abre <b>sin cerrar</b> lo que ya estaba. Imprescindible para un acuse lanzado desde un modal." },
    { nombre: "fab", tipo: "opción JS", def: "—",
      desc: "Botón que lo abrió; se marca con <code>.is-flow-active</code> mientras el diálogo vive." },
    { nombre: "kdialog", tipo: "clase", def: "—",
      desc: "Variante del modal: <code>--kmodal-w: 392px</code> y <code>text-align: center</code>." },
    { nombre: "aria-modal", tipo: "aria", def: '"true"',
      desc: "Lo pone el componente en el panel." }
  ]
});
