/* ============================================================================
   VISTA · FUNDAMENTOS  (brief §4.4)
   ----------------------------------------------------------------------------
   Todos los valores se LEEN de `tokens.css` en tiempo de ejecución. Esta vista
   no conoce un solo hex: si el proyecto cambia un token, aquí cambia solo.
   ============================================================================ */
"use strict";

window.KUIFundamentos = (function () {

  function val(token) {
    return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  }

  function fmt(s) {
    return String(s || "");   /* los textos de contenido/fundamentos.js ya traen HTML */
  }

  function pintar(main) {
    var F = window.KUI_FUNDAMENTOS;

    var wrap = document.createElement("div");
    wrap.className = "kui-wrap";
    wrap.innerHTML =
      '<header class="kui-hero kui-hero--corto kui-rev">' +
        '<img class="kui-hero__marca" src="assets/Isotipo_Kuantik.svg" alt="" aria-hidden="true" />' +
        '<div class="kui-hero__in">' +
        '<span class="kui-eyebrow">Fundamentos</span>' +
        '<h1 class="kui-h1">Tokens del sistema</h1>' +
        '<p class="kui-lead">' +
          'Color, tipografía, forma, profundidad y ritmo. Cada valor de esta página se lee ' +
          'de <code>css/tokens.css</code> al cargar, no es una copia.' +
        "</p>" +
        '<div class="kui-idx">' +
          ["Color", "Módulos", "Tipografía", "Forma", "Profundidad", "Espaciado", "Layout", "Breakpoints", "Movimiento"]
            .map(function (s) {
              return '<a class="kui-btn kui-btn--ghost" href="#/fundamentos" data-ir="f-' +
                KUI.normalizar(s) + '">' + s + "</a>";
            }).join("") +
        "</div>" +
        "</div>" +
      "</header>" +

      seccion("f-color", "Color",
        "Ningún hex vive fuera de <code>css/tokens.css</code> (regla R-13). Pulsa un swatch para copiar su valor.",
        F.colores.map(grupoColor).join("")) +
      seccion("f-modulos", "Módulos",
        "Un componente <b>nunca</b> codifica el color de un módulo: consume <code>--accent</code>, " +
        "<code>--accent-100</code> y <code>--accent-tabla</code>, que resuelve <code>body[data-module]</code> (R-3).",
        modulos(F.modulos)) +
      seccion("f-tipografia", "Tipografía", F.tipografia.nota, tipografia(F.tipografia)) +
      seccion("f-forma", "Forma · bordes y radios", F.radios.nota, radios(F.radios.tokens)) +
      seccion("f-profundidad", "Profundidad · sombras", F.sombras.nota,
        sombras(F.sombras.tokens) + direccionales(F.sombras.direccionales)) +
      seccion("f-espaciado", "Espaciado", F.espaciado.nota, espaciado(F.espaciado.tokens)) +
      seccion("f-layout", "Layout", F.layout.nota, medidas(F.layout.tokens)) +
      seccion("f-breakpoints", "Breakpoints", F.breakpoints.nota, breakpoints(F.breakpoints.lista)) +
      seccion("f-movimiento", "Movimiento", F.movimiento.nota, medidas(F.movimiento.tokens));

    main.appendChild(wrap);
    cablearCopia(wrap);

    wrap.querySelectorAll("[data-ir]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var t = document.getElementById(a.dataset.ir);
        if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function seccion(id, titulo, nota, cuerpo) {
    return '<section class="kui-f-sec kui-rev" id="' + id + '">' +
      '<div class="kui-f-sec__head"><h2 class="kui-h3">' + titulo + "</h2>" +
      (nota ? "<p>" + fmt(nota) + "</p>" : "") + "</div>" +
      '<div class="kui-f-panel">' + cuerpo + "</div></section>";
  }

  /* Rótulo de grupo dentro de una sección (Marca, Neutrales, Estado…) */
  function grupoHead(titulo, nota) {
    return '<div class="kui-f-grupo"><h3>' + KUI.esc(titulo) + "</h3>" +
      (nota ? "<p>" + fmt(nota) + "</p>" : "") + "</div>";
  }

  /* ---- Color -------------------------------------------------------------- */
  function grupoColor(g) {
    return grupoHead(g.grupo, g.nota) +
      '<div class="kui-sw-grid">' + g.tokens.map(swatch).join("") + "</div>";
  }

  function swatch(t) {
    var v = val(t.n);
    return '<button type="button" class="kui-sw" data-copiar="' + KUI.esc(v) + '" ' +
      'aria-label="Copiar ' + KUI.esc(v) + '" title="' + KUI.esc(t.rol || "") + '">' +
      '<span class="kui-sw__muestra" style="background:' + v + '"></span>' +
      '<span class="kui-sw__txt">' +
        '<span class="kui-sw__n">' + KUI.esc(t.n) + "</span>" +
        '<span class="kui-sw__v">' + KUI.esc(v) + KUI.icono("copiar") + "</span>" +
        (t.rol ? '<span class="kui-sw__rol">' + KUI.esc(t.rol) + "</span>" : "") +
      "</span></button>";
  }

  /* ---- Módulos ------------------------------------------------------------ */
  function modulos(lista) {
    var mapa = KUIModulos.leer();
    return '<div class="kui-sw-grid">' + lista.map(function (m) {
      var v = mapa[m.id] || {};
      var acc = v["--accent"] || "", acc100 = v["--accent-100"] || "", tabla = v["--accent-tabla"] || "";
      return '<div class="kui-sw">' +
        '<span class="kui-sw__muestra" style="background:' + acc + '"></span>' +
        '<span class="kui-sw__txt">' +
          '<span class="kui-sw__n">' + KUI.esc(m.nombre) + "</span>" +
          '<span class="kui-sw__v">--accent ' + KUI.esc(acc) + "</span>" +
          '<span class="kui-sw__v" style="display:flex;gap:4px;align-items:center">' +
            '<i style="width:10px;height:10px;border-radius:2px;display:inline-block;background:' + acc100 + '"></i>-100 ' +
            '<i style="width:10px;height:10px;border-radius:2px;display:inline-block;background:' + tabla + '"></i>tabla' +
          "</span>" +
          (m.nota ? '<span class="kui-sw__v" style="text-transform:none;color:var(--color-gris-suave)">' + KUI.esc(m.nota) + "</span>" : "") +
        "</span></div>";
    }).join("") + "</div>";
  }

  /* ---- Tipografía --------------------------------------------------------- */
  function tipografia(T) {
    var fam = val(T.familia);
    return '<div class="kui-aviso-doc" style="margin-bottom:var(--space-6)">' + KUI.icono("info") +
      "<div><b>" + KUI.esc(T.familia) + "</b> — <code>" + KUI.esc(fam) + "</code></div></div>" +
      '<div>' + T.escala.map(function (e) {
        var size = val(e.n), lh = val(e.lh);
        return '<div class="kui-tipo-fila">' +
          '<span class="kui-tipo-fila__m" style="font-size:' + size + ';line-height:' + lh + '">' +
            KUI.esc(e.uso) + "</span>" +
          '<span class="kui-tipo-fila__d">' +
            "<span><b>" + KUI.esc(e.n) + "</b> " + size + "</span>" +
            "<span><b>" + KUI.esc(e.lh) + "</b> " + lh + "</span>" +
          "</span></div>";
      }).join("") + "</div>" +
      '<div style="margin-top:var(--space-6)">' + T.pesos.map(function (p) {
        var w = val(p.n);
        return '<div class="kui-tipo-fila">' +
          '<span class="kui-tipo-fila__m" style="font-weight:' + w + ';font-size:var(--text-base)">' +
            KUI.esc(p.uso) + "</span>" +
          '<span class="kui-tipo-fila__d"><span><b>' + KUI.esc(p.n) + "</b> " + w + "</span></span>" +
        "</div>";
      }).join("") + "</div>";
  }

  /* ---- Radios ------------------------------------------------------------- */
  function radios(tokens) {
    return '<div class="kui-muestras">' + tokens.map(function (t) {
      var v = val(t.n);
      return '<div class="kui-muestra">' +
        '<div class="kui-muestra__caja" style="border-radius:' + v + ';' +
          (t.destacado ? "border-color:var(--color-primary-100);border-width:2px" : "") + '"></div>' +
        '<span class="kui-muestra__n">' + KUI.esc(t.n) + "</span>" +
        '<span class="kui-muestra__v">' + KUI.esc(v) + "</span>" +
        '<span class="kui-muestra__v" style="text-transform:none">' + KUI.esc(t.uso) + "</span>" +
      "</div>";
    }).join("") + "</div>";
  }

  /* ---- Sombras ------------------------------------------------------------ */
  function sombras(tokens) {
    return '<div class="kui-muestras kui-muestras--sombra">' + tokens.map(function (t) {
      var v = val(t.n);
      return '<div class="kui-muestra">' +
        '<div class="kui-muestra__caja kui-muestra__caja--sombra" style="box-shadow:' + v +
          ";border-radius:var(--radius-md)" + '"></div>' +
        '<span class="kui-muestra__n">' + KUI.esc(t.n) + "</span>" +
        '<span class="kui-muestra__v" style="text-transform:none">' + KUI.esc(t.uso) + "</span>" +
      "</div>";
    }).join("") + "</div>";
  }

  function direccionales(d) {
    if (!d) return "";
    return '<div class="kui-aviso-doc" style="margin-top:var(--space-6)">' + KUI.icono("info") +
      "<div>" + fmt(d.nota) + "<br>" + d.tokens.map(function (t) {
        return "<code>" + KUI.esc(t) + "</code>";
      }).join(" · ") + "</div></div>";
  }

  /* ---- Espaciado ---------------------------------------------------------- */
  function espaciado(tokens) {
    var max = tokens.reduce(function (m, t) { return Math.max(m, parseFloat(val(t.n)) || 0); }, 0);
    return "<div>" + tokens.map(function (t) {
      var v = val(t.n), px = parseFloat(v) || 0;
      return '<div class="kui-space-fila">' +
        '<span class="kui-space-fila__n">' + KUI.esc(t.n) + "</span>" +
        '<span><span class="kui-space-fila__b" style="display:block;width:' +
          (max ? (px / max) * 100 : 0) + '%' + (t.destacado ? ";background:var(--color-primary)" : "") + '"></span></span>' +
        '<span class="kui-space-fila__v">' + KUI.esc(v) + "</span>" +
      "</div>";
    }).join("") + "</div>";
  }

  /* ---- Medidas sueltas (layout, movimiento) ------------------------------ */
  function medidas(tokens) {
    return '<div class="kui-bp">' + tokens.map(function (t) {
      return '<div class="kui-bp__f">' +
        '<span class="kui-bp__n">' + KUI.esc(t.n) + "</span>" +
        '<span class="kui-bp__d">' + KUI.esc(t.uso || "") + "</span>" +
        '<span class="kui-bp__u">' + KUI.esc(val(t.n)) + "</span>" +
      "</div>";
    }).join("") + "</div>";
  }

  /* ---- Breakpoints -------------------------------------------------------- */
  function breakpoints(lista) {
    return '<div class="kui-bp">' + lista.map(function (b) {
      return '<div class="kui-bp__f">' +
        '<span class="kui-bp__n">' + b.px + "px</span>" +
        '<span class="kui-bp__d">' + (b.de ? KUI.esc(b.de) : "") + "</span>" +
        '<span class="kui-bp__u">' + b.n + (b.n === 1 ? " uso" : " usos") + "</span>" +
      "</div>";
    }).join("") + "</div>";
  }

  /* ---- Copiar al portapapeles -------------------------------------------- */
  function cablearCopia(wrap) {
    wrap.addEventListener("click", function (e) {
      var b = e.target.closest("[data-copiar]");
      if (!b) return;
      var txt = b.dataset.copiar;
      var ok = function () {
        b.classList.add("is-ok");
        setTimeout(function () { b.classList.remove("is-ok"); }, 1200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(ok, function () { respaldo(txt); ok(); });
      } else { respaldo(txt); ok(); }
    });
  }

  function respaldo(txt) {
    var ta = document.createElement("textarea");
    ta.value = txt;
    ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    ta.remove();
  }

  return { pintar: pintar };
})();
