/* ============================================================================
   CAPA APILADA — `KTCapa` (piel `.kmodal*`)
   Fuentes: js/components/capa.js · css/components/modal.css
   Ficha: js/components/fichas/capa.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "capa-apilada",
  nombre: "Capa apilada",
  categoria: "superposiciones",
  alias: ["layer", "capa", "overlay", "dialogo anidado", "sobre drawer"],
  estado: "pendiente de validación",

  descripcion:
    "El diálogo que se abre **encima** de otra superficie ya abierta —un expediente, " +
    "un drawer— para pedir un dato y volver. Vive en z 125, por encima del modal.",

  fuentes: [
    { tipo: "JS", ruta: "js/components/capa.js" },
    { tipo: "CSS", ruta: "css/components/modal.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/capa.md" }
  ],
  assets: { css: ["css/base.css", "css/components/kit.css", "css/components/modal.css", "css/components/drawer.css"], js: [] },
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
'<!-- El caso que la hizo nacer: el drawer no puede abrir un modal (R-2), así\n' +
'     que el dato se pide en una capa que vuelve al mismo sitio. -->\n' +
'<div class="kui-marco">\n' +
'  <div class="kui-marco__panel">\n' +
'    <aside class="kdrawer open" role="dialog" aria-label="Compartir perfil" style="--kdrawer-w:340px">\n' +
'      <div class="kdrawer__head"><i data-lucide="share-2"></i><b>Compartir perfil</b></div>\n' +
'      <div class="kdrawer__body" style="color:var(--color-gris-suave)">Paso 2 · Destinatarios</div>\n' +
'    </aside>\n' +
'  </div>\n' +
'  <div class="kmodal-backdrop open" style="z-index:125">\n' +
'    <div class="kmodal" role="dialog" aria-modal="true" style="--kmodal-w:420px">\n' +
'      <div class="kmodal__head"><b>Elegir RFC</b></div>\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body">\n' +
'        <input class="kt-input" placeholder="Buscar en el directorio" />\n' +
'      </div>\n' +
'      <div class="kmodal__foot kmodal__foot--right">\n' +
'        <button type="button" class="kt-btn">Elegir</button>\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "JS", txt:
'var capa = KTCapa.abrir({\n' +
'  title: "Elegir RFC",\n' +
'  width: "420px",\n' +
'  body: cuerpoHTML,\n' +
'  foot: pieHTML,\n' +
'  onCerrar: function () { /* corre en × , clic fuera y ESC */ }\n' +
'});\n' +
'capa.close();   // cierre programático' }
      ] },
    { id: "sin-titulo", nombre: "Sin barra de título", clase: "kui-surface--ancho",
      html:
'<!-- Sin `title` no se dibuja la barra: queda solo la × sobre el contenido. -->\n' +
'<div class="kui-marco">\n' +
'  <div class="kmodal-backdrop open" style="z-index:125">\n' +
'    <div class="kmodal" role="dialog" aria-modal="true" style="--kmodal-w:420px">\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body" style="text-align:center;padding-top:32px">\n' +
'        <b>¿Descartar los cambios?</b>\n' +
'        <p style="margin:8px 0 0;color:var(--color-gris-suave);font-size:12px">La vigencia volverá a su valor anterior.</p>\n' +
'      </div>\n' +
'      <div class="kmodal__foot kmodal__foot--right">\n' +
'        <button type="button" class="kt-btn kt-btn--gris">Cancelar</button>\n' +
'        <button type="button" class="kt-btn kt-btn--rojo">Descartar</button>\n' +
'      </div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>' },
    { id: "doble", nombre: "Capa sobre capa", clase: "kui-surface--ancho",
      html:
'<!-- `z: 126` apila una capa sobre otra. -->\n' +
'<div class="kui-marco">\n' +
'  <div class="kmodal-backdrop open" style="z-index:125">\n' +
'    <div class="kmodal" role="dialog" style="--kmodal-w:420px">\n' +
'      <div class="kmodal__head"><b>Elegir RFC</b></div>\n' +
'      <div class="kmodal__body" style="color:var(--color-gris-suave);min-height:70px">Capa en z 125</div>\n' +
'    </div>\n' +
'  </div>\n' +
'  <div class="kmodal-backdrop open" style="z-index:126">\n' +
'    <div class="kmodal" role="dialog" style="--kmodal-w:340px">\n' +
'      <div class="kmodal__head"><b>Rango propio</b></div>\n' +
'      <button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>\n' +
'      <div class="kmodal__body" style="color:var(--color-gris-suave)">Capa en z 126</div>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div class="kui-marco" style="height:360px">' +
'<div class="kmodal-backdrop open" style="z-index:125">' +
'<div class="kmodal" role="dialog" aria-modal="true" style="--kmodal-w:420px">' +
'<div class="kmodal__head"><b>Elegir RFC</b></div>' +
'<button type="button" class="kmodal__close" aria-label="Cerrar"><i data-lucide="x"></i></button>' +
'<div class="kmodal__body" style="min-height:70px;color:var(--color-gris-suave)">Cuerpo de la capa</div>' +
'<div class="kmodal__foot kmodal__foot--right"><button type="button" class="kt-btn">Elegir</button></div>' +
'</div></div></div>',
    partes: [
      { sel: ".kmodal-backdrop", tipo: "zona", lado: "izq", etiqueta: "backdrop z 125",
        desc: "Propio, por encima del modal (120)" },
      { sel: ".kmodal__head", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: "title opcional",
        desc: "Sin él no se dibuja la barra" },
      { sel: ".kmodal__close", tipo: "punto", lado: "der", etiqueta: ".kmodal__close",
        desc: "Siempre presente, a diferencia del modal `desnudo`" },
      { sel: ".kmodal", tipo: "punto", lado: "der", ancla: "fin", etiqueta: "width 560px",
        desc: "Por omisión; el modal usa 850" },
      { sel: ".kmodal__foot", tipo: "punto", lado: "der", ancla: "centro", dy: 28, etiqueta: "foot--right",
        desc: "La capa alinea su pie a la derecha" }
    ]
  },

  props: [
    { nombre: "title", tipo: "opción JS", def: "—",
      desc: "<b>Opcional</b>: sin él no se dibuja la barra de título y queda solo la × sobre el contenido." },
    { nombre: "body", tipo: "opción JS", def: "—",
      desc: "Contenido. Acepta string HTML o Node." },
    { nombre: "foot", tipo: "opción JS", def: "—",
      desc: "Botonera, siempre alineada a la derecha (<code>kmodal__foot--right</code>)." },
    { nombre: "width", tipo: "opción JS", def: '"560px"',
      desc: "Se estampa como <code>--kmodal-w</code>." },
    { nombre: "z", tipo: "opción JS", def: "125",
      desc: "Sube a <b>126</b> para apilar una capa sobre otra." },
    { nombre: "clase", tipo: "opción JS", def: "—",
      desc: "Clase extra en el panel, para que la vista ajuste su maqueta interna." },
    { nombre: "onCerrar()", tipo: "evento", def: "—",
      desc: "Corre en <b>cualquier</b> cierre: ×, clic fuera o ESC. Es lo que permite «cancelar revierte» sin duplicar handler." },
    { nombre: "onKey(e)", tipo: "evento", def: "—",
      desc: "Teclas distintas de ESC, por si el contenido necesita atajos propios." },
    { nombre: "close() del retorno", tipo: "opción JS", def: "—",
      desc: "Cierre programático. También dispara <code>onCerrar</code>." },
    { nombre: "ESC en fase de captura", tipo: "evento", def: "—",
      desc: "<b>Detalle clave</b>: sin capturar, la tecla llegaría también al drawer o modal de abajo y cerraría los dos de un golpe." }
  ]
});
