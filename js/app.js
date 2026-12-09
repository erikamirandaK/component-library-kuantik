/* ============================================================================
   KUIApp — router por hash y arranque
   ----------------------------------------------------------------------------
   Hash y no History API: `index.html` tiene que abrir con doble clic, y en
   `file://` el enrutado por ruta no existe. Con hash funcionan igual los
   enlaces directos y el botón «atrás» del navegador, en local y servido.

   Rutas:
     #/componentes                  listado  (+ ?q= y ?cat=)
     #/componentes/<slug>           detalle
     #/fundamentos                  fundamentos
   ============================================================================ */
"use strict";

window.KUIApp = (function () {

  var main = null;
  var limpieza = [];        /* observers que hay que desmontar al cambiar de vista */
  var rutaActual = null;
  var ignorarHash = false;

  /* ---- URL --------------------------------------------------------------- */
  function parse() {
    var h = location.hash.replace(/^#/, "") || "/componentes";
    var i = h.indexOf("?");
    var ruta = i < 0 ? h : h.slice(0, i);
    var params = {};
    if (i >= 0) {
      h.slice(i + 1).split("&").forEach(function (par) {
        if (!par) return;
        var kv = par.split("=");
        params[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || "").replace(/\+/g, " "));
      });
    }
    return { ruta: ruta.replace(/\/+$/, "") || "/componentes", params: params };
  }

  /* Reemplaza la URL SIN registrar una entrada de historial ni re-pintar.
     Lo usan el buscador y las pestañas: son filtros, no navegación. */
  function reemplazar(hash) {
    try {
      history.replaceState(null, "", hash);
      return;
    } catch (e) {
      /* file:// con restricciones: se cae al hash directo, marcándolo para
         que el listener no vuelva a pintar la vista. */
      ignorarHash = true;
      location.hash = hash;
      setTimeout(function () { ignorarHash = false; }, 0);
    }
  }

  function ir(hash) { location.hash = hash; }

  /* ---- Pintado ------------------------------------------------------------ */
  function limpiar() {
    limpieza.forEach(function (fn) { try { fn(); } catch (e) {} });
    limpieza = [];
  }

  function registrarLimpieza(fn) { limpieza.push(fn); }

  function pintar() {
    var r = parse();

    /* Cambio solo de filtros dentro del listado: no se re-pinta (perdería el
       foco del buscador). La vista ya tiene su propio estado. */
    if (rutaActual === r.ruta && r.ruta === "/componentes" && KUIListado.sincronizar) {
      KUIListado.sincronizar(r.params);
      return;
    }

    limpiar();
    rutaActual = r.ruta;
    main.innerHTML = "";

    var partes = r.ruta.split("/").filter(Boolean);

    if (partes[0] === "fundamentos") {
      marcarNav("fundamentos");
      KUIFundamentos.pintar(main);
    } else if (partes[0] === "componentes" && partes[1]) {
      marcarNav("componentes");
      KUIDetalle.pintar(main, decodeURIComponent(partes[1]), registrarLimpieza);
    } else {
      marcarNav("componentes");
      KUIListado.pintar(main, r.params, registrarLimpieza);
    }

    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }

  function marcarNav(cual) {
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("is-active", a.dataset.nav === cual);
      if (a.dataset.nav === cual) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  /* El pie dice tres cosas y nada más: qué es, en qué versión y de cuándo.
     Las tres salen de `contenido/manifiesto.js`, que es lo que tiene que
     coincidir con la última entrada de CHANGELOG.md. */
  function pintarFooter() {
    var pie = document.getElementById("kui-footer");
    if (!pie) return;
    var man = window.KUI_MANIFIESTO;
    var punto = '<span class="kui-footer__pt" aria-hidden="true"></span>';
    pie.innerHTML =
      "<span>Biblioteca de componentes</span>" + punto +
      "<span><b>v" + man.VERSION + "</b></span>" + punto +
      "<span>Última actualización: <b>" + man.fechaLarga() + "</b></span>";
  }

  /* ---- Arranque ----------------------------------------------------------- */
  function init() {
    main = document.getElementById("kui-main");
    pintarFooter();

    /* Los acentos por módulo se leen UNA vez, antes de montar nada. */
    KUIModulos.leer();

    window.addEventListener("hashchange", function () {
      if (ignorarHash) return;
      pintar();
    });

    /* Atajo global «/» para enfocar el buscador (brief §4.2). Se ignora si el
       foco ya está en un campo. */
    document.addEventListener("keydown", function (e) {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      var a = document.activeElement;
      if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
      var buscador = document.getElementById("kui-q");
      if (!buscador) return;
      e.preventDefault();
      buscador.focus();
      buscador.select();
    });

    pintar();
  }

  return { init: init, ir: ir, reemplazar: reemplazar, parse: parse };
})();

document.addEventListener("DOMContentLoaded", function () { KUIApp.init(); });
