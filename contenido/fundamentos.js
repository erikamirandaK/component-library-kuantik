/* ============================================================================
   FUNDAMENTOS — qué documentar de DESIGN.md
   ----------------------------------------------------------------------------
   Aquí se declaran NOMBRES DE TOKEN y su rol; nunca un valor. El valor lo lee
   la página en tiempo de ejecución con `getComputedStyle` sobre `:root`, así
   que los swatches muestran siempre lo que dice `tokens.css` hoy — no una
   copia que envejece. Ese fue justo el defecto que la auditoría del 2026-10-12
   encontró en `DESIGN.md` con `--color-clientes`.
   ============================================================================ */
"use strict";

window.KUI_FUNDAMENTOS = {

  colores: [
    {
      grupo: "Marca",
      nota: "El acento del sistema. <code>--color-primary</code> es un alias de <code>--color-ultramar</code>.",
      tokens: [
        { n: "--color-primary", rol: "Acento principal: botones primarios, texto de acción" },
        { n: "--color-primary-100", rol: "Variante clara; header de tabla de Home/Directorio/Tablero" },
        { n: "--color-primary-hover", rol: "Hover de botón: la referencia ACLARA al tono -100" },
        { n: "--color-menta", rol: "Verde secundario de marca; avance en wizards" },
        { n: "--color-ultramar-a12", rol: "Translúcido del primario para el elemento elegido en listas del shell" }
      ]
    },
    {
      grupo: "Neutrales y superficies",
      nota: "El lienzo es blanco con una malla de grises fríos que carga bordes y separadores.",
      tokens: [
        { n: "--color-blanco", rol: "Lienzo por defecto" },
        { n: "--color-superficie-50", rol: "Fondo sutil de secciones y filas alternas" },
        { n: "--color-superficie", rol: "Fondos de UI, chips neutros, headers de tabla" },
        { n: "--color-borde", rol: "Borde estándar de contenedores y divisores" },
        { n: "--color-borde-suave", rol: "Borde más tenue, uso puntual" },
        { n: "--color-texto", rol: "Texto principal — tinta pizarra, no negro puro" },
        { n: "--color-gris", rol: "Texto e ítems secundarios del sidebar" },
        { n: "--color-gris-suave", rol: "Texto silenciado, metadatos, placeholders" },
        { n: "--color-gris-disabled", rol: "Elementos deshabilitados" },
        { n: "--color-canvas", rol: "Lienzo del portal, detrás del panel blanco" }
      ]
    },
    {
      grupo: "Estado",
      nota: "La cromática de estado <b>nunca</b> es la del módulo: un ✓ de correcto no se tiñe al navegar.",
      tokens: [
        { n: "--color-rojo", rol: "Error / destructivo — el token de estado más usado" },
        { n: "--color-verde", rol: "Éxito / vigente — el único color de éxito de la plataforma" },
        { n: "--color-naranja-300", rol: "Atención / advertencia" },
        { n: "--color-gris-disabled", rol: "Deshabilitado" },
        { n: "--color-focus-ring", rol: "Anillo de foco de inputs" },
        { n: "--color-error", rol: "⚠ Segundo rojo, con un solo consumidor (KTCuenta) — ver INVENTARIO O-3" }
      ]
    },
    {
      grupo: "Fondos de chip (familia -50)",
      nota: "Los tonos <code>-100</code> resultan saturados en un chip pequeño: el color va en el punto y el texto queda oscuro.",
      tokens: [
        { n: "--color-verde-50", rol: "Chip «Vigente»" },
        { n: "--color-amarillo-50", rol: "Chip «Por vencer»" },
        { n: "--color-rojo-50", rol: "Chip «Vencido»" },
        { n: "--color-rojo-a08", rol: "Hover de acción destructiva" },
        { n: "--color-rojo-a10", rol: "Banda de impacto; fondo de input con error" },
        { n: "--color-rojo-a12", rol: "Fondo de ícono o tile rojo suave" }
      ]
    },
    {
      grupo: "Escala de texto · auditoría UI 2026-10-12",
      nota: "Medidos con <code>getComputedStyle</code> contra <code>preprod.kuantik.mx</code>. Se suman a la escala, no la sustituyen.",
      tokens: [
        { n: "--color-texto-fuerte", rol: "th de tabla, títulos de tarjeta" },
        { n: "--color-texto-kpi", rol: "Montos de KPI fiscales" },
        { n: "--color-texto-proc", rol: "Texto tipo «Facturas en proceso»" },
        { n: "--color-texto-sec", rol: "Valores secundarios, íconos del topbar" },
        { n: "--color-texto-label", rol: "Etiquetas de KPI, «Estatus»" },
        { n: "--color-borde-check", rol: "Borde del checkbox de fila" },
        { n: "--color-dot-off", rol: "Punto de estado sin conciliar" },
        { n: "--color-help", rol: "Fondo del botón «?» de ayuda" }
      ]
    }
  ],

  /* Los módulos no se leen de `:root`: su acento lo resuelve `body[data-module]`.
     La página los obtiene de `KUIModulos`, que los lee de los tokens. */
  modulos: [
    { id: "home", nombre: "Home · Directorio · Tablero", nota: "No tienen color propio: heredan el primario" },
    { id: "datahub", nombre: "Data Hub", nota: "Tampoco tiene color propio" },
    { id: "fiscal", nombre: "Fiscal", nota: "Único módulo con --accent-thead propio: su pleno no contrasta como fondo" },
    { id: "clientes", nombre: "Clientes", nota: "Desde 2026-10-12 es var(--color-verde), el mismo del éxito" },
    { id: "proveedores", nombre: "Proveedores", nota: "" },
    { id: "empleados", nombre: "Empleados", nota: "Rellena su header con el tono -100: el amarillo pleno en 28px es ilegible" }
  ],

  tipografia: {
    familia: "--font-sans",
    nota: "Familia única: Roboto, en títulos y cuerpo. La jerarquía se construye con tamaño y peso, nunca con otra familia.",
    escala: [
      { n: "--text-xxs", lh: "--leading-xxs", uso: "Micro-labels, tablas muy densas, badges" },
      { n: "--text-xs", lh: "--leading-xs", uso: "Captions, texto de tabla, metadatos" },
      { n: "--text-sm", lh: "--leading-sm", uso: "Texto de interfaz por defecto", destacado: true },
      { n: "--text-base", lh: "--leading-base", uso: "Cuerpo grande, títulos de drawer" },
      { n: "--text-lg", lh: "--leading-lg", uso: "Subtítulos, títulos de bloque o card" },
      { n: "--text-2xl", lh: "--leading-2xl", uso: "Títulos de sección y de página" }
    ],
    pesos: [
      { n: "--font-light", uso: "Placeholders" },
      { n: "--font-regular", uso: "Cuerpo" },
      { n: "--font-medium", uso: "Labels y énfasis" },
      { n: "--font-bold", uso: "Encabezados de tabla y títulos" }
    ]
  },

  radios: {
    nota: "Desde la auditoría del 2026-10-12 la escala tiene <b>seis</b> pasos. " +
          "<code>--radius-6</code> y <code>--radius-xl</code> existen para calzar con componentes " +
          "ya alineados a la referencia: en trabajo nuevo sigue aplicando sm / md / lg / full.",
    tokens: [
      { n: "--radius-sm", uso: "Inputs, chips, celdas" },
      { n: "--radius-6", uso: "Filas de tabla, checkbox, tooltip — rounded-md de la referencia" },
      { n: "--radius-md", uso: "Botones, cards, controles de formulario", destacado: true },
      { n: "--radius-xl", uso: "Extremos del rango del datepicker de periodo, .ktab" },
      { n: "--radius-lg", uso: "Cards grandes, paneles, modales" },
      { n: "--radius-full", uso: "Chips de estado, avatares, botones de ícono" }
    ]
  },

  sombras: {
    nota: "La jerarquía se apoya en bordes de 1px y cambio de superficie primero. " +
          "La sombra se reserva para capas que de verdad flotan o para el patrón filas-card.",
    tokens: [
      { n: "--shadow-tw-sm", uso: "shadow-sm de Tailwind, calcado de la referencia" },
      { n: "--shadow-sm", uso: "Elevación mínima" },
      { n: "--shadow-md", uso: "Cards — la más usada", destacado: true },
      { n: "--shadow-oscuro", uso: "Patrón filas-card (KPI, bancos)" },
      { n: "--shadow-kpi", uso: "Tarjetas KPI de Empleados" },
      { n: "--shadow-float", uso: "Capas flotantes: popups, tooltips, toasts" }
    ],
    direccionales: {
      nota: "Cierran los costados y el techo de una card cuyo cuerpo son varias filas de tabla, " +
            "para que la sombra no corte en la unión fila-madre / fila-desplegable.",
      tokens: ["--shadow-lado-izq", "--shadow-lado-der", "--shadow-arriba", "--shadow-abajo"]
    }
  },

  espaciado: {
    nota: "Unidad base 4px. <code>--space-2</code> es, de lejos, el más usado del sistema.",
    tokens: [
      { n: "--space-1" }, { n: "--space-2", destacado: true }, { n: "--space-3" },
      { n: "--space-4" }, { n: "--space-5" }, { n: "--space-6" },
      { n: "--space-8" }, { n: "--space-10" }
    ]
  },

  layout: {
    nota: "El shell no encoge por debajo del piso: por ahí aparece scroll horizontal en vez de romper la maqueta.",
    tokens: [
      { n: "--app-min-w", uso: "Piso del layout fluido (decisión cerrada)" },
      { n: "--sidebar-w", uso: "Sidebar desplegado" },
      { n: "--sidebar-w-collapsed", uso: "Sidebar colapsado" },
      { n: "--tab-h", uso: "Pestañas del topbar" },
      { n: "--input-h", uso: "Alto de controles de formulario" },
      { n: "--input-font", uso: "Texto escrito en un input (el placeholder va a 14px/300)" }
    ]
  },

  breakpoints: {
    nota: "DESIGN.md declara <b>1100</b> y <b>760</b> como los de referencia. Esta es la cuenta real " +
          "de <code>@media (max-width)</code> en <code>css/</code> al 2026-10-14 — y confirma que son los dominantes.",
    lista: [
      { px: 1500, n: 1, de: "" },
      { px: 1280, n: 4, de: "" },
      { px: 1200, n: 1, de: "" },
      { px: 1100, n: 10, de: "Breakpoint de referencia" },
      { px: 960, n: 1, de: "" },
      { px: 900, n: 4, de: "Rejilla del nido --campos" },
      { px: 760, n: 14, de: "Breakpoint de referencia" },
      { px: 720, n: 1, de: "" },
      { px: 600, n: 1, de: "Toast enriquecido" }
    ]
  },

  movimiento: {
    nota: "Dos curvas y nada más. 18 bloques <code>prefers-reduced-motion</code> en el CSS del proyecto.",
    tokens: [
      { n: "--ease", uso: "Curva estándar" },
      { n: "--ease-pop", uso: "Entrada con rebote" },
      { n: "--transition-colors", uso: "Hover y foco de inputs y controles" }
    ]
  }
};
