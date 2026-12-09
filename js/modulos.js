/* ============================================================================
   KUIModulos — el acento de cada módulo, LEÍDO de los tokens
   ----------------------------------------------------------------------------
   El problema: `tokens.css` resuelve el acento en `body[data-module="…"]`, y
   ese selector no alcanza al interior de un shadow root. Las custom properties
   SÍ heredan a través de la frontera, pero `--accent` solo existe si alguien
   hizo coincidir ese selector.

   La solución que NO se tomó: copiar los hex de cada módulo aquí. Eso viola
   R-13 y, peor, se desincroniza en silencio en cuanto el proyecto cambie un
   tono (como pasó con `--color-clientes` el 2026-10-12).

   La solución real: al arrancar se recorre cada módulo estampando
   `document.body.dataset.module`, se leen las variables de acento ya resueltas
   —en el DOCUMENTO, donde `getComputedStyle` sí es de fiar— y se cachean. Cada
   preview recibe las suyas estampadas en su host, desde donde heredan al
   shadow. Cero hex en esta biblioteca.
   ============================================================================ */
"use strict";

window.KUIModulos = (function () {

  /* Las siete variables que `body[data-module]` resuelve en tokens.css.
     `--accent-thead*` solo lo declara fiscal; en los demás vuelve vacío y no
     se estampa, para que caiga al fallback que ya tiene cada regla. */
  var VARS = [
    "--accent", "--accent-100",
    "--accent-tabla", "--accent-tabla-fg",
    "--accent-thead", "--accent-thead-fg",
    "--accent-tabla-a10"
  ];

  var LISTA = ["home", "directorio", "tablero", "datahub", "fiscal", "clientes", "proveedores", "empleados"];

  var cache = null;

  function leer() {
    if (cache) return cache;
    cache = {};
    var body = document.body;
    var previo = body.getAttribute("data-module");

    LISTA.forEach(function (m) {
      body.setAttribute("data-module", m);
      var cs = getComputedStyle(body);
      var o = {};
      VARS.forEach(function (v) {
        var val = cs.getPropertyValue(v).trim();
        if (val) o[v] = val;
      });
      cache[m] = o;
    });

    if (previo === null) body.removeAttribute("data-module");
    else body.setAttribute("data-module", previo);

    return cache;
  }

  /* Estampa el acento de `modulo` en `el` (el host del shadow root).
     También deja el atributo `data-module` por si alguna regla del producto lo
     consulta desde dentro del árbol. */
  function aplicar(el, modulo) {
    var mapa = leer();
    var vars = mapa[modulo] || mapa.home;
    if (!vars) return;
    Object.keys(vars).forEach(function (v) { el.style.setProperty(v, vars[v]); });
    el.setAttribute("data-module", modulo || "home");
  }

  return { leer: leer, aplicar: aplicar, lista: LISTA };
})();
