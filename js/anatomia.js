/* ============================================================================
   KUIAnatomia — anotaciones MEDIDAS sobre el componente real
   ----------------------------------------------------------------------------
   Las partes se declaran con un selector CSS, no con coordenadas: se resuelven
   contra el componente que acaba de renderizarse dentro del shadow root y se
   posicionan con `getBoundingClientRect`. Si el componente cambia de tamaño,
   la anotación se recoloca; si una parte deja de existir en el código, su
   etiqueta desaparece en vez de quedarse apuntando al vacío.

   Dos formas (brief §4.3-5):
     · `punto` — punto + línea discontinua + etiqueta.
     · `zona`  — corchete discontinuo que abarca la zona + etiqueta.

   Por debajo de 640px las etiquetas laterales se sustituyen por marcadores
   numerados sobre el componente y una leyenda debajo (§4.6). Las posiciones se
   calculan igual; qué se ve lo decide el CSS.
   ============================================================================ */
"use strict";

window.KUIAnatomia = (function () {

  var SVG_NS = "http://www.w3.org/2000/svg";
  var GAP_ETIQUETA = 24;   /* separación vertical mínima entre etiquetas */
  var SEP_STAGE = 34;      /* aire entre el componente y la columna de etiquetas */
  var SEP_CORCHETE = 8;    /* el corchete de zona va PEGADO al componente */
  var SEP_CODO = 22;       /* el codo de las líneas, por fuera del corchete */

  function crear(cont, opts) {
    var partes = opts.partes || [];
    var shadow = opts.shadow;
    var stage = opts.stage;

    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "kui-anat__svg");
    svg.setAttribute("aria-hidden", "true");
    cont.appendChild(svg);

    /* Una etiqueta y un marcador numerado por parte; el CSS decide cuál se ve. */
    var etiquetas = partes.map(function (p, i) {
      var et = document.createElement("span");
      et.className = "kui-anat__et kui-anat__et--" + (p.lado || "der");
      et.textContent = p.etiqueta;
      cont.appendChild(et);

      var num = document.createElement("span");
      num.className = "kui-anat__num";
      num.textContent = String(i + 1);
      cont.appendChild(num);

      return { et: et, num: num, parte: p };
    });

    function medir() {
      var base = cont.getBoundingClientRect();
      var caja = stage.getBoundingClientRect();
      svg.setAttribute("viewBox", "0 0 " + base.width + " " + base.height);

      var stageIzq = caja.left - base.left;
      var stageDer = caja.right - base.left;

      /* 1 · resolver geometría de cada parte */
      var items = [];
      etiquetas.forEach(function (o, i) {
        var el = shadow.querySelector(o.parte.sel);
        if (!el) { o.et.style.display = "none"; o.num.style.display = "none"; return; }
        o.et.style.display = "";
        o.num.style.display = "";

        var r = el.getBoundingClientRect();
        if (!r.width && !r.height) { o.et.style.display = "none"; o.num.style.display = "none"; return; }

        var lado = o.parte.lado || "der";
        var zona = o.parte.tipo === "zona";
        var y1 = r.top - base.top;
        var y2 = r.bottom - base.top;

        /* El ancla mira hacia su canal salvo que la parte pida otra cosa.
           `ancla` elige el borde dentro de la caja MEDIDA y `dx`/`dy` la
           desplazan: sigue siendo geometría viva, no una coordenada fija. */
        var ax;
        if (o.parte.ancla === "inicio")      ax = r.left - base.left;
        else if (o.parte.ancla === "fin")    ax = r.right - base.left;
        else if (o.parte.ancla === "centro") ax = r.left - base.left + r.width / 2;
        else ax = lado === "izq" ? r.left - base.left : r.right - base.left;

        items.push({
          i: i,
          o: o,
          lado: lado,
          zona: zona,
          ax: ax + (o.parte.dx || 0),
          ay: (y1 + y2) / 2 + (o.parte.dy || 0),
          y1: y1, y2: y2,
          /* el marcador numerado va SOBRE el elemento, no al lado */
          nx: ax + (o.parte.dx || 0),
          ny: (zona ? y1 : (y1 + y2) / 2) + (o.parte.dy || 0)
        });
      });

      /* 2 · fijar el ancho del canal ANTES de medir: la etiqueta envuelve, así
         que su altura depende del ancho disponible. */
      items.forEach(function (it) {
        var izq = it.lado === "izq";
        var finX = izq ? stageIzq - SEP_STAGE : stageDer + SEP_STAGE;
        it.finX = finX;
        var et = it.o.et;
        if (izq) {
          et.style.left = "0px";
          et.style.width = Math.max(40, finX - 4) + "px";
        } else {
          et.style.left = (finX + 4) + "px";
          et.style.width = Math.max(40, base.width - finX - 8) + "px";
        }
        it.alto = et.offsetHeight || 15;
      });

      /* 3 · repartir en vertical para que no se pisen, usando la altura REAL */
      ["izq", "der"].forEach(function (lado) {
        var col = items.filter(function (it) { return it.lado === lado; })
                       .sort(function (a, b) { return a.ay - b.ay; });
        var ultimo = -Infinity;
        col.forEach(function (it) {
          var minimo = ultimo + it.alto / 2 + GAP_ETIQUETA / 2;
          it.ly = Math.max(it.ay, minimo);
          ultimo = it.ly + it.alto / 2;
        });
        /* si la última se sale por abajo, se empuja todo el bloque hacia arriba */
        if (col.length) {
          var fin = col[col.length - 1];
          var exceso = (fin.ly + fin.alto / 2) - (base.height - 8);
          if (exceso > 0) col.forEach(function (it) { it.ly = Math.max(it.alto / 2 + 8, it.ly - exceso); });
        }
      });

      /* 4 · pintar */
      svg.textContent = "";
      items.forEach(function (it) {
        var izq = it.lado === "izq";
        var sig = izq ? -1 : 1;
        var corcheteX = (izq ? stageIzq : stageDer) + sig * SEP_CORCHETE;
        var codoX = (izq ? stageIzq : stageDer) + sig * SEP_CODO;
        var finX = it.finX;

        if (it.zona) {
          /* corchete que abarca la zona, pegado al componente */
          var g = -sig * 7;
          camino(svg, "M " + (corcheteX + g) + " " + it.y1 +
                      " L " + corcheteX + " " + it.y1 +
                      " L " + corcheteX + " " + it.y2 +
                      " L " + (corcheteX + g) + " " + it.y2);
          /* del medio del corchete, por fuera, hasta la etiqueta */
          camino(svg, "M " + corcheteX + " " + it.ay +
                      " L " + codoX + " " + it.ay +
                      " L " + codoX + " " + it.ly +
                      " L " + finX + " " + it.ly);
        } else {
          punto(svg, it.ax, it.ay);
          camino(svg, "M " + it.ax + " " + it.ay +
                      " L " + codoX + " " + it.ay +
                      " L " + codoX + " " + it.ly +
                      " L " + finX + " " + it.ly);
        }

        /* etiqueta: el canal ya se fijó arriba; aquí solo su altura de línea */
        var et = it.o.et;
        et.style.top = it.ly + "px";
        et.style.transform = "translateY(-50%)";

        /* marcador numerado (móvil) centrado sobre el ancla */
        it.o.num.style.left = (it.nx - 9) + "px";
        it.o.num.style.top = (it.ny - 9) + "px";
      });
    }

    function camino(svg, d) {
      var p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("d", d);
      p.setAttribute("fill", "none");
      p.setAttribute("stroke", "currentColor");
      p.setAttribute("stroke-width", "1");
      p.setAttribute("stroke-dasharray", "3 3");
      p.setAttribute("vector-effect", "non-scaling-stroke");
      svg.appendChild(p);
    }

    function punto(svg, x, y) {
      var c = document.createElementNS(SVG_NS, "circle");
      c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", "3");
      c.setAttribute("fill", "currentColor");
      svg.appendChild(c);
    }

    /* El SVG hereda el color de anotación del contenedor */
    svg.style.color = "var(--kui-anota)";

    /* ---- Recálculo -------------------------------------------------------
       Tres disparadores: cambio de tamaño del contenedor o del componente
       (ResizeObserver), cambio de ventana, y la carga de Roboto — las métricas
       del texto cambian cuando la fuente real sustituye a la de respaldo. */
    var ro = null;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(function () { medir(); });
      ro.observe(cont);
      ro.observe(stage);
    }
    var onResize = function () { medir(); };
    window.addEventListener("resize", onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir);

    /* Primer cálculo tras el pintado inicial */
    requestAnimationFrame(function () { requestAnimationFrame(medir); });

    return {
      medir: medir,
      destruir: function () {
        if (ro) ro.disconnect();
        window.removeEventListener("resize", onResize);
      }
    };
  }

  /* Leyenda numerada que acompaña a los marcadores en móvil */
  function leyendaHTML(partes) {
    return '<ol class="kui-anat-leyenda">' + partes.map(function (p, i) {
      var desc = p.desc ? " <i>— " + KUI.esc(p.desc) + "</i>" : "";
      return "<li><b>" + (i + 1) + "</b><div><span>" + KUI.esc(p.etiqueta) + "</span>" + desc + "</div></li>";
    }).join("") + "</ol>";
  }

  return { crear: crear, leyendaHTML: leyendaHTML };
})();
