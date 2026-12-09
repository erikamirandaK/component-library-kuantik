/* ============================================================================
   BOTÓN — `.kt-btn`
   Fuente: ../kuantik_prototipo/css/components/kit.css
   Ficha del proyecto: js/components/fichas/kit-filtros.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "boton",
  nombre: "Botón",
  categoria: "acciones",
  alias: ["boton", "button", "CTA", "accion"],
  estado: "aprobado",

  descripcion:
    "Acción del sistema. Una sola caja de 30px con ocho variantes de color que " +
    "expresan jerarquía, no decoración: el azul confirma, el menta avanza, el " +
    "gris descarta y el rojo destruye.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/kit.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/kit-filtros.md" }
  ],

  /* Hojas del repositorio que necesita el preview, en el mismo orden que
     plataforma.html las carga. */
  assets: { css: ["css/base.css", "css/components/kit.css"], js: [] },

  modulo: "proveedores",   /* para que `--acento` y `--mod` muestren un módulo real */



  variantes: [
    {
      id: "primario", nombre: "Primario",
      html:
'<button type="button" class="kt-btn">\n' +
'  <i data-lucide="search"></i> Buscar\n' +
'</button>'
    },
    {
      id: "acento", nombre: "Acento del módulo",
      html:
'<button type="button" class="kt-btn kt-btn--acento">\n' +
'  <i data-lucide="circle-plus"></i> Solicitar CDP\n' +
'</button>'
    },
    {
      id: "ghost", nombre: "Fantasma",
      html:
'<button type="button" class="kt-btn kt-btn--ghost">\n' +
'  <i data-lucide="download"></i> Descargar\n' +
'</button>'
    },
    {
      id: "gris", nombre: "Descarte",
      html:
'<button type="button" class="kt-btn kt-btn--gris">\n' +
'  <i data-lucide="x"></i> Cancelar\n' +
'</button>'
    },
    {
      id: "menta", nombre: "Avance",
      html:
'<button type="button" class="kt-btn kt-btn--menta">\n' +
'  <i data-lucide="arrow-right"></i> Siguiente\n' +
'</button>'
    },
    {
      id: "mint", nombre: "Verificar",
      html:
'<button type="button" class="kt-btn kt-btn--mint">\n' +
'  <i data-lucide="check"></i> Verificar\n' +
'</button>'
    },
    {
      id: "rojo", nombre: "Destructivo",
      html:
'<button type="button" class="kt-btn kt-btn--rojo">\n' +
'  <i data-lucide="circle-x"></i> Eliminar\n' +
'</button>'
    },
    {
      id: "tonal", nombre: "Tonal",
      html:
'<button type="button" class="kt-btn kt-btn--tonal">\n' +
'  <i data-lucide="eye"></i> Visualizar\n' +
'</button>'
    },
    {
      id: "estados", nombre: "Estados",
      clase: "kui-surface--fila",
      html:
'<button type="button" class="kt-btn" disabled>\n' +
'  <i data-lucide="search"></i> Deshabilitado\n' +
'</button>\n' +
'<button type="button" class="kt-btn" aria-busy="true">\n' +
'  <i data-lucide="search"></i> Buscando\n' +
'</button>'
    }
  ],

  /* ---- Anatomía ----------------------------------------------------------
     Cada parte se ancla a un selector REAL del componente renderizado.
     `ancla`/`dx` desplazan el punto dentro de la caja medida; no hay ninguna
     coordenada fija. */
  anatomia: {
    html: '<button type="button" class="kt-btn"><i data-lucide="search"></i> Buscar</button>',
    partes: [
      { sel: ".kt-btn", tipo: "zona", lado: "izq", etiqueta: ".kt-btn",
        desc: "Contenedor: alto 30px, padding 4/16, gap 8" },
      { sel: ".kt-btn .lucide", tipo: "punto", lado: "izq", etiqueta: "i[data-lucide]",
        desc: "Ícono Lucide de 16×16" },
      { sel: ".kt-btn", tipo: "punto", lado: "der", ancla: "centro", dx: 14, etiqueta: "etiqueta",
        desc: "Nodo de texto suelto, sin envoltorio" },
      { sel: ".kt-btn", tipo: "punto", lado: "der", ancla: "fin", etiqueta: "borde + radio",
        desc: "Borde del mismo color que el fondo, radio --radius-md" }
    ]
  },

  props: [
    { nombre: "kt-btn", tipo: "clase", def: "—",
      desc: "Clase base. Obligatoria en todas las variantes." },
    { nombre: "kt-btn--acento", tipo: "clase", def: "—",
      desc: "Primario <b>del módulo activo</b>: consume <code>--accent</code>, resuelto por <code>body[data-module]</code> (R-3)." },
    { nombre: "kt-btn--ghost", tipo: "clase", def: "—",
      desc: "Secundario: fondo blanco, borde <code>--color-borde</code>, texto oscuro." },
    { nombre: "kt-btn--gris", tipo: "clase", def: "—",
      desc: "Descarte (Cancelar). Gris de <code>--color-gris-disabled</code>, para no competir con el primario." },
    { nombre: "kt-btn--menta", tipo: "clase", def: "—",
      desc: "Avance de wizard (Siguiente). El menta significa avance, nunca descarte." },
    { nombre: "kt-btn--mint", tipo: "clase", def: "—",
      desc: "Verificar. Verde <code>--color-verde</code>; aclara a <code>--color-verde-100</code> en hover." },
    { nombre: "kt-btn--rojo", tipo: "clase", def: "—",
      desc: "Destructivo (Eliminar)." },
    { nombre: "kt-btn--tonal", tipo: "clase", def: "—",
      desc: "Tonal azul claro (Visualizar). <b>No cambia en hover</b> — ver observación O-15." },
    { nombre: "kt-btn--mod", tipo: "clase", def: "—",
      desc: "Teñido por el módulo del Expediente RFC: consume <code>--exp</code> del host, que no es un token (O-13)." },
    { nombre: "disabled", tipo: "atributo", def: "false",
      desc: "Atributo nativo. Bloquea el clic; la piel baja a <code>opacity: .5</code> y <code>cursor: not-allowed</code>." },
    { nombre: "aria-busy", tipo: "aria", def: '"false"',
      desc: 'Con <code>"true"</code> oculta el contenido y centra «…» encima, conservando el ancho del botón.' },
    { nombre: "aria-label", tipo: "aria", def: "—",
      desc: "Necesario solo si el botón va sin etiqueta visible — que el canon del proyecto no permite." }
  ]
});
