/* ============================================================================
   PANEL LATERAL — `.kdrawer` · KTDrawer
   Fuentes: js/components/drawer.js · css/components/drawer.css
   Ficha: js/components/fichas/drawer.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "panel-lateral",
  nombre: "Panel lateral",
  categoria: "superposiciones",
  alias: ["drawer", "panel", "lateral", "sidepanel", "cajon"],
  estado: "aprobado",

  descripcion:
    "Panel anclado al borde derecho del contenedor blanco. **Lo abre el centro de " +
    "control, nunca un botón de vista** (R-2), y termina exactamente donde termina el panel.",

  fuentes: [
    { tipo: "JS", ruta: "js/components/drawer.js" },
    { tipo: "CSS", ruta: "css/components/drawer.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/drawer.md" }
  ],
  /* modal.css: los formularios del drawer reutilizan los átomos `km-*` (regla de drawer.md). */
  assets: { css: ["css/base.css", "css/components/kit.css", "css/shell.css", "css/components/modal.css", "css/components/drawer.css"], js: [] },
  modulo: "datahub",
  anchoPreview: true,

  miniatura: {
    clase: "kui-surface--ancho",
    html:
'<div class="kui-marco" style="height:150px">' +
'<div class="kdrawer-backdrop open"></div>' +
'<div class="kui-marco__panel">' +
'<aside class="kdrawer open" role="dialog" aria-label="Importar" style="--kdrawer-w:150px">' +
'<div class="kdrawer__head" style="padding:12px 8px"><i data-lucide="upload"></i><b>Importar</b></div>' +
'<div class="kdrawer__body" style="padding:8px"><div class="kds-band">① Archivo</div></div>' +
'</aside></div></div>'
  },

  variantes: [
    { id: "base", nombre: "Con centro de control", clase: "kui-surface--ancho",
      html:
'<div class="kui-marco" style="height:460px">\n' +
'  <div class="kdrawer-backdrop open"></div>\n' +
'  <div class="kui-marco__panel">\n' +
'    <aside class="kdrawer open" role="dialog" aria-label="Importar transacciones" style="--kdrawer-w:420px">\n' +
'      <button type="button" class="kdrawer__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kdrawer__head"><i data-lucide="upload"></i><b>Importar transacciones</b></div>\n' +
'      <div class="kdrawer__body">\n' +
'        <div class="kds-band">① Selecciona el archivo</div>\n' +
'        <p style="color:var(--color-gris-suave);font-size:14px;margin-top:12px">Formatos aceptados: CSV y XLSX.</p>\n' +
'      </div>\n' +
'      <div class="kdrawer__foot">\n' +
'        <button type="button" class="kt-btn kt-btn--gris">Cancelar</button>\n' +
'        <button type="button" class="kt-btn">Importar</button>\n' +
'      </div>\n' +
'    </aside>\n' +
'    <!-- La pastilla se desplaza al borde del drawer y estrena un chevron. -->\n' +
'    <div class="floating-actions" role="toolbar" aria-label="Centro de control"\n' +
'         style="right:420px">\n' +
'      <button type="button" class="fab fab--cerrar-drawer" aria-label="Cerrar panel"><i data-lucide="chevron-right"></i></button>\n' +
'      <span class="fab-divisor"></span>\n' +
'      <button type="button" class="fab is-drawer-active" aria-label="Importar"><i data-lucide="upload"></i><span class="fab-label">Importar</span></button>\n' +
'      <span class="fab-divisor"></span>\n' +
'      <button type="button" class="fab" aria-label="Descargar"><i data-lucide="download"></i><span class="fab-label">Descargar</span></button>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'KTDrawer.open({\n' +
'  icon: "upload",\n' +
'  title: "Importar transacciones",\n' +
'  width: "420px",\n' +
'  body: cuerpoHTML,\n' +
'  foot: pieHTML,\n' +
'  fab: botonDelCentroDeControl,\n' +
'  onClose: function () { /* … */ }\n' +
'});' }
      ] },
    { id: "sin-pie", nombre: "Sin pie", clase: "kui-surface--ancho",
      html:
'<div class="kui-marco" style="height:420px">\n' +
'  <div class="kdrawer-backdrop open"></div>\n' +
'  <div class="kui-marco__panel">\n' +
'    <aside class="kdrawer open" role="dialog" aria-label="Detalle" style="--kdrawer-w:360px">\n' +
'      <button type="button" class="kdrawer__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kdrawer__head"><i data-lucide="file-text"></i><b>Detalle del comprobante</b></div>\n' +
'      <div class="kdrawer__body" style="color:var(--color-gris-suave)">Sin `foot` el panel no dibuja pie.</div>\n' +
'    </aside>\n' +
'  </div>\n' +
'</div>' },
    { id: "ancho", nombre: "Ancho por omisión", clase: "kui-surface--ancho",
      html:
'<!-- Sin `width` mide 750px, con tope `calc(100% - 56px)`. -->\n' +
'<div class="kui-marco" style="height:420px">\n' +
'  <div class="kdrawer-backdrop open"></div>\n' +
'  <div class="kui-marco__panel">\n' +
'    <aside class="kdrawer open" role="dialog" aria-label="Solicitar reporte">\n' +
'      <button type="button" class="kdrawer__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kdrawer__head"><i data-lucide="file-down"></i><b>Solicitar reporte</b></div>\n' +
'      <div class="kdrawer__body" style="color:var(--color-gris-suave)">El panel se topa con el borde del contenedor.</div>\n' +
'    </aside>\n' +
'  </div>\n' +
'</div>' },
    { id: "centro", nombre: "Botonera en el cuerpo", clase: "kui-surface--ancho",
      html:
'<!-- Fiscal › IVA › Excluir del pre-cálculo (2026-11-17): sin `foot`; la botonera va\n' +
'     DENTRO del cuerpo, centrada bajo el campo, con botones de 224px. -->\n' +
'<div class="kui-marco" style="height:460px">\n' +
'  <div class="kdrawer-backdrop open"></div>\n' +
'  <div class="kui-marco__panel">\n' +
'    <aside class="kdrawer open" role="dialog" aria-label="Excluir del pre-cálculo" style="--kdrawer-w:600px">\n' +
'      <button type="button" class="kdrawer__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kdrawer__head"><i data-lucide="ban"></i><b>Excluir del pre-cálculo</b></div>\n' +
'      <div class="kdrawer__body">\n' +
'        <div class="kds"><div class="kds-col">\n' +
'          <div class="kds-banner kds-banner--conteo"><span>Facturas seleccionadas</span><b>3</b></div>\n' +
'          <div class="km-campo"><label for="kui-exc-motivo"><b>*</b>Motivo de exclusión</label>\n' +
'            <select id="kui-exc-motivo"><option value="">-- Seleccione una opción --</option></select></div>\n' +
'          <div class="kds-btns kds-btns--centro">\n' +
'            <button type="button" class="kt-btn kt-btn--rojo"><i data-lucide="arrow-left"></i> Cancelar</button>\n' +
'            <button type="button" class="kt-btn"><i data-lucide="ban"></i> Excluir facturas</button>\n' +
'          </div>\n' +
'        </div></div>\n' +
'      </div>\n' +
'    </aside>\n' +
'  </div>\n' +
'</div>' },
    { id: "guarda", nombre: "Guarda de cierre", clase: "kui-surface--ancho",
      html:
'<!-- `antesDeCerrar` (2026-11-09, Importar estado de cuenta): mientras procesa o\n' +
'     revisa, cerrar pregunta antes. La pregunta es de la vista (KTBancos.pregunta);\n' +
'     lo que aporta el drawer es la guarda. Ver «Ver código». -->\n' +
'<div class="kui-marco" style="height:460px">\n' +
'  <div class="kdrawer-backdrop open"></div>\n' +
'  <div class="kui-marco__panel">\n' +
'    <aside class="kdrawer open" role="dialog" aria-label="Importar estado de cuenta" style="--kdrawer-w:600px">\n' +
'      <button type="button" class="kdrawer__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kdrawer__head"><i data-lucide="upload"></i><b>Importar estado de cuenta</b></div>\n' +
'      <div class="kdrawer__body" style="color:var(--color-gris-suave)">Procesando el archivo…</div>\n' +
'    </aside>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'var d = KTDrawer.open({\n' +
'  icon: "upload",\n' +
'  title: "Importar estado de cuenta",\n' +
'  body: cuerpoHTML,\n' +
'  fab: fab,\n' +
'  // ×, chevron, ESC, clic fuera y abrir otro drawer encima la consultan;\n' +
'  // la navegación del router (close(true)) no.\n' +
'  antesDeCerrar: function (cerrar) {\n' +
'    if (!procesando) return true;\n' +
'    KTBancos.pregunta({\n' +
'      titulo: "¿Quieres cerrar y cancelar el procesamiento?",\n' +
'      cancelar: "Seguir procesando", accion: "Cancelar y cerrar",\n' +
'      icono: "circle-stop", onOk: cerrar\n' +
'    });\n' +
'    return false;            // detiene el cierre; `cerrar()` lo completa después\n' +
'  }\n' +
'});\n' +
'if (!d) return;             // la guarda del drawer anterior frenó el reemplazo\n' +
'\n' +
'd.ancho("1200px");          // cambia el ancho del drawer abierto, con transición' }
      ] }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div class="kui-marco" style="height:400px">' +
'<div class="kdrawer-backdrop open"></div>' +
'<div class="kui-marco__panel">' +
'<aside class="kdrawer open" role="dialog" aria-label="Importar" style="--kdrawer-w:380px">' +
'<button type="button" class="kdrawer__close" aria-label="Cerrar"><i data-lucide="x"></i></button>' +
'<div class="kdrawer__head"><i data-lucide="upload"></i><b>Importar transacciones</b></div>' +
'<div class="kdrawer__body" style="color:var(--color-gris-suave)">Cuerpo del panel</div>' +
'<div class="kdrawer__foot"><button type="button" class="kt-btn">Importar</button></div>' +
'</aside></div></div>',
    partes: [
      { sel: ".kdrawer-backdrop", tipo: "zona", lado: "izq", etiqueta: ".kdrawer-backdrop",
        desc: "Sombra de enfoque --backdrop-panel en z 114; el clic cierra" },
      { sel: ".kdrawer__head", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kdrawer__head",
        desc: "Título centrado con ícono en el primario" },
      { sel: ".kdrawer", tipo: "zona", lado: "der", etiqueta: ".kdrawer",
        desc: "absolute top/right/bottom 0: termina donde termina el panel" },
      { sel: ".kdrawer__close", tipo: "punto", lado: "der", etiqueta: ".kdrawer__close",
        desc: "34px arriba-derecha" },
      { sel: ".kdrawer__foot", tipo: "punto", lado: "der", ancla: "centro", dy: 30, etiqueta: ".kdrawer__foot",
        desc: "Botonera; sin `foot` no se dibuja" }
    ]
  },

  props: [
    { nombre: "title", tipo: "opción JS", def: '""',
      desc: "Título del panel; también es su <code>aria-label</code>." },
    { nombre: "icon", tipo: "opción JS", def: "—",
      desc: "Ícono Lucide a la izquierda del título." },
    { nombre: "body", tipo: "opción JS", def: "—",
      desc: "Contenido. Acepta string HTML o Node." },
    { nombre: "foot", tipo: "opción JS", def: "—",
      desc: "Botonera. Sin él no se dibuja el pie." },
    { nombre: "width", tipo: "opción JS", def: '"750px"',
      desc: "Se estampa como <code>--kdrawer-w</code> en <code>.panel</code>. Tope <code>calc(100% - 56px)</code>." },
    { nombre: "fab", tipo: "opción JS", def: "—",
      desc: "Acción del centro de control que lo abrió: se resalta con <code>.is-drawer-active</code>." },
    { nombre: "onClose()", tipo: "evento", def: "—",
      desc: "Corre en cualquier cierre: ×, chevron, clic fuera, ESC o navegación del router." },
    { nombre: "antesDeCerrar(cerrar)", tipo: "opción JS", def: "—",
      desc: "Guarda opcional (2026-11-09). Si devuelve <code>false</code>, detiene el cierre que pide la persona (×, chevron, ESC, clic fuera <b>y abrir otro drawer encima</b>); puede llamar <code>cerrar()</code> después, p. ej. al confirmar un diálogo. La navegación del router no la consulta." },
    { nombre: "retorno de open()", tipo: "opción JS", def: "—",
      desc: "<code>{ el, body, close, ancho(w) }</code>, o <code>null</code> si la guarda del drawer abierto frenó el reemplazo: quien pueda abrirse con una guarda viva lo comprueba." },
    { nombre: "ancho(w)", tipo: "opción JS", def: "—",
      desc: "Cambia el ancho del drawer ya abierto; <code>.kdrawer</code> anima <code>width</code> con la misma curva que la entrada." },
    { nombre: "ESC con un modal encima", tipo: "evento", def: "—",
      desc: "No cierra el drawer: si hay un <code>.kmodal-backdrop.open</code>, la tecla es del modal (2026-11-09; antes cerraba los dos)." },
    { nombre: "kds-btns--centro", tipo: "clase", def: "—",
      desc: "Botonera <b>dentro del cuerpo</b>, centrada bajo el campo, con botones de 224px (Fiscal › IVA, 2026-11-17). <code>.kds-btns</code> y <code>--end</code> no cambian." },
    { nombre: "KTDrawer.close(instantaneo)", tipo: "opción JS", def: "false",
      desc: "Con <code>true</code> quita el panel sin animar y sin consultar <code>antesDeCerrar</code>. Es lo que usa el router al navegar." },
    { nombre: "KTDrawer.abierto", tipo: "opción JS", def: "false",
      desc: "Getter de solo lectura: dice si hay un drawer vivo." },
    { nombre: "has-drawer", tipo: "clase", def: "—",
      desc: "Se añade a <code>.panel</code>: desplaza el centro de control al borde izquierdo del drawer." },
    { nombre: "drawer-abierto", tipo: "clase", def: "—",
      desc: "Se añade al <code>&lt;body&gt;</code> y oculta el botón de ayuda mientras el panel vive." },
    { nombre: "fab--cerrar-drawer", tipo: "clase", def: "—",
      desc: "Chevron que el componente antepone en la pastilla para colapsar el panel." }
  ]
});
