/* ============================================================================
   KUIPreview — monta un componente REAL dentro de un shadow root
   ----------------------------------------------------------------------------
   Por qué shadow DOM y no un iframe: ver PLAN.md §3.1. En resumen —
   `css/base.css` del producto fija `body { overflow-y: hidden }` y pinta el
   lienzo del shell, así que su CSS no puede cargarse a nivel de documento sin
   romper esta página; y un iframe por componente haría imposible medir la
   anatomía en `file://`.

   El CSS del producto se ENLAZA desde el repositorio por ruta relativa. Nunca
   se copia: si mañana cambia `kit.css`, esta documentación cambia con él.

   ⚠ No usar `getComputedStyle` sobre nodos de un shadow root: en el panel de
   previsualización devuelve valores poco fiables (comprobado). Para medir,
   `getBoundingClientRect`, que sí es exacto.
   ============================================================================ */
"use strict";

window.KUIPreview = (function () {

  /* Única definición de la ruta al repositorio. Si las carpetas se mueven,
     se cambia AQUÍ y en el README. */
  var REPO = "../kuantik_prototipo/";

  /* ---- Animaciones que el producto pide por `fetch` ----------------------
     Algunos componentes piden sus animaciones con una ruta relativa AL
     DOCUMENTO (`KTTabla` → "assets/animaciones/resultados_no_encontrados.json"
     para el vacío). En la plataforma el documento está en la raíz del repo; aquí
     está en component-library-kuantik/, así que la ruta caería en la carpeta de
     la biblioteca y daría 404. Se reescribe SOLO ese prefijo y SOLO en `fetch`:
     el resto de las peticiones no se toca, y el markup que copia quien lee la
     ficha sigue diciendo `assets/…`, como en el producto. */
  var PREFIJO_ANIM = "assets/animaciones/";
  if (window.fetch && !window.fetch.__kui) {
    var fetchOriginal = window.fetch;
    window.fetch = function (recurso, opciones) {
      if (typeof recurso === "string" && recurso.indexOf(PREFIJO_ANIM) === 0) recurso = REPO + recurso;
      return fetchOriginal.call(this, recurso, opciones);
    };
    window.fetch.__kui = true;
  }

  /* ---- Carga de los JS del producto --------------------------------------
     Son scripts clásicos que cuelgan de `window` (KT, KTTabla, KTDp…), así que
     viven en el DOCUMENTO, no en el shadow root. Se cargan una sola vez y en
     orden, porque unos dependen de otros (util.js antes que tabla.js). */
  var cargados = {};
  var cola = Promise.resolve();

  function cargarUno(ruta) {
    if (cargados[ruta]) return cargados[ruta];
    cargados[ruta] = new Promise(function (resolver) {
      var s = document.createElement("script");
      s.src = REPO + ruta;
      s.onload = function () { resolver(true); };
      s.onerror = function () {
        console.warn("[KUI] no se pudo cargar", ruta);
        resolver(false);
      };
      document.head.appendChild(s);
    });
    return cargados[ruta];
  }

  function cargarJs(lista) {
    if (!lista || !lista.length) return Promise.resolve();
    /* Se encadena a la cola global para que dos previews montándose a la vez
       no intercalen sus dependencias. */
    cola = cola.then(function () {
      return lista.reduce(function (p, ruta) {
        return p.then(function () { return cargarUno(ruta); });
      }, Promise.resolve());
    });
    return cola;
  }

  /* ---- Hojas de estilo dentro del shadow root ---------------------------- */
  function enlazar(sr, href) {
    return new Promise(function (resolver) {
      var l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = href;
      var hecho = false;
      function fin() { if (!hecho) { hecho = true; resolver(); } }
      l.onload = fin;
      l.onerror = function () { console.warn("[KUI] no se pudo cargar", href); fin(); };
      /* Red de seguridad: si el evento no llega (caché agresiva en file://),
         no dejamos el preview colgado. */
      setTimeout(fin, 3000);
      sr.appendChild(l);
    });
  }

  /* Los íconos del producto son Lucide por `data-lucide`. `KT.icons()` escanea
     el documento y no entra al shadow root, así que se invoca con `root`
     explícito — el mismo patrón que ya usan `input-clear.js` y `kt-extra.js`. */
  function iconos(sr) {
    if (!window.lucide || !lucide.createIcons) return;
    try { lucide.createIcons({ root: sr }); }
    catch (e) { console.warn("[KUI] lucide no pudo pintar dentro del shadow root", e); }
  }

  /* ------------------------------------------------------------------------
     montar(host, opts)
       css     [ "css/components/kit.css", … ]  rutas RELATIVAS AL REPO, en el
                                                mismo orden que plataforma.html
       js      [ "js/core/util.js", … ]         idem
       html    string                           markup del componente
       init    fn(surface, ctx)                 cableado opcional (KTTabla…)
       modulo  "fiscal" | …                     acento a estampar
       clase   "kui-surface--fila" | …          encuadre del preview
       inerte  true                             miniatura: sin foco ni puntero
     → Promise<{ host, shadow, surface }>
     ------------------------------------------------------------------------ */
  function montar(host, opts) {
    opts = opts || {};
    var sr = host.shadowRoot || host.attachShadow({ mode: "open" });
    sr.innerHTML = "";

    KUIModulos.aplicar(host, opts.modulo || "home");
    if (opts.inerte) host.setAttribute("data-inerte", "");

    var hojas = (opts.css || []).map(function (r) { return REPO + r; });
    hojas.push("css/preview.css");   // va al final: solo define :host y .kui-surface

    var surface = document.createElement("div");
    surface.className = "kui-surface" + (opts.clase ? " " + opts.clase : "");

    return Promise.all(hojas.map(function (h) { return enlazar(sr, h); }))
      .then(function () { return cargarJs(opts.js); })
      .then(function () {
        surface.innerHTML = opts.html || "";
        sr.appendChild(surface);
        if (opts.inerte && "inert" in HTMLElement.prototype) surface.inert = true;
        iconos(sr);
        if (typeof opts.init === "function") {
          try { opts.init(surface, { host: host, shadow: sr }); }
          catch (e) { console.error("[KUI] init del componente falló", e); }
          iconos(sr);  /* el init pudo emitir más <i data-lucide> */
        }
        return { host: host, shadow: sr, surface: surface };
      });
  }

  /* Monta solo cuando el host entra en pantalla (miniaturas del listado). */
  function montarDiferido(host, opts) {
    if (!("IntersectionObserver" in window)) return montar(host, opts);
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        obs.disconnect();
        montar(host, opts);
      });
    }, { rootMargin: "240px" });
    obs.observe(host);
    return Promise.resolve(null);
  }

  return { montar: montar, montarDiferido: montarDiferido, iconos: iconos, REPO: REPO };
})();
