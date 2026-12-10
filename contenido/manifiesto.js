/* ============================================================================
   MANIFIESTO — categorías, orden y versión
   ----------------------------------------------------------------------------
   Lo ÚNICO que hay que tocar al agregar un componente, además de su archivo en
   `contenido/componentes/` y su <script> en index.html.

   `VERSION` y `FECHA` deben coincidir SIEMPRE con la última entrada de
   CHANGELOG.md — es el texto secundario que muestra el listado. Procedimiento
   de sincronización en README.md §«Publicar una versión».
   ============================================================================ */
"use strict";

window.KUI_MANIFIESTO = {

  VERSION: "1.4.0",
  FECHA: "2026-12-09",          /* AAAA-MM-DD, igual que en CHANGELOG.md */

  /* De lo más elemental a lo más compuesto. */
  categorias: [
    { id: "acciones",         nombre: "Acciones" },
    { id: "formulario",       nombre: "Formulario" },
    { id: "datos",            nombre: "Datos" },
    { id: "navegacion",       nombre: "Navegación" },
    { id: "retroalimentacion", nombre: "Retroalimentación" },
    { id: "superposiciones",  nombre: "Superposiciones" }
  ],

  /* Orden dentro de cada categoría. Un slug que aún no esté registrado
     simplemente no aparece: el contador del listado cuenta componentes REALES,
     nunca entradas del manifiesto. */
  orden: [
    /* Acciones */
    "boton",
    "centro-de-control",
    /* Formulario */
    "campo-de-texto",
    "select",
    "desplegable-con-buscador",
    "casilla-de-verificacion",
    "interruptor",
    "toggle-segmentado",
    "selector-de-fecha",
    "selector-de-periodo",
    "selector-de-dia-del-mes",
    "barra-de-filtros",
    "zona-de-arrastre",
    "pegar-listado",
    "selector-de-items",
    "stepper-de-panel",
    "enviar-a",
    /* Datos */
    "chip-de-estado",
    "barra-de-progreso",
    "tarjeta",
    "tabla",
    "franjas-de-resultados",
    "titulo-y-leyenda-de-grafica",
    "titulo-de-seccion",
    "matriz-arbol-por-meses",
    "lista-de-filas-card",
    "calendario-de-sustituciones",
    /* Navegación */
    "migas-de-pan",
    "pestanas-de-sub-filtro",
    "paginacion",
    /* Retroalimentación */
    "tooltip",
    "toast",
    "aviso",
    "puntos-de-carga",
    "estado-de-proceso",
    /* Superposiciones */
    "dialogo-de-confirmacion",
    "modal",
    "capa-apilada",
    "panel-lateral"
  ],

  /* "2026-10-14" → "14 oct 2026" */
  fechaLarga: function () {
    var M = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
    var p = this.FECHA.split("-");
    return Number(p[2]) + " " + M[Number(p[1]) - 1] + " " + p[0];
  }
};
