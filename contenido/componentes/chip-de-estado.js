/* ============================================================================
   CHIP DE ESTADO — `.chip`
   Fuente: css/components/chip.css · Ficha: js/components/fichas/chip.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "chip-de-estado",
  nombre: "Chip de estado",
  categoria: "datos",
  alias: ["chip", "badge", "pastilla", "tag", "etiqueta", "estatus"],
  estado: "aprobado",

  descripcion:
    "Etiqueta informativa y no interactiva. El estado lo dice el TEXTO; el color " +
    "solo lo refuerza, y sale siempre de los tokens de estado — nunca del color del módulo.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/chip.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/chip.md" }
  ],
  assets: { css: ["css/base.css", "css/components/chip.css"], js: [] },
  modulo: "clientes",

  miniatura: {
    clase: "kui-surface--fila",
    html:
'<span class="chip chip--punto chip--verde">Vigente</span>' +
'<span class="chip chip--punto chip--amarillo">Por vencer</span>' +
'<span class="chip chip--punto chip--rojo">Vencido</span>'
  },

  variantes: [
    { id: "base", nombre: "Base", clase: "kui-surface--fila",
      html: '<span class="chip">Borrador</span>' },
    { id: "punto", nombre: "Con punto", clase: "kui-surface--fila",
      html:
'<span class="chip chip--punto chip--verde">Vigente</span>\n' +
'<span class="chip chip--punto chip--amarillo">Por vencer</span>\n' +
'<span class="chip chip--punto chip--rojo">Vencido</span>\n' +
'<span class="chip chip--punto chip--azul">En proceso</span>' },
    { id: "contraste", nombre: "Alto contraste", clase: "kui-surface--fila",
      html:
'<!-- Texto teñido sobre el fondo claro de su familia, relleno 4 × 12 y sin punto.\n' +
'     Estado de Clientes › Portal › REPSE (2026-11-12). -->\n' +
'<span class="chip chip--rojo-fuerte">Con faltantes</span>\n' +
'<span class="chip chip--naranja">Cumplimiento parcial</span>' },
    { id: "gris", nombre: "Gris informativo", clase: "kui-surface--fila",
      html:
'<!-- Sin punto, texto --color-texto-sec; elipsis si no cabe en la columna.\n' +
'     Columna Tipo del gestor documental y Motivo de Fiscal › IVA › No considerados. -->\n' +
'<span class="chip chip--gris">PDF</span>\n' +
'<span class="chip chip--gris">IMAGEN</span>' },
    { id: "bloque", nombre: "Al ancho de la celda", clase: "kui-surface--izq",
      html:
'<!-- `.chip--bloque`: el chip ocupa el ancho de su celda y el contenido va a la izquierda,\n' +
'     así que en una columna todos miden lo mismo. El rótulo va en <span> para recortarse\n' +
'     sin perder el punto; el completo viaja en data-tip. Columna Validación de\n' +
'     Fiscal › Validaciones Anexo 20 (190px, `izq`). -->\n' +
'<div style="width:190px;display:flex;flex-direction:column;gap:8px">\n' +
'  <span class="chip chip--punto chip--bloque" style="--chip-punto: var(--color-lima)" data-tip="PUE 99"><span>PUE 99</span></span>\n' +
'  <span class="chip chip--punto chip--bloque" style="--chip-punto: var(--color-naranja-200)" data-tip="N/C sin Doc. Relacionado"><span>N/C sin Doc. Relacionado</span></span>\n' +
'  <span class="chip chip--punto chip--bloque" style="--chip-punto: var(--color-rojo)" data-tip="Factura intermediario pagos &gt; $2,000"><span>Factura intermediario pagos &gt; $2,000</span></span>\n' +
'</div>' },
    { id: "er", nombre: "Badge E/R", clase: "kui-surface--fila",
      html:
'<!-- Cuadrado de una letra: NO es un .chip, es clase hermana. -->\n' +
'<span class="chip-er">E</span>\n' +
'<span class="chip-er chip-er--r">R</span>' },
    { id: "vigencia", nombre: "Vigencia (heredada)", clase: "kui-surface--fila",
      html:
'<!-- Familia `.kdoc-est` del gestor documental: congelada hasta que se\n' +
'     toque su vista, momento en que migra a la base `.chip`. -->\n' +
'<span class="kdoc-est kdoc-est--vigente">Vigente</span>\n' +
'<span class="kdoc-est kdoc-est--porvencer">Por vencer</span>\n' +
'<span class="kdoc-est kdoc-est--vencido">Vencido</span>\n' +
'<span class="kdoc-est kdoc-est--gris">Sin cargar</span>' },
    { id: "conexion", nombre: "Conexión (heredada)", clase: "kui-surface--fila",
      html:
'<span class="km-estado on"><span class="dot"></span>Conectado</span>\n' +
'<span class="km-estado off"><span class="dot"></span>No conectado</span>' }
  ],

  anatomia: {
    clase: "kui-surface--fila",
    html: '<span class="chip chip--punto chip--verde">Vigente</span>',
    partes: [
      { sel: ".chip", tipo: "zona", lado: "izq", etiqueta: ".chip",
        desc: "padding 2/8, radio --radius-full, texto --text-xs" },
      { sel: ".chip", tipo: "punto", lado: "izq", ancla: "inicio", dx: 10, etiqueta: "::before punto",
        desc: "8×8; su color es --chip-punto, que fija el modificador" },
      { sel: ".chip", tipo: "punto", lado: "der", ancla: "centro", etiqueta: "texto del estado",
        desc: "Dice el estado por sí solo: el color solo refuerza" },
      { sel: ".chip", tipo: "punto", lado: "der", ancla: "fin", etiqueta: "fondo familia -50",
        desc: "Los tonos -100 resultan saturados a este tamaño" }
    ]
  },

  props: [
    { nombre: "chip", tipo: "clase", def: "—",
      desc: "Base para chips nuevos. Fondo <code>--color-superficie</code> y texto <code>--color-texto</code>." },
    { nombre: "chip--punto", tipo: "clase", def: "—",
      desc: "Añade el punto de 8px mediante <code>::before</code>. Toma su color de <code>--chip-punto</code>." },
    { nombre: "chip--verde", tipo: "clase", def: "—",
      desc: "Vigente / éxito. Fondo <code>--color-verde-50</code>, punto <code>--color-verde</code>." },
    { nombre: "chip--amarillo", tipo: "clase", def: "—",
      desc: "Atención. Fondo <code>--color-amarillo-50</code>, punto <code>--color-amarillo-400</code>." },
    { nombre: "chip--rojo", tipo: "clase", def: "—",
      desc: "Error o vencido. Fondo <code>--color-rojo-50</code>, punto <code>--color-rojo</code>." },
    { nombre: "chip--azul", tipo: "clase", def: "—",
      desc: "Estado intermedio «En proceso». Nació con la bandeja de Solicitudes." },
    { nombre: "chip--bloque", tipo: "clase", def: "—",
      desc: "El chip ocupa el <b>ancho de su celda</b> y su contenido va a la izquierda: en una columna todos miden lo mismo. El rótulo va en <code>&lt;span&gt;</code> y se recorta con elipsis; el texto completo, en <code>data-tip</code>. La columna se declara <code>izq</code>." },
    { nombre: "chip--gris", tipo: "clase", def: "—",
      desc: "Gris informativo <b>sin punto</b>: texto <code>--color-texto-sec</code> sobre el <code>--color-superficie</code> de la base, con elipsis si no cabe (<code>inline-block</code>)." },
    { nombre: "chip--rojo-fuerte", tipo: "clase", def: "—",
      desc: "Alto contraste: texto <code>--color-rojo-600</code> sobre <code>--color-rojo-75</code>, relleno 4 × 12. «Con faltantes» de REPSE." },
    { nombre: "chip--naranja", tipo: "clase", def: "—",
      desc: "Alto contraste: texto <code>--color-naranja-700</code> sobre <code>--color-naranja-50</code>, relleno 4 × 12. «Cumplimiento parcial» de REPSE y «Requiere atención» de la tarjeta con ícono." },
    { nombre: "--chip-punto", tipo: "opción JS", def: "currentColor",
      desc: "Color del punto. Lo fija cada modificador; se puede forzar desde el contenedor." },
    { nombre: "chip-er", tipo: "clase", def: "—",
      desc: "Badge cuadrado de 20px con la inicial del tipo de comprobante. Verde = Emitida." },
    { nombre: "chip-er--r", tipo: "clase", def: "—",
      desc: "Recibida: cambia el relleno a <code>--color-cielo</code>." },
    { nombre: "kdoc-est--*", tipo: "clase", def: "—",
      desc: "Familia heredada de vigencia: <code>--vigente</code> · <code>--porvencer</code> · <code>--vencido</code> · <code>--gris</code>. Congelada (ver INVENTARIO O-5)." },
    { nombre: "km-estado", tipo: "clase", def: "—",
      desc: "Familia heredada de conexión de cuentas, con <code>.on</code> / <code>.off</code>. También congelada." }
  ]
});
