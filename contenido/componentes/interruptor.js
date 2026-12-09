/* ============================================================================
   INTERRUPTOR — `.kswitch` / `KTSwitch`
   Fuentes: css/components/switch.css · js/components/switch.js
   Ficha: js/components/fichas/switch.md
   ============================================================================ */
"use strict";

KUI.registrar({
  slug: "interruptor",
  nombre: "Interruptor",
  categoria: "formulario",
  alias: ["switch", "toggle", "on off", "palanca", "activar"],
  estado: "aprobado",

  descripcion:
    "Conmutador on/off de 48×24, o 36×20 en la variante chica. El estado vive en `aria-checked`, no en una clase, " +
    "para que el lector de pantalla y el CSS lean exactamente lo mismo.",

  fuentes: [
    { tipo: "CSS", ruta: "css/components/switch.css" },
    { tipo: "JS", ruta: "js/components/switch.js" },
    { tipo: "Ficha", ruta: "js/components/fichas/switch.md" }
  ],
  assets: { css: ["css/base.css", "css/components/switch.css"], js: ["js/core/icons.js", "js/core/util.js", "js/components/switch.js"] },
  modulo: "proveedores",

  /* `KTSwitch.attach` delega en la raíz: sirve igual dentro de una tabla que
     se repinta al ordenar o paginar. */
  init: function (surface) { if (window.KTSwitch) KTSwitch.attach(surface); },

  variantes: [
    { id: "estados", nombre: "Estados", clase: "kui-surface--fila",
      html:
'<button type="button" class="kswitch" role="switch" aria-checked="false" aria-label="Apagado"></button>\n' +
'<button type="button" class="kswitch" role="switch" aria-checked="true" aria-label="Encendido"></button>\n' +
'<button type="button" class="kswitch" role="switch" aria-checked="false" aria-label="Deshabilitado" disabled></button>' },
    { id: "rotulo", nombre: "Con rótulo", clase: "kui-surface--izq",
      html:
'<div class="kswitch-fila">\n' +
'  <button type="button" class="kswitch" role="switch" aria-checked="true" aria-label="Reintento automático"></button>\n' +
'  <span>Reintento automático</span>\n' +
'</div>' },
    { id: "chico", nombre: "Chico (36×20)", clase: "kui-surface--fila",
      html:
'<!-- Medido en preprod en el switch de cada causal de Fiscal › IVA › No considerados.\n' +
'     Opt-in: los demás consumidores siguen en 48×24. -->\n' +
'<button type="button" class="kswitch kswitch--sm" role="switch" aria-checked="false" aria-label="Apagado"></button>\n' +
'<button type="button" class="kswitch kswitch--sm" role="switch" aria-checked="true" aria-label="Encendido"></button>',
      codigo: [
        { titulo: "HTML", txt:
'<button type="button" class="kswitch kswitch--sm" role="switch" aria-checked="true"\n' +
'        aria-label="Considerar la causal"></button>' },
        { titulo: "JS", txt:
'// Desde el componente: la opción `clase` agrega el modificador\n' +
'host.innerHTML = KTSwitch.html({\n' +
'  on: true,\n' +
'  label: "Considerar la causal",\n' +
'  clase: "kswitch--sm"\n' +
'});' }
      ] },
    { id: "api", nombre: "Generado por JS", clase: "kui-surface--fila",
      html: '<div id="kui-sw-js"></div>',
      init: function (surface) {
        var h = surface.querySelector("#kui-sw-js");
        if (h && window.KTSwitch) {
          h.innerHTML = KTSwitch.html({ on: true, label: "Notificar por correo", data: { fila: "7" } });
          KTSwitch.attach(surface, { onChange: function () {} });
        }
      },
      codigo: [
        { titulo: "JS", txt:
'KTSwitch.attach(root, {\n' +
'  onChange: function (encendido, boton) { /* … */ }\n' +
'});\n' +
'\n' +
'// markup desde el propio componente\n' +
'host.innerHTML = KTSwitch.html({\n' +
'  on: true,\n' +
'  label: "Notificar por correo",\n' +
'  data: { fila: "7" }\n' +
'});' }
      ] }
  ],

  anatomia: {
    clase: "kui-surface--fila",
    html: '<button type="button" class="kswitch" role="switch" aria-checked="true" aria-label="Encendido"></button>',
    partes: [
      { sel: ".kswitch", tipo: "zona", lado: "izq", etiqueta: ".kswitch",
        desc: "Pista 48×24, radio --radius-full, borde 1px" },
      { sel: ".kswitch", tipo: "punto", lado: "izq", ancla: "inicio", etiqueta: "borde 1px",
        desc: "Única desviación del frame: sin él, la pista es invisible sobre fila blanca" },
      { sel: ".kswitch", tipo: "punto", lado: "der", ancla: "fin", dx: -10, etiqueta: "::after perilla",
        desc: "16×16 blanca con --shadow-sm; translateX(24px) al encender" },
      { sel: ".kswitch", tipo: "punto", lado: "der", ancla: "centro", etiqueta: "--accent",
        desc: "Encendido: color del módulo activo (R-3)" }
    ]
  },

  props: [
    { nombre: "kswitch", tipo: "clase", def: "—",
      desc: "Clase base. Se aplica a un <code>&lt;button type=\"button\"&gt;</code>, no a un input." },
    { nombre: "kswitch--sm", tipo: "clase", def: "—",
      desc: "Variante chica: pista de 36×20, perilla de 16 a 1px del borde y recorrido de 16px (2026-11-17). Opt-in." },
    { nombre: "kswitch-fila", tipo: "clase", def: "—",
      desc: "Envoltorio para el interruptor con rótulo al lado, fuera de tabla." },
    { nombre: "role", tipo: "aria", def: "—",
      desc: 'Debe ser <code>"switch"</code>: es lo que convierte al botón en conmutador para el lector de pantalla.' },
    { nombre: "aria-checked", tipo: "aria", def: '"false"',
      desc: "<b>El estado vive aquí</b>, no en una clase. El CSS lo lee con un selector de atributo." },
    { nombre: "aria-label", tipo: "aria", def: "—",
      desc: "Obligatorio: el control no tiene texto propio." },
    { nombre: "disabled", tipo: "atributo", def: "false",
      desc: "Nativo. <code>opacity: .55</code> y cursor bloqueado; <code>KTSwitch</code> ignora el clic." },
    { nombre: "KTSwitch.attach(raiz, opts)", tipo: "opción JS", def: "—",
      desc: "Delega el clic en <code>raiz</code>. <code>opts.onChange(encendido, boton)</code>. Idempotente." },
    { nombre: "KTSwitch.html(opts)", tipo: "opción JS", def: "—",
      desc: "Devuelve el markup. <code>{ on, label, data, clase }</code>; <code>data</code> se emite como <code>data-*</code> y <code>clase</code> agrega un modificador, p. ej. <code>\"kswitch--sm\"</code> (2026-11-17)." },
    { nombre: "KTSwitch.set(boton, on)", tipo: "opción JS", def: "—",
      desc: "Cambia el estado desde fuera sin disparar <code>onChange</code>." }
  ]
});
