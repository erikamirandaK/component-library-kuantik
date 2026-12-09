/* ============================================================================
   TOOLTIP — `.ktip` · data-tip
   Fuentes: css/shell.css · js/core/tooltip.js
   Ficha: js/components/fichas/tooltip.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "tooltip",
  nombre: "Tooltip",
  categoria: "retroalimentacion",
  alias: ["globo", "ayuda", "hint", "data-tip", "tooltip"],
  estado: "aprobado",

  descripcion:
    "Un único globo reutilizable para toda la página, por delegación. Con `data-tip` " +
    "solo aparece si el texto está realmente recortado; con `data-tip-always`, siempre.",

  fuentes: [
    { tipo: "CSS", ruta: "css/shell.css" },
    { tipo: "JS", ruta: "js/core/tooltip.js" },
    { tipo: "Ficha", ruta: "js/components/fichas/tooltip.md" }
  ],
  assets: { css: ["css/base.css", "css/shell.css"], js: [] },
  modulo: "home",
  anchoPreview: true,

  variantes: [
    { id: "arriba", nombre: "Arriba", clase: "kui-surface--ancho",
      html:
'<!-- En el producto el globo es UN solo nodo que js/core/tooltip.js mueve.\n' +
'     Aquí se pinta fijo, con la clase `.visible` que le pone ese script. -->\n' +
'<div style="position:relative;height:90px">\n' +
'  <div class="ktip visible" style="position:absolute;left:50%;top:8px;transform:translateX(-50%)">\n' +
'    Descargar el XML del comprobante\n' +
'  </div>\n' +
'</div>' },
    { id: "abajo", nombre: "Abajo", clase: "kui-surface--ancho",
      html:
'<!-- `.ktip--below` invierte la flecha cuando no hay sitio arriba. -->\n' +
'<div style="position:relative;height:90px">\n' +
'  <div class="ktip visible ktip--below" style="position:absolute;left:50%;top:40px;transform:translateX(-50%)">\n' +
'    Regresar al directorio\n' +
'  </div>\n' +
'</div>' },
    { id: "largo", nombre: "Texto largo", clase: "kui-surface--ancho",
      html:
'<div style="position:relative;height:110px">\n' +
'  <div class="ktip visible" style="position:absolute;left:50%;top:8px;transform:translateX(-50%)">\n' +
'    Número y fecha de oficio global de contribuyentes que desvirtuaron SAT\n' +
'  </div>\n' +
'</div>' },
    { id: "markup", nombre: "Cómo se declara", clase: "kui-surface--fila",
      html:
'<!-- El consumidor NO escribe el globo: solo marca el elemento. -->\n' +
'<button type="button" class="row-action" data-tip="Ver detalle" data-tip-always\n' +
'        aria-label="Ver detalle" style="padding:6px">\n' +
'  <i data-lucide="eye"></i>\n' +
'</button>\n' +
'<span data-tip="Kuantik Data Jump Demo S.A. de C.V."\n' +
'      style="display:inline-block;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">\n' +
'  Kuantik Data Jump Demo S.A. de C.V.\n' +
'</span>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div style="position:relative;height:90px">' +
'<div class="ktip visible" style="position:absolute;left:50%;top:16px;transform:translateX(-50%)">' +
'Descargar el XML del comprobante</div></div>',
    partes: [
      { sel: ".ktip", tipo: "zona", lado: "izq", etiqueta: ".ktip",
        desc: "Globo --nav-tooltip-bg, radio --radius-6, padding 6/12" },
      { sel: ".ktip", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: "máx. 350px",
        desc: "Se ensanchó en la auditoría 2026-10-12; antes eran 260" },
      { sel: ".ktip", tipo: "punto", lado: "der", ancla: "centro", etiqueta: "texto 14px blanco",
        desc: "Interlineado 1.4 — valor medido, sin token equivalente" },
      { sel: ".ktip", tipo: "punto", lado: "der", ancla: "fin", dy: 14, etiqueta: "::after flecha",
        desc: "Borde de 8px; .ktip--below la invierte" }
    ]
  },

  props: [
    { nombre: "data-tip", tipo: "data", def: "—",
      desc: "Texto del globo. <b>Solo aparece si el contenido está recortado</b>, horizontal o por line-clamp." },
    { nombre: "data-tip-always", tipo: "data", def: "—",
      desc: "Fuerza el globo aunque no haya recorte. Es el modo de íconos y controles gráficos." },
    { nombre: "ktip", tipo: "clase", def: "—",
      desc: "El globo. Existe <b>una sola vez</b> en el documento; <code>tooltip.js</code> lo crea y lo reposiciona." },
    { nombre: "ktip.visible", tipo: "clase", def: "—",
      desc: "Lo enciende el script al entrar el puntero; es solo opacidad." },
    { nombre: "ktip--below", tipo: "clase", def: "—",
      desc: "Cuando no hay 8px libres arriba, el globo baja y la flecha se invierte." },
    { nombre: "aria-label", tipo: "aria", def: "—",
      desc: "<b>Imprescindible</b> junto a <code>data-tip-always</code> en un ícono: el globo no se instala en táctil (INVENTARIO O-17)." }
  ]
});
