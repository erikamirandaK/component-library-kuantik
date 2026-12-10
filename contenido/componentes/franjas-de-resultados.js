/* ============================================================================
   FRANJAS DE RESULTADOS — `.fp-strips` · `.fp-strip` · `.fp-res-strip`
   Fuente: css/components/franjas.css · Ficha: js/components/fichas/franjas.md
   Nació en la auditoría de patrones del 2026-12-09: las reglas subieron de
   css/views/fiscal.css sin cambios (31 archivos de cinco módulos las escriben).
   Ronda 2 (2026-12-09, `dc469d7`): los 11 consumidores de `.kex-strip` (los tres
   expedientes, el gestor, el grafo, el buscador, el buzón, pick-rfc y los tres
   perfiles) pasaron a esta pieza; `.kex-strip` ya no existe.
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "franjas-de-resultados",
  nombre: "Franjas de resultados",
  categoria: "datos",
  alias: ["strip", "franja", "seleccionados", "resultados encontrados", "conteo", "fp-strip"],
  estado: "aprobado",

  descripcion:
    "«Seleccionados: n» y «Resultados encontrados: n» entre los filtros y la tabla que cuenta. " +
    "Es una pieza con significado fijo: el conteo junto a una tabla, **nunca un indicador**.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/franjas.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/franjas.md" }
  ],
  assets: { css: ["css/base.css", "css/components/franjas.css"], js: [] },
  modulo: "fiscal",
  anchoPreview: true,

  variantes: [
    { id: "dos", nombre: "Seleccionados y resultados", clase: "kui-surface--ancho",
      html:
'<!-- Entre los filtros (o las pestañas) y la tabla. Las cifras salen del dataset filtrado. -->\n' +
'<div class="fp-strips">\n' +
'  <span class="fp-strip">Seleccionados:&nbsp; <b>3</b></span>\n' +
'  <span class="fp-strip">Resultados encontrados:&nbsp; <b>128</b></span>\n' +
'</div>' },
    { id: "una", nombre: "Solo resultados, a la derecha", clase: "kui-surface--ancho",
      html:
'<!-- Sin selección (tabla resumen de IVA Emitidas / Recibidas, Validación de relaciones). -->\n' +
'<div class="fp-res-strip">\n' +
'  <span class="fp-strip">Resultados encontrados:&nbsp; <b>128</b></span>\n' +
'</div>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div class="fp-strips">' +
'<span class="fp-strip">Seleccionados:&nbsp; <b>3</b></span>' +
'<span class="fp-strip">Resultados encontrados:&nbsp; <b>128</b></span>' +
'</div>',
    partes: [
      { sel: ".fp-strips", tipo: "zona", lado: "izq", etiqueta: ".fp-strips",
        desc: "Flex con las franjas en los extremos; gap y margen vertical --space-3" },
      { sel: ".fp-strip", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".fp-strip",
        desc: "Hasta 460px, 28px de alto, fondo --color-superficie, radio --radius-xl (12px)" },
      { sel: ".fp-strip b", tipo: "punto", lado: "izq", ancla: "fin", etiqueta: "b",
        desc: "El conteo en --font-bold; se deriva del dataset filtrado" },
      { sel: ".fp-strip:last-child", tipo: "punto", lado: "der", etiqueta: "texto",
        desc: "--text-sm en --color-texto-fuerte, centrado; padding 4px / --space-2" }
    ]
  },

  props: [
    { nombre: "fp-strips", tipo: "clase", def: "—",
      desc: "Contenedor de dos franjas: <code>justify-content: space-between</code>, <code>gap</code> y margen vertical <code>--space-3</code>." },
    { nombre: "fp-strip", tipo: "clase", def: "—",
      desc: "La franja: <code>flex: 0 1 460px</code>, 28px de alto mínimo, fondo <code>--color-superficie</code>, radio <code>--radius-xl</code>, texto <code>--text-sm</code> en <code>--color-texto-fuerte</code>; el conteo va en <code>&lt;b&gt;</code>." },
    { nombre: "fp-res-strip", tipo: "clase", def: "—",
      desc: "Una sola franja alineada a la derecha (<code>flex-end</code>), con el mismo margen vertical." }
  ]
});
