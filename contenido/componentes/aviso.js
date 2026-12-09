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
'<!-- El botón es el `Show Button` opcional del componente de Figma: la clase\n' +
'     `kaviso__accion` va en el propio botón, como lo emiten los drawers de bancos. -->\n' +
'<div class="kaviso" role="note">\n' +
'  <span class="kaviso__ico"><i data-lucide="info"></i></span>\n' +
'  <div class="kaviso__cuerpo">\n' +
'    <b class="kaviso__titulo">Consulta el detalle de la cuenta</b>\n' +
'    <span>Revisa, filtra y edita los movimientos importados en el Visor de transacciones bancarias.</span>\n' +
'  </div>\n' +
'  <button type="button" class="kt-btn kaviso__accion"><i data-lucide="eye"></i> Abrir visor de transacciones</button>\n' +
'</div>' },
    { id: "error", nombre: "Error", clase: "kui-surface--ancho",
      html:
'<!-- `.kaviso--error` (2026-11-09): fondo --color-rojo-50 e ícono en --color-rojo.\n' +
'     Se emite con role="alert". Hoy ningún archivo la emite: el fallo de Importar\n' +
'     estado de cuenta pasó a un modal el 2026-11-10; el texto es de ese flujo. -->\n' +
'<div class="kaviso kaviso--error" role="alert">\n' +
'  <span class="kaviso__ico"><i data-lucide="info"></i></span>\n' +
'  <div class="kaviso__cuerpo">\n' +
'    <b class="kaviso__titulo">No pudimos leer el archivo</b>\n' +
'    <span>El PDF está dañado o incompleto. Vuelve a intentarlo; si el error sigue, descárgalo de nuevo desde tu banco.</span>\n' +
'  </div>\n' +
'</div>' },
    { id: "ambar", nombre: "Ámbar", clase: "kui-surface--ancho",
      html:
'<!-- `.kaviso--ambar` (2026-11-10, pendiente de OK): aviso de ATENCIÓN.\n' +
'     Fondo --color-amarillo-50 e ícono en --color-naranja-400; va con role="note".\n' +
'     Es el aviso de extemporaneidad de KTEmisionRep. -->\n' +
'<div class="kaviso kaviso--ambar" role="note">\n' +
'  <span class="kaviso__ico"><i data-lucide="clock"></i></span>\n' +
'  <div class="kaviso__cuerpo">\n' +
'    <b class="kaviso__titulo">Este REP será extemporáneo</b>\n' +
'    <span>El plazo para emitirlo venció el 05-11-2026 (día 5 del mes siguiente al pago): sale con 3 días de retraso.</span>\n' +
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
'<button type="button" class="kt-btn kaviso__accion">' +
'<i data-lucide="search"></i> Buscar</button>' +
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
      desc: "Va en el propio botón opcional (<code>kt-btn kaviso__accion</code>): <code>flex: none</code> al extremo derecho, centrado con el texto. A lo más un botón primario." },
    { nombre: "kaviso--error", tipo: "clase", def: "—",
      desc: "Variante de error (2026-11-09): fondo <code>--color-rojo-50</code> e ícono en <code>--color-rojo</code>. Va con <code>role=\"alert\"</code>." },
    { nombre: "kaviso--ambar", tipo: "clase", def: "—",
      desc: "Variante de atención (2026-11-10): fondo <code>--color-amarillo-50</code> e ícono en <code>--color-naranja-400</code>. Va con <code>role=\"note\"</code>. Pendiente de OK en el prototipo." },
    { nombre: "role", tipo: "aria", def: "—",
      desc: "<code>\"note\"</code> en el aviso informativo y el ámbar, <code>\"status\"</code> si anuncia un proceso en curso, <code>\"alert\"</code> en el de error. La neutra (gris) es la preferida; <code>--error</code> y <code>--ambar</code> solo con su caso." },
    { nombre: "kds-info", tipo: "clase", def: "—",
      desc: "<b>Piel hermana congelada</b>: el mismo componente de Figma embebido en los steppers de drawer (INVENTARIO O-7)." },
    { nombre: "fbi-info", tipo: "clase", def: "—",
      desc: "Otra piel hermana, en las tarjetas informativas de Fiscal › BI › Listas negras." }
  ]
});
