/* ============================================================================
   VISTA · DETALLE DE COMPONENTE  (brief §4.3)
   Orden: breadcrumb · nombre + badge · descripción · preview · anatomía ·
          props · navegación anterior/siguiente.
   ============================================================================ */
"use strict";

window.KUIDetalle = (function () {

  var FILAS_VISIBLES = 5;

  /* Las descripciones escriben los nombres de clase entre comillas invertidas y
     lo que no se negocia en **negrita**. Se escapa primero y se convierte
     después, así que el HTML sigue sin poder colarse desde el contenido. */
  function fmt(s) {
    return KUI.esc(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  }

  function pintar(main, slug, registrarLimpieza) {
    var c = KUI.get(slug);
    if (!c) return noEncontrado(main, slug);

    var cat = KUI.categoria(c.categoria);
    var lista = KUI.ordenados();
    var i = lista.indexOf(c);
    var prev = i > 0 ? lista[i - 1] : null;
    var sig = i < lista.length - 1 ? lista[i + 1] : null;

    var wrap = document.createElement("div");
    wrap.className = "kui-wrap kui-wrap--detalle";
    wrap.innerHTML =
      '<nav class="kui-crumbs kui-rev" aria-label="Ruta">' +
        '<a href="#/componentes">Componentes</a><span>/</span>' +
        '<a href="#/componentes?cat=' + cat.id + '">' + KUI.esc(cat.nombre) + "</a><span>/</span>" +
        '<span aria-current="page">' + KUI.esc(c.nombre) + "</span>" +
      "</nav>" +

      '<header class="kui-d-head kui-rev" style="--d:.04s">' +
        '<div class="kui-d-titulo">' +
          '<h1 class="kui-h2">' + KUI.esc(c.nombre) + "</h1>" +
          '<span class="kui-badge">' + KUI.esc(cat.nombre) + "</span>" +
        "</div>" +
        '<p class="kui-d-desc">' + fmt(c.descripcion) + "</p>" +
        '<div class="kui-fuentes">' + c.fuentes.map(function (f) {
          return '<span class="kui-fuente"><b>' + KUI.esc(f.tipo) + "</b>" + KUI.esc(f.ruta) + "</span>";
        }).join("") + "</div>" +
      "</header>" +

      '<section class="kui-sec kui-rev" style="--d:.08s">' +
        '<div class="kui-sec__head"><h2 class="kui-h3">Preview</h2></div>' +
        '<div class="kui-panel" id="kui-preview"></div>' +
      "</section>" +

      (c.anatomia ?
      '<section class="kui-sec kui-rev">' +
        '<div class="kui-sec__head"><h2 class="kui-h3">Anatomía</h2></div>' +
        '<div class="kui-panel"><div class="kui-anat" id="kui-anat">' +
          '<div class="kui-anat__stage"><div id="kui-anat-host"></div></div>' +
        "</div>" + KUIAnatomia.leyendaHTML(c.anatomia.partes) + "</div>" +
      "</section>" : "") +

      '<section class="kui-sec kui-rev">' +
        '<div class="kui-sec__head"><h2 class="kui-h3">Props</h2></div>' +
        '<div class="kui-props" id="kui-props"></div>' +
      "</section>" +

      '<nav class="kui-pn" aria-label="Otros componentes">' +
        (prev ? enlacePN(prev, "Anterior", "izq") : '<span class="kui-pn__hueco"></span>') +
        (sig ? enlacePN(sig, "Siguiente", "der") : '<span class="kui-pn__hueco"></span>') +
      "</nav>";

    main.appendChild(wrap);

    montarPreview(wrap.querySelector("#kui-preview"), c);
    montarProps(wrap.querySelector("#kui-props"), c);
    if (c.anatomia) montarAnatomia(wrap, c, registrarLimpieza);
  }

  function enlacePN(c, rotulo, lado) {
    var flecha = KUI.icono(lado === "der" ? "flechaDer" : "flechaIzq");
    return '<a class="kui-pn__a' + (lado === "der" ? " kui-pn__a--sig" : "") + '" href="#/componentes/' + c.slug + '">' +
      '<span class="kui-pn__k">' + (lado === "der" ? rotulo + flecha : flecha + rotulo) + "</span>" +
      '<span class="kui-pn__n">' + KUI.esc(c.nombre) + "</span></a>";
  }

  /* ---- Preview con selector de variantes --------------------------------- */
  function montarPreview(cont, c) {
    var variantes = c.variantes || [];
    var actual = 0;

    cont.innerHTML =
      '<div class="kui-panel__barra">' +
        '<div class="kui-seg" role="tablist" aria-label="Variantes de ' + KUI.esc(c.nombre) + '">' +
          variantes.map(function (v, k) {
            return '<button type="button" role="tab" class="kui-seg__b' + (k ? "" : " is-active") + '" ' +
              'aria-selected="' + (k ? "false" : "true") + '" data-v="' + k + '">' + KUI.esc(v.nombre) + "</button>";
          }).join("") +
        "</div>" +
      "</div>" +
      '<div class="kui-panel__lienzo' + (c.anchoPreview ? " kui-panel__lienzo--ancho" : "") + '">' +
        '<div id="kui-preview-host" style="' + (c.anchoPreview ? "width:100%" : "") + '"></div>' +
      "</div>" +
      '<div class="kui-codigo">' +
        '<button type="button" class="kui-codigo__btn" aria-expanded="false" aria-controls="kui-cod">' +
          KUI.icono("chevron") + "Ver código</button>" +
        '<div class="kui-codigo__cuerpo" id="kui-cod" hidden></div>' +
      "</div>";

    var host = cont.querySelector("#kui-preview-host");
    var cuerpoCod = cont.querySelector("#kui-cod");
    var btnCod = cont.querySelector(".kui-codigo__btn");

    btnCod.addEventListener("click", function () {
      var abierto = btnCod.getAttribute("aria-expanded") === "true";
      btnCod.setAttribute("aria-expanded", String(!abierto));
      cuerpoCod.hidden = abierto;
    });

    cont.querySelector(".kui-seg").addEventListener("click", function (e) {
      var b = e.target.closest("[data-v]");
      if (!b) return;
      actual = Number(b.dataset.v);
      cont.querySelectorAll(".kui-seg__b").forEach(function (x, k) {
        x.classList.toggle("is-active", k === actual);
        x.setAttribute("aria-selected", String(k === actual));
      });
      render();
    });

    function render() {
      var v = variantes[actual];
      host.innerHTML = "";

      KUIPreview.montar(host, {
        css: c.assets.css,
        js: c.assets.js,
        html: v.html,
        init: v.init || c.init,
        modulo: v.modulo || c.modulo,
        clase: v.clase || (c.anchoPreview ? "kui-surface--ancho" : "")
      }).then(function (r) {
        /* Los componentes que repintan solos (paginación de KTTabla) emiten
           nuevos `<i data-lucide>` que `KT.icons()` no alcanza dentro del
           shadow root: se repasan tras cada interacción. */
        if (!r) return;
        r.surface.addEventListener("click", function () {
          requestAnimationFrame(function () { KUIPreview.iconos(r.shadow); });
        });
      });

      cuerpoCod.innerHTML = bloquesCodigo(v);
      cablearCopiar(cuerpoCod);
    }

    render();
  }

  function bloquesCodigo(v) {
    var bloques = v.codigo || [{ titulo: null, txt: v.html }];
    return bloques.map(function (b, k) {
      return (b.titulo ? '<div class="kui-codigo__sep"' + (k ? "" : ' style="border-top:0"') + ">" + KUI.esc(b.titulo) + "</div>" : "") +
        '<div style="position:relative">' +
          "<pre><code>" + KUI.esc(b.txt) + "</code></pre>" +
          '<button type="button" class="kui-codigo__copiar" data-copiar="' + k + '">' +
            KUI.icono("copiar") + "<span>Copiar</span></button>" +
        "</div>";
    }).join("");
  }

  function cablearCopiar(cont) {
    cont.querySelectorAll("[data-copiar]").forEach(function (b) {
      b.addEventListener("click", function () {
        var txt = b.parentNode.querySelector("code").textContent;
        copiar(txt).then(function () {
          b.classList.add("is-ok");
          b.innerHTML = KUI.icono("ok") + "<span>Copiado</span>";
          setTimeout(function () {
            b.classList.remove("is-ok");
            b.innerHTML = KUI.icono("copiar") + "<span>Copiar</span>";
          }, 1600);
        });
      });
    });
  }

  /* `navigator.clipboard` no siempre está disponible al abrir el archivo con
     doble clic; el respaldo con textarea sí funciona en `file://`. */
  function copiar(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(txt).catch(function () { return respaldo(txt); });
    }
    return respaldo(txt);
  }
  function respaldo(txt) {
    return new Promise(function (resolver) {
      var ta = document.createElement("textarea");
      ta.value = txt;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove();
      resolver();
    });
  }

  /* ---- Anatomía ----------------------------------------------------------- */
  function montarAnatomia(wrap, c, registrarLimpieza) {
    var cont = wrap.querySelector("#kui-anat");
    var host = wrap.querySelector("#kui-anat-host");
    var a = c.anatomia;
    var clase = a.clase || (c.anchoPreview ? "kui-surface--ancho" : "");

    /* El canal central de la anatomía es `place-items: center`, así que el host
       se encoge a su contenido. Un componente de ancho completo —cuyo marco es
       un div vacío con `width: 100%`— caía entonces a CERO: las etiquetas
       seguían resolviendo, pero apuntaban a una caja sin ancho. */
    if (clase.indexOf("kui-surface--ancho") >= 0) host.style.width = "100%";

    KUIPreview.montar(host, {
      css: c.assets.css,
      js: c.assets.js,
      html: a.html,
      init: a.init || c.init,
      modulo: a.modulo || c.modulo,
      clase: clase,
      inerte: true
    }).then(function (r) {
      if (!r) return;
      var anot = KUIAnatomia.crear(cont, {
        partes: a.partes,
        shadow: r.shadow,
        stage: wrap.querySelector(".kui-anat__stage")
      });
      registrarLimpieza(anot.destruir);
    });
  }

  /* ---- Props -------------------------------------------------------------- */
  function montarProps(cont, c) {
    var props = c.props || [];
    cont.innerHTML =
      '<div class="kui-props__scroll"><table class="kui-tabla">' +
        "<thead><tr><th>Prop</th><th>Tipo</th><th>Default</th><th>Descripción</th></tr></thead>" +
        "<tbody>" + props.map(function (p, k) {
          return "<tr" + (k >= FILAS_VISIBLES ? " hidden" : "") + ">" +
            '<td><span class="kui-prop">' + KUI.esc(p.nombre) + "</span></td>" +
            '<td><span class="kui-tipo">' + KUI.esc(p.tipo) + "</span></td>" +
            '<td><span class="kui-def">' + KUI.esc(p.def || "—") + "</span></td>" +
            "<td>" + p.desc + "</td></tr>";
        }).join("") + "</tbody></table></div>" +
      (props.length > FILAS_VISIBLES
        ? '<div class="kui-mas"><button type="button" class="kui-btn kui-btn--ghost" id="kui-mas-props">' +
            "Mostrar " + (props.length - FILAS_VISIBLES) + " más</button></div>"
        : "");

    var btn = cont.querySelector("#kui-mas-props");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var ocultas = cont.querySelectorAll("tbody tr[hidden]");
      if (ocultas.length) {
        ocultas.forEach(function (tr) { tr.hidden = false; });
        btn.textContent = "Mostrar menos";
      } else {
        cont.querySelectorAll("tbody tr").forEach(function (tr, k) { tr.hidden = k >= FILAS_VISIBLES; });
        btn.textContent = "Mostrar " + (props.length - FILAS_VISIBLES) + " más";
        btn.scrollIntoView({ block: "center" });
      }
    });
  }

  function noEncontrado(main, slug) {
    var wrap = document.createElement("div");
    wrap.className = "kui-wrap kui-wrap--detalle";
    wrap.innerHTML =
      '<div class="kui-vacio">' + KUI.icono("vacio") +
      "<h2>Componente no encontrado</h2>" +
      "<p>No hay ninguna ficha con el identificador <code>" + KUI.esc(slug) + "</code>.</p>" +
      '<a class="kui-btn kui-btn--ghost" href="#/componentes">Volver al listado</a></div>';
    main.appendChild(wrap);
  }

  return { pintar: pintar };
})();
