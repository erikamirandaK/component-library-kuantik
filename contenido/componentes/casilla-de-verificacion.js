/* ============================================================================
   CASILLA DE VERIFICACIÓN — `.krow-check` / `.kex-check`
   Fuente: css/components/checkbox.css · Ficha: js/components/fichas/checkbox.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "casilla-de-verificacion",
  nombre: "Casilla de verificación",
  categoria: "formulario",
  alias: ["checkbox", "casilla", "check", "marcar", "seleccion"],
  estado: "aprobado",

  descripcion:
    "El `<input type=checkbox>` nativo estilizado con `appearance: none`, sin " +
    "envoltorios: el nodo enfocable sigue siendo el input. Se tiñe solo con el color del módulo.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/checkbox.css" },
    { tipo: "CSS", ruta: "css/components/card.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/checkbox.md" }
  ],
  assets: { css: ["css/base.css", "css/components/card.css", "css/components/checkbox.css"], js: [] },
  modulo: "clientes",

  variantes: [
    { id: "estados", nombre: "Estados", clase: "kui-surface--fila",
      html:
'<input type="checkbox" class="krow-check" aria-label="Sin marcar" />\n' +
'<input type="checkbox" class="krow-check" checked aria-label="Marcada" />\n' +
'<input type="checkbox" class="krow-check" disabled aria-label="Deshabilitada" />\n' +
'<input type="checkbox" class="krow-check" checked disabled aria-label="Marcada y deshabilitada" />' },
    { id: "modulo", nombre: "Color por módulo", clase: "kui-surface--fila",
      html:
'<!-- El color sale de --accent-tabla, que resuelve body[data-module] (R-3). -->\n' +
'<input type="checkbox" class="krow-check" checked aria-label="Clientes" />' },
    { id: "thead", nombre: "Sobre header teñido",
      modulo: "datahub",
      html:
'<table class="tabla-k kt-tabla" style="width:320px">\n' +
'  <thead class="thead-mod">\n' +
'    <tr><th style="width:40px"><input type="checkbox" class="krow-check" checked aria-label="Marcar todo" /></th>\n' +
'        <th>Folio</th></tr>\n' +
'  </thead>\n' +
'</table>' },
    { id: "expediente", nombre: "Variante de expediente", clase: "kui-surface--fila",
      html:
'<!-- `.kex-check` es la MISMA implementación; se unificó el 2026-08-15. -->\n' +
'<input type="checkbox" class="kex-check" checked aria-label="Documento seleccionado" />' }
  ],

  anatomia: {
    clase: "kui-surface--fila",
    html: '<input type="checkbox" class="krow-check" checked aria-label="Marcada" />',
    partes: [
      { sel: ".krow-check", tipo: "zona", lado: "izq", etiqueta: ".krow-check",
        desc: "20×20, radio --radius-6, padding 2" },
      { sel: ".krow-check", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: "borde 1px",
        desc: "--color-borde-check; al marcar pasa a transparent" },
      { sel: ".krow-check", tipo: "punto", lado: "der", ancla: "centro", etiqueta: "check 16px",
        desc: "SVG lucide en background-image, no un pseudo-elemento" },
      { sel: ".krow-check", tipo: "punto", lado: "der", ancla: "fin", etiqueta: "--kchk-color",
        desc: "Relleno al marcar: theme-color → col → accent-tabla → primary" }
    ]
  },

  props: [
    { nombre: "krow-check", tipo: "clase", def: "—",
      desc: "Clase base. Se aplica <b>al propio input</b>, sin <code>&lt;label&gt;</code> ni <code>&lt;span&gt;</code> de apoyo." },
    { nombre: "kex-check", tipo: "clase", def: "—",
      desc: "Nombre heredado de expedientes y gestor documental. Misma implementación desde el 2026-08-15." },
    { nombre: "--theme-color", tipo: "opción JS", def: "—",
      desc: "Override explícito del color activo. Primer eslabón de la cadena, por encima de <code>--col</code>." },
    { nombre: "--col", tipo: "opción JS", def: "—",
      desc: "Lo estampa <code>KTTabla</code> en su host según la prop <code>modulo</code>." },
    { nombre: "checked", tipo: "atributo", def: "false",
      desc: "Nativo. Rellena la caja con <code>--kchk-color</code> y pinta el check en SVG blanco." },
    { nombre: "disabled", tipo: "atributo", def: "false",
      desc: "Nativo. <code>opacity: .5</code>, fondo <code>--color-superficie</code> y cursor bloqueado." },
    { nombre: "aria-label", tipo: "aria", def: "—",
      desc: "Obligatorio cuando la casilla va sola en una celda, sin etiqueta visible." },
    { nombre: "indeterminate", tipo: "opción JS", def: "false",
      desc: "Propiedad del DOM que <code>KTSelectorItems</code> y <code>KTDesplegable</code> (<code>multiple</code>) ponen en «Seleccionar todos» con selección parcial. <b><code>checkbox.css</code> no le da piel</b>: con <code>appearance: none</code>, la casilla mixta se ve igual que una sin marcar." },
    { nombre: "thead-mod", tipo: "clase", def: "—",
      desc: "En un header relleno con el acento, el par se invierte: la caja toma el foreground del header y el check, su fondo." }
  ]
});
