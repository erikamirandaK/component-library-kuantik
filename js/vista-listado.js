/* ============================================================================
   VISTA · LISTADO DE COMPONENTES
   ============================================================================ */
"use strict";

window.KUIListado = (function () {

  var estado = { q: "", cat: "todos" };
  var elGrid = null, elTabs = null, elInput = null, temporizador = null;

  function pintar(main, params, registrarLimpieza) {
    estado.q = params.q || "";
    estado.cat = params.cat || "todos";

    var man = window.KUI_MANIFIESTO;
    var total = KUI.ordenados().length;
    var planeados = man.orden.length;

    var wrap = document.createElement("div");
    wrap.className = "kui-wrap";
    wrap.innerHTML =
      '<header class="kui-hero kui-rev">' +
        '<img class="kui-hero__marca" src="assets/Isotipo_Kuantik.svg" alt="" aria-hidden="true" />' +
        '<div class="kui-hero__in">' +
          '<span class="kui-eyebrow">Componentes</span>' +
          '<h1 class="kui-h1">Biblioteca de componentes</h1>' +
          '<p class="kui-lead">' +
            'El inventario vivo de la interfaz de Kuantik. Cada ficha enlaza el CSS y el JS ' +
            'reales del prototipo, así que lo que ves aquí es exactamente lo que corre en producto.' +
          "</p>" +
          '<div class="kui-buscar">' +
            KUI.icono("buscar", "kui-buscar__ico") +
            '<input id="kui-q" class="kui-buscar__in" type="search" autocomplete="off" ' +
              'placeholder="Prueba &quot;Card&quot;" aria-label="Buscar un componente por nombre, alias o categoría" />' +
            '<kbd class="kui-buscar__kbd">/</kbd>' +
          "</div>" +
          '<div class="kui-stats">' +
            stat(total + " <span style=\"opacity:.55\">/ " + planeados + "</span>", "Componentes documentados") +
            stat(String(man.categorias.length), "Categorías") +
            stat("v" + man.VERSION, "Última actualización · " + man.fechaLarga()) +
          "</div>" +
        "</div>" +
      "</header>" +

      '<div class="kui-tabs-wrap kui-rev" style="--d:.1s">' +
        '<div class="kui-tabs" role="tablist" aria-label="Filtrar por categoría"></div>' +
      "</div>" +

      '<div class="kui-grid" id="kui-grid"></div>' +
      '<div id="kui-vacio"></div>';

    main.appendChild(wrap);

    elGrid = wrap.querySelector("#kui-grid");
    elTabs = wrap.querySelector(".kui-tabs");
    elInput = wrap.querySelector("#kui-q");
    elInput.value = estado.q;

    /* Buscador en vivo, con la URL al día pero sin ensuciar el historial. */
    elInput.addEventListener("input", function () {
      estado.q = elInput.value;
      clearTimeout(temporizador);
      temporizador = setTimeout(function () { aplicar(true); }, 120);
    });
    elInput.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      elInput.value = "";
      estado.q = "";
      aplicar(true);
    });

    elTabs.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]");
      if (!b) return;
      estado.cat = b.dataset.cat;
      aplicar(true);
    });

    registrarLimpieza(function () {
      clearTimeout(temporizador);
      elGrid = elTabs = elInput = null;
    });

    aplicar(false);
  }

  function stat(n, k) {
    return '<div class="kui-stat"><span class="kui-stat__n">' + n + "</span>" +
      '<span class="kui-stat__k">' + KUI.esc(k) + "</span></div>";
  }

  /* ---- Pestañas de categoría, con contador REAL de lo registrado --------- */
  function pintarTabs() {
    var man = window.KUI_MANIFIESTO;
    var todos = KUI.filtrar(estado.q, null);
    var h = tab("todos", "Todos", todos.length);
    man.categorias.forEach(function (c) {
      var n = todos.filter(function (x) { return x.categoria === c.id; }).length;
      if (!n && estado.cat !== c.id) return;   /* no se pintan categorías vacías */
      h += tab(c.id, c.nombre, n);
    });
    elTabs.innerHTML = h;

    function tab(id, nombre, n) {
      var activa = estado.cat === id;
      return '<button type="button" role="tab" data-cat="' + id + '" aria-selected="' + activa + '" ' +
        'class="kui-tab' + (activa ? " is-active" : "") + '">' + KUI.esc(nombre) +
        '<span class="kui-tab__n">' + n + "</span></button>";
    }
  }

  /* ---- Grid --------------------------------------------------------------- */
  function pintarGrid() {
    var lista = KUI.filtrar(estado.q, estado.cat);
    var vacio = document.getElementById("kui-vacio");

    if (!lista.length) {
      elGrid.innerHTML = "";
      vacio.innerHTML =
        '<div class="kui-vacio">' +
          KUI.icono("vacio") +
          "<h2>Sin resultados</h2>" +
          "<p>Ningún componente coincide con " +
            (estado.q ? "<b>“" + KUI.esc(estado.q) + "”</b>" : "el filtro") +
            (estado.cat !== "todos" ? " en <b>" + KUI.esc(KUI.categoria(estado.cat).nombre) + "</b>" : "") +
          ".</p>" +
          '<button type="button" class="kui-btn kui-btn--ghost" id="kui-limpiar">Limpiar filtros</button>' +
        "</div>";
      document.getElementById("kui-limpiar").addEventListener("click", function () {
        estado.q = ""; estado.cat = "todos";
        if (elInput) elInput.value = "";
        aplicar(true);
      });
      return;
    }

    vacio.innerHTML = "";
    elGrid.innerHTML = lista.map(function (c, i) {
      return '<a class="kui-card kui-rev" style="--d:' + Math.min(0.18 + i * 0.04, 0.4) + 's" ' +
        'href="#/componentes/' + c.slug + '">' +
        '<span class="kui-card__mini"><span class="kui-card__stage" data-slug="' + c.slug + '"></span></span>' +
        '<span class="kui-card__pie">' +
          '<span class="kui-card__nombre">' + KUI.esc(c.nombre) + "</span>" +
          '<span class="kui-card__cat">' + KUI.esc(KUI.categoria(c.categoria).nombre) + "</span>" +
        "</span></a>";
    }).join("");

    /* Miniatura: el componente REAL, escalado, sin interacción y diferido. */
    elGrid.querySelectorAll(".kui-card__stage").forEach(function (stage) {
      var c = KUI.get(stage.dataset.slug);
      if (!c) return;
      var mini = c.miniatura || c.variantes[0];
      KUIPreview.montarDiferido(stage, {
        css: c.assets.css,
        js: c.assets.js,
        html: mini.html,
        init: mini.init || c.init,
        modulo: c.modulo,
        clase: mini.clase,
        inerte: true
      });
    });
  }

  /* ---- Aplicar filtros ---------------------------------------------------- */
  function aplicar(actualizarUrl) {
    pintarTabs();
    pintarGrid();
    if (!actualizarUrl) return;
    var qs = [];
    if (estado.q) qs.push("q=" + encodeURIComponent(estado.q));
    if (estado.cat && estado.cat !== "todos") qs.push("cat=" + encodeURIComponent(estado.cat));
    KUIApp.reemplazar("#/componentes" + (qs.length ? "?" + qs.join("&") : ""));
  }

  /* Llamado por el router cuando cambian los parámetros sin cambiar de vista
     (por ejemplo, el botón «atrás» sobre un enlace con ?q=). */
  function sincronizar(params) {
    var q = params.q || "", cat = params.cat || "todos";
    if (q === estado.q && cat === estado.cat) return;
    estado.q = q; estado.cat = cat;
    if (elInput) elInput.value = q;
    aplicar(false);
  }

  return { pintar: pintar, sincronizar: sincronizar };
})();
