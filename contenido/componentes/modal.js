/* ============================================================================
   MODAL — `.kmodal` · KTModal
   Fuentes: js/components/modal.js · css/components/modal.css
   Ficha: js/components/fichas/modal.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "modal",
  nombre: "Modal",
  categoria: "superposiciones",
  alias: ["modal", "ventana", "popup", "dialogo", "capa"],
  estado: "aprobado",

  descripcion:
    "Ventana centrada sobre un backdrop. **Lo abre un botón o ícono DE LA VISTA, " +
    "nunca el centro de control** (R-2): esa regla no tiene excepciones aprobadas.",

  fuentes: [
    { tipo: "JS", ruta: "js/components/modal.js" },
    { tipo: "CSS", ruta: "css/components/modal.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/modal.md" }
  ],
  assets: { css: ["css/base.css", "css/components/kit.css", "css/components/modal.css"], js: [] },
  modulo: "datahub",
  anchoPreview: true,

  miniatura: {
    clase: "kui-surface--ancho",
    html:
'<div class="kui-marco" style="height:150px"><div class="kmodal-backdrop open" style="padding:12px">' +
'<div class="kmodal" role="dialog" style="--kmodal-w:260px">' +
'<div class="kmodal__head"><b>Agregar cuenta</b></div>' +
'<div class="kmodal__body" style="padding:12px"><input class="kt-input" placeholder="CLABE" /></div>' +
'<div class="kmodal__foot" style="padding:0 12px 12px">' +
'<button type="button" class="kt-btn kt-btn--gris">Cancelar</button>' +
'<button type="button" class="kt-btn">Guardar</button></div>' +
'</div></div></div>'
  },

  variantes: [
    { id: "titulo", nombre: "Con título y pie", clase: "kui-surface--ancho",
      html:
'<div class="kui-marco">\n' +
'  <div class="kmodal-backdrop open">\n' +
'    <div class="kmodal" role="dialog" aria-modal="true" aria-label="Agregar cuenta" style="--kmodal-w:560px">\n' +
'      <div class="kmodal__head"><b>Agregar cuenta bancaria</b></div>\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body">\n' +
'        <div class="km-campo">\n' +
'          <label>Banco<b>*</b></label>\n' +
'          <select class="kt-select" style="width:100%"><option>BBVA México</option></select>\n' +
'        </div>\n' +
'        <div class="km-campo" style="margin-top:12px">\n' +
'          <label>Número de cuenta<b>*</b></label>\n' +
'          <input class="kt-input" placeholder="CLABE a 18 dígitos" />\n' +
'        </div>\n' +
'      </div>\n' +
'      <div class="kmodal__foot">\n' +
'        <button type="button" class="kt-btn kt-btn--gris"><i data-lucide="x"></i> Cancelar</button>\n' +
'        <button type="button" class="kt-btn"><i data-lucide="check"></i> Guardar</button>\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'KTModal.open({\n' +
'  title: "Agregar cuenta bancaria",\n' +
'  width: "560px",\n' +
'  body: cuerpoHTML,\n' +
'  foot: pieHTML,\n' +
'  fab: botonQueLoAbrio,\n' +
'  onClose: function () { /* … */ }\n' +
'});' }
      ] },
    { id: "sin-titulo", nombre: "Sin título", clase: "kui-surface--ancho",
      html:
'<div class="kui-marco">\n' +
'  <div class="kmodal-backdrop open">\n' +
'    <div class="kmodal" role="dialog" aria-modal="true" style="--kmodal-w:500px">\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body">\n' +
'        <div class="km-preg">\n' +
'          <div class="km-preg__ico"><i data-lucide="trash-2"></i></div>\n' +
'          <h3>¿Eliminar el estado de cuenta?</h3>\n' +
'        </div>\n' +
'      </div>\n' +
'      <div class="kmodal__foot">\n' +
'        <button type="button" class="kt-btn kt-btn--gris"><i data-lucide="x"></i> Cancelar</button>\n' +
'        <button type="button" class="kt-btn kt-btn--rojo"><i data-lucide="trash-2"></i> Eliminar</button>\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>' },
    { id: "ancho", nombre: "Ancho por omisión", clase: "kui-surface--ancho",
      html:
'<!-- Sin `width` el panel mide 850px (tope 94vw). -->\n' +
'<div class="kui-marco">\n' +
'  <div class="kmodal-backdrop open">\n' +
'    <div class="kmodal" role="dialog" aria-modal="true">\n' +
'      <div class="kmodal__head"><b>Visor de transacciones</b></div>\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body" style="min-height:120px;color:var(--color-gris-suave)">\n' +
'        El cuerpo hace scroll por su cuenta; el panel nunca pasa de 92dvh.\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>' },
    { id: "opciones", nombre: "Tarjetas de opción 2×2", clase: "kui-surface--ancho",
      html:
'<!-- Átomo `km-*` de modal.css (2026-10-29). Lo reutilizan modales y drawers;\n' +
'     hoy lo usa el selector de «Importar transacciones» (bancos-drawers.js). -->\n' +
'<div class="km-opciones km-opciones--2x2" style="max-width:520px;width:100%">\n' +
'  <button type="button" class="km-opcion"><span class="o-ico"><i data-lucide="file-text"></i></span><span class="o-txt"><b>Estado de cuenta</b></span></button>\n' +
'  <button type="button" class="km-opcion"><span class="o-ico"><i data-lucide="file-spreadsheet"></i></span><span class="o-txt"><b>Plantilla</b></span></button>\n' +
'  <button type="button" class="km-opcion"><span class="o-ico"><i data-lucide="receipt"></i></span><span class="o-txt"><b>Comprobante de pago</b></span></button>\n' +
'  <button type="button" class="km-opcion"><span class="o-ico"><i data-lucide="square-pen"></i></span><span class="o-txt"><b>Registro manual</b></span></button>\n' +
'</div>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div class="kui-marco" style="height:380px"><div class="kmodal-backdrop open">' +
'<div class="kmodal" role="dialog" aria-modal="true" style="--kmodal-w:520px">' +
'<div class="kmodal__head"><b>Agregar cuenta bancaria</b></div>' +
'<button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>' +
'<div class="kmodal__body" style="min-height:90px;color:var(--color-gris-suave)">Cuerpo del modal</div>' +
'<div class="kmodal__foot"><button type="button" class="kt-btn kt-btn--gris">Cancelar</button>' +
'<button type="button" class="kt-btn">Guardar</button></div>' +
'</div></div></div>',
    partes: [
      { sel: ".kmodal-backdrop", tipo: "zona", lado: "izq", etiqueta: ".kmodal-backdrop",
        desc: "fixed inset 0, --backdrop-modal + blur 2px, z 120" },
      { sel: ".kmodal__head", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kmodal__head",
        desc: "Barra de título opcional, con filete inferior" },
      { sel: ".kmodal__body", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kmodal__body",
        desc: "Hace scroll propio; el panel no pasa de 92dvh" },
      { sel: ".kmodal__close", tipo: "punto", lado: "der", etiqueta: ".kmodal__close",
        desc: "34px flotante arriba-derecha, sobre el contenido" },
      { sel: ".kmodal", tipo: "punto", lado: "der", ancla: "fin", etiqueta: "--kmodal-w",
        desc: "Ancho configurable; 850px por omisión, tope 94vw" },
      { sel: ".kmodal__foot", tipo: "punto", lado: "der", ancla: "centro", dy: 30, etiqueta: ".kmodal__foot",
        desc: "Botonera centrada; --right la alinea a la derecha" }
    ]
  },

  props: [
    { nombre: "title", tipo: "opción JS", def: "—",
      desc: "Dibuja la barra de título y se usa como <code>aria-label</code> del panel. Sin él no hay barra." },
    { nombre: "body", tipo: "opción JS", def: "—",
      desc: "Contenido. Acepta <b>string HTML o Node</b>." },
    { nombre: "foot", tipo: "opción JS", def: "—",
      desc: "Botonera. Acepta string o Node; sin él no se dibuja el pie." },
    { nombre: "width", tipo: "opción JS", def: '"850px"',
      desc: "Se estampa como <code>--kmodal-w</code>. El tope real es <code>94vw</code>." },
    { nombre: "apilar", tipo: "opción JS", def: "false",
      desc: "Abre sin cerrar lo anterior. <b>Un modal a la vez sigue siendo el default</b>: la pila se pide a propósito." },
    { nombre: "desnudo", tipo: "opción JS", def: "false",
      desc: "El contenido trae su propio encabezado y cierre: se omite la × y el cuerpo va sin padding (<code>.kmodal--desnudo</code>). Lo usan los expedientes y, desde el 2026-11-09, las ventanas de REPSE." },
    { nombre: "dialog", tipo: "opción JS", def: "false",
      desc: "Marca el panel con <code>.kdialog</code>: 392px y texto centrado, para una confirmación con botones. <b>No es</b> <code>KTModal.dialog()</code>, que desde el 2026-10-21 es la tarjeta de acuse (ver Diálogo de confirmación)." },
    { nombre: "footRight", tipo: "opción JS", def: "false",
      desc: "Alinea la botonera a la derecha en vez de centrarla." },
    { nombre: "fab", tipo: "opción JS", def: "—",
      desc: "Botón que lo abrió. Se marca con <code>.is-flow-active</code> mientras el modal vive." },
    { nombre: "onClose()", tipo: "evento", def: "—",
      desc: "Corre en cualquier cierre: ×, clic fuera o ESC." },
    { nombre: "KTModal.close()", tipo: "opción JS", def: "—",
      desc: "Cierra <b>el de arriba</b> de la pila." },
    { nombre: "retorno de open()", tipo: "opción JS", def: "—",
      desc: "<code>{ backdrop, panel, body, close }</code>. No hay opción <code>class</code>: una vista que necesita ajustar su modal marca <code>panel</code> después (p. ej. <code>.kmodal--repse</code>)." },
    { nombre: "close() del retorno", tipo: "opción JS", def: "—",
      desc: "Cierra <b>EL SUYO</b>, aunque alguien haya apilado otro encima." },
    { nombre: "km-opciones--2x2", tipo: "clase", def: "—",
      desc: "Átomo de <code>modal.css</code>: cuatro tarjetas <code>.km-opcion</code> en rejilla fija de 2×2, con sombra, sin borde y el ícono suelto en primario (2026-10-29)." },
    { nombre: "aria-modal", tipo: "aria", def: '"true"',
      desc: "Lo pone el componente junto a <code>role=\"dialog\"</code>." }
  ]
});
