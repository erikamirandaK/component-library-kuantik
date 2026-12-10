/* ============================================================================
   TÍTULO DE SECCIÓN — `.fp-titulo` · `--centrado` · `--nivel`
   Fuente: css/components/titulo.css · Ficha: js/components/fichas/titulo.md
   Nació en la ronda 2 de la auditoría de patrones (2026-12-09, `c181a52`):
   `.fp-titulo` subió de css/views/fiscal.css y los rótulos que hacían lo mismo
   con otra piel (`.vgi-nivel-tit`, `.vg-contra-tit`, `.clk-titulo`) pasaron a
   sus dos modificadores sin cambiar nada a la vista.
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "titulo-de-seccion",
  nombre: "Título de sección",
  categoria: "datos",
  alias: ["titulo", "título", "rótulo", "rotulo", "heading", "nivel", "fp-titulo", "sección"],
  estado: "aprobado",

  descripcion:
    "El rótulo que nombra el bloque que va debajo: una tabla, un par de tablas, un panel. Sin subtítulo: " +
    "la explicación va en el ⓘ. No es el título de una gráfica (`.ws-chart-tit`) ni el de una tarjeta (`.hz-tit`).",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/titulo.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/titulo.md" }
  ],
  /* card.css solo por el ⓘ `.hz-info`, que el título comparte con las tarjetas */
  assets: { css: ["css/base.css", "css/components/card.css", "css/components/titulo.css"], js: [] },
  modulo: "fiscal",
  anchoPreview: true,

  variantes: [
    { id: "base", nombre: "Título de sección", clase: "kui-surface--ancho",
      html:
'<!-- Nombra la tabla o el bloque que sigue; el elemento (h2/h3) lo decide la jerarquía de la vista. -->\n' +
'<h3 class="fp-titulo">IVA base flujo</h3>\n' +
'<div style="height:56px;border:1px dashed var(--color-borde-suave);border-radius:var(--radius-md)"></div>' },
    { id: "centrado", nombre: "Centrado sobre lo que nombra", clase: "kui-surface--ancho",
      html:
'<!-- Sobre la gráfica de un panel Emitidas / Recibidas o sobre la tabla comparativa ERP-SAT. -->\n' +
'<h3 class="fp-titulo fp-titulo--centrado">Emitidas</h3>\n' +
'<div style="height:56px;border:1px dashed var(--color-borde-suave);border-radius:var(--radius-md)"></div>' },
    { id: "nivel", nombre: "Rótulo de nivel con ⓘ", clase: "kui-surface--ancho",
      html:
'<!-- Versalitas pequeñas y centradas (frame 40119:179635): el rótulo del listado en Validación de\n' +
'     relaciones y Validaciones CFDI. La explicación va en el ⓘ con tooltip, nunca en un subtítulo. -->\n' +
'<h2 class="fp-titulo fp-titulo--nivel">Facturas <i class="hz-info" data-lucide="info" data-tip="Facturas del periodo que entran en el saldo."></i></h2>\n' +
'<div style="height:56px;border:1px dashed var(--color-borde-suave);border-radius:var(--radius-md)"></div>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<h2 class="fp-titulo fp-titulo--nivel">Facturas <i class="hz-info" data-lucide="info"></i></h2>',
    partes: [
      { sel: ".fp-titulo", tipo: "zona", lado: "izq", etiqueta: ".fp-titulo",
        desc: "--text-base en --font-bold, margen inferior --space-3; con --nivel baja a --text-xs, versalitas y centrado" },
      { sel: ".hz-info", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".hz-info",
        desc: "El ⓘ de 13px en --color-gris-suave (el mismo de las tarjetas); lleva el tooltip con la explicación" }
    ]
  },

  props: [
    { nombre: "fp-titulo", tipo: "clase", def: "—",
      desc: "Título de sección: <code>--text-base</code> en <code>--font-bold</code>, sin margen arriba y <code>--space-3</code> abajo." },
    { nombre: "fp-titulo--centrado", tipo: "clase", def: "—",
      desc: "<code>text-align: center</code>: el título que va sobre la gráfica de un panel o sobre una tabla comparativa." },
    { nombre: "fp-titulo--nivel", tipo: "clase", def: "—",
      desc: "Rótulo de nivel: <code>--text-xs</code>, mayúsculas con <code>letter-spacing: 0.03em</code>, centrado, <code>--color-texto</code>." },
    { nombre: "hz-info", tipo: "clase", def: "—",
      desc: "El ⓘ opcional dentro del título (<code>&lt;i data-lucide=\"info\"&gt;</code>): 13px, <code>--color-gris-suave</code>, alineado al medio; el tooltip (<code>data-tip</code>) lleva la explicación." }
  ]
});
