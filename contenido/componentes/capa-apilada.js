/* ============================================================================
   CAPA APILADA — `KTCapa` (piel `.kmodal*`)
   Fuentes: js/components/capa.js · css/components/modal.css
   Ficha: js/components/fichas/capa.md — ✅ Aprobado (2026-11-06)
   ----------------------------------------------------------------------------
   El código no cambia desde la extracción (2026-09-25). Los ejemplos salen de
   llamados reales: «Vigencia personalizada» (KTVigencia.abrirPerso, desde el
   drawer «Compartir perfil») y la confirmación destructiva del gestor
   (dlgConfirma en docs.js, piel `.kdoc-preg` de docs.css).
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "capa-apilada",
  nombre: "Capa apilada",
  categoria: "superposiciones",
  alias: ["layer", "capa", "overlay", "dialogo anidado", "sobre drawer"],
  estado: "aprobado",

  descripcion:
    "El diálogo que se abre **encima** de otra superficie ya abierta —un expediente, " +
    "un drawer— para pedir un dato y volver. Vive en z 125, por encima del modal. " +
    "La comparten el gestor documental (sus ocho diálogos), `KTPickRFC`, `KTVigencia`, " +
    "las vistas previas de los perfiles y Validaciones CFDI.",

  fuentes: [
    { tipo: "JS", ruta: "js/components/capa.js" },
    { tipo: "CSS", ruta: "css/components/modal.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/capa.md" }
  ],
  /* docs.css solo por la piel `.kdoc-preg` de la variante «Sin barra de título» */
  assets: { css: ["css/base.css", "css/components/kit.css", "css/components/modal.css", "css/components/drawer.css", "css/components/docs.css"], js: [] },
  modulo: "proveedores",
  anchoPreview: true,

  miniatura: {
    clase: "kui-surface--ancho",
    html:
'<div class="kui-marco" style="height:150px">' +
'<div class="kmodal-backdrop open" style="padding:20px 12px 12px">' +
'<div class="kmodal" role="dialog" style="--kmodal-w:240px">' +
'<div class="kmodal__head"><b>Modal</b></div>' +
'<div class="kmodal__body" style="padding:10px;color:var(--color-gris-suave);font-size:12px">z 120</div></div></div>' +
'<div class="kmodal-backdrop open" style="z-index:125;padding:12px 12px 24px">' +
'<div class="kmodal" role="dialog" style="--kmodal-w:210px">' +
'<div class="kmodal__head"><b>Capa</b></div>' +
'<div class="kmodal__body" style="padding:10px;color:var(--color-gris-suave);font-size:12px">z 125</div></div></div>' +
'</div>'
  },

  variantes: [
    { id: "sobre-drawer", nombre: "Sobre un drawer", clase: "kui-surface--ancho",
      html:
'<!-- El caso que la sacó de docs.js: el drawer «Compartir perfil» no puede\n' +
'     abrir un modal (R-2), así que el rango propio de la vigencia se pide en\n' +
'     una capa que vuelve al mismo sitio (KTVigencia.abrirPerso). -->\n' +
'<div class="kui-marco">\n' +
'  <div class="kui-marco__panel">\n' +
'    <aside class="kdrawer open" role="dialog" aria-label="Compartir perfil" style="--kdrawer-w:340px">\n' +
'      <div class="kdrawer__head"><i data-lucide="share-2"></i><b>Compartir perfil</b></div>\n' +
'      <div class="kdrawer__body" style="color:var(--color-gris-suave)">Paso 2 · Destinatarios</div>\n' +
'    </aside>\n' +
'  </div>\n' +
'  <div class="kmodal-backdrop open" style="z-index:125" role="presentation">\n' +
'    <div class="kmodal" role="dialog" aria-modal="true" style="--kmodal-w:480px">\n' +
'      <div class="kmodal__head"><b>Vigencia personalizada</b></div>\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <!-- el cuerpo lo arma KTVigencia: dos datepickers de día -->\n' +
'      <div class="kmodal__body" style="color:var(--color-gris-suave)">Fecha de inicio · Fecha de fin</div>\n' +
'      <div class="kmodal__foot kmodal__foot--right">\n' +
'        <button type="button" class="kt-btn kt-btn--gris" data-no><i data-lucide="x"></i> Cancelar</button>\n' +
'        <button type="button" class="kt-btn" data-ok><i data-lucide="check"></i> Aplicar</button>\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'// vigencia.js · KTVigencia.abrirPerso\n' +
'var c = KTCapa.abrir({\n' +
'  title: "Vigencia personalizada",\n' +
'  width: "480px",\n' +
'  z: o.z,\n' +
'  clase: o.clase,\n' +
'  body: campos + \'<div data-vres></div><div class="kdoc-err" data-verr></div>\',\n' +
'  foot:\n' +
'    \'<button type="button" class="kt-btn kt-btn--gris" data-no><i data-lucide="x"></i> Cancelar</button>\' +\n' +
'    \'<button type="button" class="kt-btn" data-ok><i data-lucide="check"></i> Aplicar</button>\',\n' +
'  /* cancelar (×, ESC o clic fuera) revierte el dropdown de quien llamó */\n' +
'  onCerrar: function () { if (!aplicado) onOk(null); }\n' +
'});\n' +
'KTDp.attach(c.body);   // el retorno trae body y foot ya montados\n' +
'// …\n' +
'c.close();             // cierre programático: también corre onCerrar' }
      ] },
    { id: "sin-titulo", nombre: "Sin barra de título", clase: "kui-surface--ancho",
      html:
'<!-- Sin `title` no se dibuja la barra: queda solo la × sobre el contenido.\n' +
'     Es la confirmación destructiva del gestor (dlgConfirma, docs.js). -->\n' +
'<div class="kui-marco">\n' +
'  <div class="kmodal-backdrop open" style="z-index:125" role="presentation">\n' +
'    <div class="kmodal kdoc-preg" role="dialog" aria-modal="true" style="--kmodal-w:700px">\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body">\n' +
'        <div class="kdoc-preg__txt">\n' +
'          <h3>¿Eliminar los 3 elementos seleccionados?</h3>\n' +
'          <p>Deberá volver a cargar el contenido para recuperarlo.</p>\n' +
'        </div>\n' +
'      </div>\n' +
'      <div class="kmodal__foot kmodal__foot--right">\n' +
'        <button type="button" class="kt-btn kt-btn--gris" data-no><i data-lucide="x"></i> Cancelar</button>\n' +
'        <button type="button" class="kt-btn kt-btn--rojo" data-ok><i data-lucide="trash-2"></i> Eliminar</button>\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'// docs.js · dlgConfirma  (capa = KTCapa.abrir)\n' +
'var c = capa({\n' +
'  title: "",\n' +
'  width: "700px",\n' +
'  clase: "kdoc-preg",\n' +
'  body: \'<div class="kdoc-preg__txt"><h3>\' + esc(o.titulo) + "</h3>" +\n' +
'    (o.texto ? "<p>" + esc(o.texto) + "</p>" : "") + "</div>",\n' +
'  foot:\n' +
'    \'<button type="button" class="kt-btn kt-btn--gris" data-no><i data-lucide="x"></i> Cancelar</button>\' +\n' +
'    \'<button type="button" class="kt-btn kt-btn--rojo" data-ok><i data-lucide="trash-2"></i> Eliminar</button>\'\n' +
'});\n' +
'c.foot.querySelector("[data-no]").addEventListener("click", c.close);\n' +
'c.foot.querySelector("[data-ok]").addEventListener("click", function () { c.close(); o.onOk(); });' }
      ] },
    { id: "doble", nombre: "Capa sobre capa", clase: "kui-surface--ancho",
      html:
'<!-- `z: 126` apila una capa sobre otra. KTPickRFC y KTVigencia reenvían\n' +
'     su `o.z`; al 2026-12-09 ningún llamado lo sube. -->\n' +
'<div class="kui-marco">\n' +
'  <div class="kmodal-backdrop open" style="z-index:125" role="presentation">\n' +
'    <div class="kmodal" role="dialog" aria-modal="true" style="--kmodal-w:420px">\n' +
'      <div class="kmodal__head"><b>Elegir RFC</b></div>\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body" style="color:var(--color-gris-suave);min-height:70px">Capa en z 125</div>\n' +
'      <div class="kmodal__foot kmodal__foot--right"></div>\n' +
'    </div>\n' +
'  </div>\n' +
'  <div class="kmodal-backdrop open" style="z-index:126" role="presentation">\n' +
'    <div class="kmodal" role="dialog" aria-modal="true" style="--kmodal-w:340px">\n' +
'      <div class="kmodal__head"><b>Rango propio</b></div>\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body" style="color:var(--color-gris-suave)">Capa en z 126</div>\n' +
'      <div class="kmodal__foot kmodal__foot--right"></div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div class="kui-marco" style="height:360px">' +
'<div class="kmodal-backdrop open" style="z-index:125" role="presentation">' +
'<div class="kmodal" role="dialog" aria-modal="true" style="--kmodal-w:480px">' +
'<div class="kmodal__head"><b>Vigencia personalizada</b></div>' +
'<button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>' +
'<div class="kmodal__body" style="min-height:70px;color:var(--color-gris-suave)">Cuerpo de la capa</div>' +
'<div class="kmodal__foot kmodal__foot--right">' +
'<button type="button" class="kt-btn kt-btn--gris" data-no><i data-lucide="x"></i> Cancelar</button>' +
'<button type="button" class="kt-btn" data-ok><i data-lucide="check"></i> Aplicar</button></div>' +
'</div></div></div>',
    partes: [
      { sel: ".kmodal-backdrop", tipo: "zona", lado: "izq", etiqueta: "backdrop z 125",
        desc: "Propio, por encima del modal (120)" },
      { sel: ".kmodal__head", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: "title opcional",
        desc: "Sin él no se dibuja la barra" },
      { sel: ".kmodal__close", tipo: "punto", lado: "der", etiqueta: ".kmodal__close",
        desc: "Siempre presente, a diferencia del modal `desnudo`" },
      { sel: ".kmodal", tipo: "punto", lado: "der", ancla: "fin", etiqueta: "width → --kmodal-w",
        desc: "560px por omisión; el modal usa 850" },
      { sel: ".kmodal__foot", tipo: "punto", lado: "der", ancla: "centro", etiqueta: "foot--right",
        desc: "La capa alinea su pie a la derecha" }
    ]
  },

  props: [
    { nombre: "title", tipo: "opción JS", def: "—",
      desc: "<b>Opcional</b>: sin él no se dibuja la barra de título y queda solo la × sobre el contenido." },
    { nombre: "body", tipo: "opción JS", def: "—",
      desc: "Contenido. Acepta string HTML o Node." },
    { nombre: "foot", tipo: "opción JS", def: "—",
      desc: "Botonera, siempre alineada a la derecha (<code>kmodal__foot--right</code>). Acepta string HTML o Node; " +
            "sin él el pie queda vacío pero se dibuja." },
    { nombre: "width", tipo: "opción JS", def: '"560px"',
      desc: "Se estampa como <code>--kmodal-w</code>." },
    { nombre: "z", tipo: "opción JS", def: "125",
      desc: "Sube a <b>126</b> para apilar una capa sobre otra. <code>KTPickRFC</code> y <code>KTVigencia</code> lo reenvían desde sus opciones." },
    { nombre: "clase", tipo: "opción JS", def: "—",
      desc: "Clase extra en el panel, para que la vista ajuste su maqueta interna " +
            "(<code>kdoc-preg</code>, <code>kpc-pvcapa</code>, <code>kvc-alc-capa</code>; el gestor en Mi agrega <code>kdoc-capa--mi</code>)." },
    { nombre: "onCerrar()", tipo: "evento", def: "—",
      desc: "Corre en <b>cualquier</b> cierre: ×, clic fuera o ESC. Es lo que permite «cancelar revierte» sin duplicar handler." },
    { nombre: "onKey(e)", tipo: "evento", def: "—",
      desc: "Teclas distintas de ESC, por si el contenido necesita atajos propios (la vista previa del gestor pasa archivos con ← →)." },
    { nombre: "retorno de abrir()", tipo: "opción JS", def: "—",
      desc: "<code>{ bd, body, foot, close }</code>: el backdrop, el cuerpo y el pie ya montados —para cablear botones o " +
            "montar componentes después— y <code>close()</code>, el cierre programático, que también dispara <code>onCerrar</code>." },
    { nombre: "clic fuera", tipo: "evento", def: "—",
      desc: "Cierra solo si el objetivo <b>es</b> el backdrop: un clic dentro del panel nunca la cierra." },
    { nombre: "ESC en fase de captura", tipo: "evento", def: "—",
      desc: "<b>Detalle clave</b>: sin capturar, la tecla llegaría también al drawer o modal de abajo y cerraría los dos de un golpe." }
  ]
});
