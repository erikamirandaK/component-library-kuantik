/* ============================================================================
   AVISO — `.kaviso`
   Fuente: css/components/aviso.css · Ficha: js/components/fichas/aviso.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "aviso",
  nombre: "Aviso",
  categoria: "retroalimentacion",
  alias: ["banner", "alert", "nota", "info", "banda"],
  estado: "aprobado",

  descripcion:
    "Banda informativa **persistente** dentro del contenido. En Figma se llama " +
    "«Toast», pero ese nombre ya es del transitorio: este se queda hasta que la vista cambie.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/aviso.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/aviso.md" }
  ],
  assets: { css: ["css/base.css", "css/components/kit.css", "css/components/aviso.css"], js: [] },
  modulo: "clientes",
  anchoPreview: true,

  variantes: [
    { id: "base", nombre: "Título y texto", clase: "kui-surface--ancho",
      html:
'<div class="kaviso">\n' +
'  <span class="kaviso__ico"><i data-lucide="info"></i></span>\n' +
'  <div class="kaviso__cuerpo">\n' +
'    <b class="kaviso__titulo">Saldos al corte</b>\n' +
'    <span>La información se actualiza cada 24 horas con la última carga del SAT.</span>\n' +
'  </div>\n' +
'</div>' },
    { id: "solo-texto", nombre: "Solo texto", clase: "kui-surface--ancho",
      html:
'<div class="kaviso">\n' +
'  <span class="kaviso__ico"><i data-lucide="info"></i></span>\n' +
'  <div class="kaviso__cuerpo">\n' +
'    <span>Ingrese los correos a los que se enviará el reporte.</span>\n' +
'  </div>\n' +
'</div>' },
    { id: "accion", nombre: "Con botón", clase: "kui-surface--ancho",
      html:
'<!-- El botón es el `Show Button` opcional del componente de Figma. -->\n' +
'<div class="kaviso">\n' +
'  <span class="kaviso__ico"><i data-lucide="search"></i></span>\n' +
'  <div class="kaviso__cuerpo">\n' +
'    <b class="kaviso__titulo">Buscar comprobantes</b>\n' +
'    <span>Selecciona un periodo para traer los CFDI del SAT.</span>\n' +
'  </div>\n' +
'  <div class="kaviso__accion">\n' +
'    <button type="button" class="kt-btn"><i data-lucide="search"></i> Buscar</button>\n' +
'  </div>\n' +
'</div>' }
  ],

  anatomia: {
    clase: "kui-surface--ancho",
    html:
'<div class="kaviso">' +
'<span class="kaviso__ico"><i data-lucide="info"></i></span>' +
'<div class="kaviso__cuerpo"><b class="kaviso__titulo">Saldos al corte</b>' +
'<span>La información se actualiza cada 24 horas.</span></div>' +
'<div class="kaviso__accion"><button type="button" class="kt-btn">' +
'<i data-lucide="search"></i> Buscar</button></div>' +
'</div>',
    partes: [
      { sel: ".kaviso", tipo: "zona", lado: "izq", etiqueta: ".kaviso",
        desc: "Fondo --color-superficie, radio md, padding 8, gap 8" },
      { sel: ".kaviso__ico", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: ".kaviso__ico",
        desc: "Círculo BLANCO de 24 con el ícono de 16 dentro" },
      { sel: ".kaviso__titulo", tipo: "punto", lado: "der", etiqueta: ".kaviso__titulo",
        desc: "14/700; es opcional" },
      { sel: ".kaviso__accion", tipo: "punto", lado: "der", ancla: "fin", etiqueta: ".kaviso__accion",
        desc: "Botón opcional, centrado con el bloque de texto" }
    ]
  },

  props: [
    { nombre: "kaviso", tipo: "clase", def: "—",
      desc: "Banda contenedora. Vive <b>dentro del contenido</b>, no flotando sobre la pantalla." },
    { nombre: "kaviso__ico", tipo: "clase", def: "—",
      desc: "Círculo blanco de 24px. El ícono Lucide de dentro mide 16." },
    { nombre: "kaviso__cuerpo", tipo: "clase", def: "—",
      desc: "Columna de texto; toma el ancho sobrante." },
    { nombre: "kaviso__titulo", tipo: "clase", def: "—",
      desc: "Título en 14/700. Opcional: sin él el aviso es una sola línea." },
    { nombre: "kaviso__accion", tipo: "clase", def: "—",
      desc: "Ranura del botón opcional, al extremo derecho y centrada con el texto." },
    { nombre: "kds-info", tipo: "clase", def: "—",
      desc: "<b>Piel hermana congelada</b>: el mismo componente de Figma embebido en los steppers de drawer (INVENTARIO O-7)." },
    { nombre: "fbi-info", tipo: "clase", def: "—",
      desc: "Otra piel hermana, en las tarjetas informativas de Fiscal › BI › Listas negras." }
  ]
});
