/* ============================================================================
   DIÁLOGO DE CONFIRMACIÓN — `.kdoc-res` · KTModal.dialog · KTModal.descarga
   (y la confirmación con botones `.kdialog`, `KTModal.open({ dialog: true })`)
   Fuentes: js/components/modal.js · css/components/docs.css (la tarjeta)
            css/components/modal.css (su posición y `.kdialog`)
   Ficha: js/components/fichas/modal.md
   Desde el 2026-10-21 `KTModal.dialog` ya no es un modal centrado: es la tarjeta
   de resultado del gestor documental, arriba a la derecha. Los videos viven en
   assets/animaciones/ del repositorio; `KTModal.dialog` los pide con ruta
   relativa a la plataforma, así que aquí se pinta su markup con la ruta al repo.
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "dialogo-de-confirmacion",
  nombre: "Diálogo de confirmación",
  categoria: "superposiciones",
  alias: ["dialog", "confirmacion", "acuse", "alerta", "aviso modal", "resultado", "kdoc-res"],
  estado: "aprobado",

  descripcion:
    "Acuse de resultado tras una acción: tarjeta de 360px **arriba a la derecha**, con la animación de " +
    "proceso, título teñido por tipo, texto y ×. **No bloquea la pantalla** y se va sola a los 4.2 s. " +
    "Si el usuario tiene que decidir algo, no es un acuse: es una confirmación con botones o un modal.",

  fuentes: [
    { tipo: "JS", ruta: "js/components/modal.js" },
    { tipo: "CSS", ruta: "css/components/docs.css" },
    { tipo: "CSS", ruta: "css/components/modal.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/modal.md" }
  ],
  assets: { css: ["css/base.css", "css/components/kit.css", "css/components/modal.css", "css/components/docs.css"], js: [] },
  modulo: "fiscal",
  anchoPreview: true,

  miniatura: {
    clase: "kui-surface--ancho",
    html:
'<div style="position:relative;height:110px">' +
'<div class="kdoc-res kdoc-res--exito" role="status" style="position:absolute;right:0;top:12px;width:280px">' +
'<video class="kdoc-res__gif" src="../kuantik_prototipo/assets/animaciones/proceso-exitoso.mp4" muted autoplay loop playsinline aria-hidden="true"></video>' +
'<div class="kdoc-res__txt"><b>Reporte solicitado</b><p>Te llegará al correo.</p></div>' +
'<button type="button" class="kdoc-res__x" aria-label="Cerrar"><i data-lucide="x"></i></button>' +
'</div></div>'
  },

  variantes: [
    { id: "ok", nombre: "Éxito", clase: "kui-surface--ancho",
      html:
'<!-- Lo emite KTModal.dialog() dentro de una pila fija arriba a la derecha\n' +
'     (`.kdoc-res-pila.kres-pila`); aquí la tarjeta va anclada al preview. -->\n' +
'<div style="position:relative;height:110px">\n' +
'  <div class="kdoc-res kdoc-res--exito" role="status" style="position:absolute;right:0;top:12px">\n' +
'    <video class="kdoc-res__gif" src="../kuantik_prototipo/assets/animaciones/proceso-exitoso.mp4" muted autoplay loop playsinline aria-hidden="true"></video>\n' +
'    <div class="kdoc-res__txt"><b>Reporte solicitado</b><p>Te llegará al correo registrado en unos minutos.</p></div>\n' +
'    <button type="button" class="kdoc-res__x" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'KTModal.dialog({\n' +
'  tipo: "exito",\n' +
'  titulo: "Reporte solicitado",\n' +
'  texto: "Te llegará al correo registrado en unos minutos."\n' +
'});' }
      ] },
    { id: "warn", nombre: "Aviso", clase: "kui-surface--ancho",
      html:
'<!-- `tono: "rojo"` (o "warn" / "aviso") de los llamados anteriores se lee como tipo "aviso". -->\n' +
'<div style="position:relative;height:110px">\n' +
'  <div class="kdoc-res kdoc-res--aviso" role="alert" style="position:absolute;right:0;top:12px">\n' +
'    <video class="kdoc-res__gif" src="../kuantik_prototipo/assets/animaciones/alerta-de-proceso.mp4" muted autoplay loop playsinline aria-hidden="true"></video>\n' +
'    <div class="kdoc-res__txt"><b>No se pudo cancelar</b><p>El comprobante tiene un complemento de pago relacionado.</p></div>\n' +
'    <button type="button" class="kdoc-res__x" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'KTModal.dialog({\n' +
'  tipo: "aviso",            // o el `tono: "rojo"` de los llamados anteriores\n' +
'  titulo: "No se pudo cancelar",\n' +
'  texto: "El comprobante tiene un complemento de pago relacionado."\n' +
'});' }
      ] },
    { id: "error", nombre: "Error", clase: "kui-surface--ancho",
      html:
'<!-- El tipo existe en modal.js; al 2026-12-09 ningún llamado lo usa todavía. -->\n' +
'<div style="position:relative;height:110px">\n' +
'  <div class="kdoc-res kdoc-res--error" role="alert" style="position:absolute;right:0;top:12px">\n' +
'    <video class="kdoc-res__gif" src="../kuantik_prototipo/assets/animaciones/proceso-erroneo.mp4" muted autoplay loop playsinline aria-hidden="true"></video>\n' +
'    <div class="kdoc-res__txt"><b>No se pudo procesar</b><p>Revisa el archivo e inténtalo de nuevo.</p></div>\n' +
'    <button type="button" class="kdoc-res__x" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'KTModal.dialog({\n' +
'  tipo: "error",            // o `tono: "error"`\n' +
'  titulo: "No se pudo procesar",\n' +
'  texto: "Revisa el archivo e inténtalo de nuevo.",\n' +
'  autoClose: false          // solo se va con la ×\n' +
'});' }
      ] },
    { id: "descarga", nombre: "Acuse de descarga · KTModal.descarga", clase: "kui-surface--ancho",
      html:
'<!-- Lo emite KTModal.descarga() (2026-12-09): el mismo acuse que KTModal.dialog pinta desde\n' +
'     el 2026-10-21, tarjeta `.kdoc-res` arriba a la derecha con la animación de proceso.\n' +
'     En la plataforma el video vive en assets/animaciones/ del repositorio. -->\n' +
'<div style="position:relative;height:96px">\n' +
'  <div class="kdoc-res kdoc-res--exito" role="status" style="position:absolute;right:0;top:12px">\n' +
'    <video class="kdoc-res__gif" src="../kuantik_prototipo/assets/animaciones/proceso-exitoso.mp4" muted autoplay loop playsinline aria-hidden="true"></video>\n' +
'    <div class="kdoc-res__txt"><b>Descargando archivo..</b><p>El archivo CSV se ha descargado correctamente.</p></div>\n' +
'    <button type="button" class="kdoc-res__x" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'KTModal.descarga("CSV");\n' +
'// o con el texto completo:\n' +
'KTModal.descarga({ texto: "El PDF se ha descargado." });' }
      ] },
    { id: "pila", nombre: "Varios a la vez", clase: "kui-surface--ancho",
      html:
'<!-- Cada llamado se suma a la misma pila, uno bajo otro; la pila se retira con la\n' +
'     última tarjeta. En la plataforma es `position: fixed`, por encima de modales\n' +
'     (120+) y capas de bancos (126). -->\n' +
'<div style="position:relative;height:200px">\n' +
'  <div class="kdoc-res-pila kres-pila" style="position:absolute;top:12px;right:0">\n' +
'    <div class="kdoc-res kdoc-res--exito" role="status">\n' +
'      <video class="kdoc-res__gif" src="../kuantik_prototipo/assets/animaciones/proceso-exitoso.mp4" muted autoplay loop playsinline aria-hidden="true"></video>\n' +
'      <div class="kdoc-res__txt"><b>Información actualizada</b><p>Se guardaron los cambios correctamente.</p></div>\n' +
'      <button type="button" class="kdoc-res__x" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'    </div>\n' +
'    <div class="kdoc-res kdoc-res--exito" role="status">\n' +
'      <video class="kdoc-res__gif" src="../kuantik_prototipo/assets/animaciones/proceso-exitoso.mp4" muted autoplay loop playsinline aria-hidden="true"></video>\n' +
'      <div class="kdoc-res__txt"><b>Descargando archivo..</b><p>El archivo CSV se ha descargado correctamente.</p></div>\n' +
'      <button type="button" class="kdoc-res__x" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>' },
    { id: "botones", nombre: "Confirmación con botones · open({ dialog: true })", clase: "kui-surface--ancho",
      html:
'<!-- Para PREGUNTAR, el acuse no sirve (se va solo): `KTModal.open({ dialog: true })`\n' +
'     marca el panel con `.kdialog` (392px, centrado) y lleva pie. Así lo usa Mi cuenta. -->\n' +
'<div class="kui-marco">\n' +
'  <div class="kmodal-backdrop open">\n' +
'    <div class="kmodal kdialog" role="dialog" aria-modal="true">\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body">\n' +
'        <div class="kd-ico"><i data-lucide="log-out"></i></div>\n' +
'        <h3>¿Cerrar sesión?</h3>\n' +
'        <p>Tendrás que volver a ingresar tu correo y contraseña.</p>\n' +
'      </div>\n' +
'      <div class="kmodal__foot">\n' +
'        <button type="button" class="kt-btn kt-btn--gris"><i data-lucide="x"></i> Cancelar</button>\n' +
'        <button type="button" class="kt-btn"><i data-lucide="log-out"></i> Cerrar sesión</button>\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'var m = KTModal.open({\n' +
'  dialog: true,\n' +
'  body: \'<div class="kd-ico"><i data-lucide="log-out"></i></div>\' +\n' +
'        "<h3>¿Cerrar sesión?</h3><p>Tendrás que volver a ingresar tu correo y contraseña.</p>",\n' +
'  foot: botonesHTML\n' +
'});\n' +
'// `tono: "rojo"` en la vista → .kd-ico--warn y el botón de acción en .kt-btn--rojo' }
      ] }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div style="position:relative;height:130px">' +
'<div class="kdoc-res kdoc-res--exito" role="status" style="position:absolute;right:120px;top:24px">' +
'<video class="kdoc-res__gif" src="../kuantik_prototipo/assets/animaciones/proceso-exitoso.mp4" muted autoplay loop playsinline aria-hidden="true"></video>' +
'<div class="kdoc-res__txt"><b>Reporte solicitado</b><p>Te llegará al correo en unos minutos.</p></div>' +
'<button type="button" class="kdoc-res__x" aria-label="Cerrar"><i data-lucide="x"></i></button>' +
'</div></div>',
    partes: [
      { sel: ".kdoc-res", tipo: "zona", lado: "izq", etiqueta: ".kdoc-res",
        desc: "360px, radio --radius-md, padding --space-4 y sombra propia; entra bajando 6px" },
      { sel: ".kdoc-res__gif", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kdoc-res__gif",
        desc: "Video de 5 s en bucle de assets/animaciones/ (36px); su fondo se funde con el blanco" },
      { sel: ".kdoc-res__txt b", tipo: "punto", lado: "der", etiqueta: "b",
        desc: "Título 16/700 en --kdoc-res-tinte: menta, amarillo-400 o rojo según el tipo" },
      { sel: ".kdoc-res__txt p", tipo: "punto", lado: "der", ancla: "centro", etiqueta: "p",
        desc: "Texto --text-sm en --color-texto" },
      { sel: ".kdoc-res__x", tipo: "punto", lado: "der", ancla: "fin", etiqueta: ".kdoc-res__x",
        desc: "Cierre de 20px; rojo al pasar el cursor" }
    ]
  },

  props: [
    { nombre: "KTModal.dialog(o)", tipo: "opción JS", def: "—",
      desc: "Acuse de resultado. Devuelve <code>{ backdrop: null, panel, body, close }</code>: no hay backdrop porque no bloquea la pantalla." },
    { nombre: "tipo", tipo: "opción JS", def: '"exito"',
      desc: '<code>"exito"</code> · <code>"aviso"</code> · <code>"error"</code>: animación, tinte del título y <code>role</code> (<code>status</code> en éxito, <code>alert</code> en los otros dos).' },
    { nombre: "tono", tipo: "opción JS", def: "—",
      desc: 'Compatibilidad con los llamados anteriores: sin <code>tipo</code>, <code>"rojo"</code> / <code>"warn"</code> / <code>"aviso"</code> → aviso; <code>"error"</code> → error; el resto → éxito.' },
    { nombre: "titulo", tipo: "opción JS", def: "—",
      desc: "Título en negrita, teñido por tipo. Es el único campo obligatorio." },
    { nombre: "texto", tipo: "opción JS", def: "—",
      desc: "Párrafo bajo el título; sin él no se pinta." },
    { nombre: "autoClose", tipo: "opción JS", def: "4200",
      desc: "Milisegundos antes de irse. Con el cursor encima espera; al salir, se va a los 1.2 s. Con <code>false</code> solo cierra la ×." },
    { nombre: "icon · apilar · fab", tipo: "opción JS", def: "—",
      desc: "Ya no se leen: el GIF sustituye al ícono y la tarjeta no bloquea, así que no hace falta apilarla. Siguen en llamados anteriores al 2026-10-21." },
    { nombre: "KTModal.descarga({ archivo | texto, titulo, autoClose })", tipo: "opción JS", def: "—",
      desc: "Preajuste aditivo de <code>dialog</code> (2026-12-09): título «Descargando archivo..» y texto «El archivo ‹archivo› se ha descargado correctamente.», o el <code>texto</code> completo. Acepta también una cadena: <code>KTModal.descarga(\"CSV\")</code>." },
    { nombre: "kdoc-res--exito · --aviso · --error", tipo: "clase", def: "—",
      desc: "Fijan <code>--kdoc-res-tinte</code>: <code>--color-menta</code>, <code>--color-amarillo-400</code> o <code>--color-rojo</code>. La piel es la del diálogo de resultado del gestor documental (<code>docs.css</code>)." },
    { nombre: "kdoc-res-pila · kres-pila", tipo: "clase", def: "—",
      desc: "La pila fija donde se suman las tarjetas: <code>kres-pila</code> (<code>modal.css</code>) la ancla arriba a la derecha del viewport en z 130. Debajo de 600px la tarjeta toma el ancho de la pantalla." },
    { nombre: "dialog (de open)", tipo: "opción JS", def: "false",
      desc: "<code>KTModal.open({ dialog: true })</code>: panel <code>.kdialog</code> de 392px y texto centrado, con <code>.kd-ico</code> (<code>--warn</code> en rojo). Es la forma de <b>preguntar</b> con botones." }
  ]
});
