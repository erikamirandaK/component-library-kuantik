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
    { id: "lineas", nombre: "Varias partes", clase: "kui-surface--ancho",
      html:
'<!-- `data-tip-lineas` (2026-11-30): un renglón por parte, «Rótulo: texto».\n' +
'     tooltip.js arma cada parte con nodos y textContent; aquí se pinta fijo. -->\n' +
'<div style="position:relative;height:230px">\n' +
'  <div class="ktip ktip--lineas visible" style="position:absolute;left:50%;top:8px;transform:translateX(-50%)">\n' +
'    <span class="ktip__parte"><b class="ktip__rot">Objetivo</b>Confirmar que el XML se puede leer y cumple el esquema del SAT.</span>\n' +
'    <span class="ktip__parte"><b class="ktip__rot">Descripción</b>Revisa que el XML esté bien formado, cumpla el XSD del CFDI 4.0, tenga un UUID válido y permita reconstruir la cadena original.</span>\n' +
'    <span class="ktip__parte"><b class="ktip__rot">Campos que valida</b>XML, versión del esquema, complementos, UUID</span>\n' +
'  </div>\n' +
'</div>',
      codigo: [
        { titulo: "HTML", txt:
'<!-- El consumidor solo marca el ⓘ; el salto de línea separa las partes.\n' +
'     En HTML literal se escribe como &#10; dentro del atributo. -->\n' +
'<i class="hz-info" data-lucide="info" data-tip-always data-tip-lineas\n' +
'   data-tip="Objetivo: Confirmar que el XML se puede leer y cumple el esquema del SAT.&#10;Descripción: Revisa que el XML esté bien formado…&#10;Campos que valida: XML, versión del esquema, complementos, UUID"></i>' },
        { titulo: "JS", txt:
'// Así lo arma Validaciones CFDI: una parte por renglón, «Rótulo: texto»\n' +
'var tip = [\n' +
'  ["Objetivo", sub.obj],\n' +
'  ["Descripción", sub.desc],\n' +
'  ["Campos que valida", sub.campos]\n' +
'].map(function (p) { return p[0] + ": " + p[1]; }).join("\\n");\n' +
'\n' +
'html += \'<i class="hz-info" data-lucide="info" data-tip="\' + KT.util.esc(tip) +\n' +
'        \'" data-tip-always data-tip-lineas></i>\';' }
      ] },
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
    { nombre: "data-tip-lineas", tipo: "data", def: "—",
      desc: "Varias partes (2026-11-30): <code>data-tip</code> trae una por renglón, «Rótulo: texto», y el globo pinta cada una como bloque con el rótulo en negrita. Sigue siendo texto plano con tope de 350px: sirve para dos o tres partes cortas, no para un popover." },
    { nombre: "ktip--lineas · ktip__parte · ktip__rot", tipo: "clase", def: "—",
      desc: "Las pone el script con <code>data-tip-lineas</code>: columna con <code>gap --space-2</code>, padding <code>--space-2 / --space-3</code> y texto a la izquierda; cada parte es un bloque y su rótulo va en <code>--font-bold</code>." },
    { nombre: "teclado", tipo: "evento", def: "—",
      desc: "Abre también con el foco (<code>focusin</code> sobre un elemento con <code>:focus-visible</code>, para que el clic de ratón no lo deje pegado) y cierra con <code>Escape</code>, <code>focusout</code>, <code>mouseout</code> y cualquier clic." },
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
