/* ============================================================================
   LISTA DE FILAS-CARD — `.kpc-tabla` · `.kpc-fila` · `.is-on` · `.is-pendiente`
   Fuente: css/components/lista-filas.css · Ficha: js/components/fichas/lista-filas.md
   Nació el 2026-09-25 en «Compartir perfil de cumplimiento» (prefijo `kpc-`,
   dentro de perfil-cumplimiento.css) y subió a hoja propia en el cierre de la
   ronda 2 de la auditoría de patrones (2026-12-09, `1d0ffaa`) sin cambiar una
   regla: la consumen los tres drawers de compartir de los perfiles, Configurar
   perfil y `KTEnviarA`, que hasta entonces tomaba su piel de otro componente.
   ----------------------------------------------------------------------------
   Es solo CSS: el marcado lo escribe cada consumidor. Propio de la
   documentación, no del producto: el `init` de las variantes hace lo mínimo
   que hace el consumidor —`.is-on` sigue a la casilla y «Quitar» retira la
   fila— para que el preview responda; la columna `.cdocs` de «Categorías con
   conteo» la suma perfil-cumplimiento.css, no esta hoja.
   ============================================================================ */
"use strict";

(function () {

  /* `.is-on` sigue a la casilla (lo hace el consumidor en su `change`) y
     «Quitar» retira la fila (lo hace KTEnviarA). */
  function cablear(surface) {
    surface.addEventListener("change", function (e) {
      var cb = e.target;
      if (!cb.matches || !cb.matches(".kex-check")) return;
      var fila = cb.closest(".kpc-fila");
      if (fila) fila.classList.toggle("is-on", cb.checked);
    });
    surface.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-kui-quita]") : null;
      if (!b) return;
      var fila = b.closest(".kpc-fila");
      if (fila) fila.remove();
    });
  }

  var OPS = [["", "Sin vencimiento"], ["30", "30 días"], ["60", "60 días"], ["90", "90 días"], ["perso", "Personalizada"]];
  function selectVig(nombre, sel) {
    return '<select class="kt-select" aria-label="Vigencia de ' + nombre + '">' +
      OPS.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === sel ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") +
      "</select>";
  }

  function filaDoc(on, pendiente, nombre, sub) {
    return '    <label class="kpc-fila' + (on ? " is-on" : "") + (pendiente ? " is-pendiente" : "") + '">\n' +
      '      <span class="c1 kpc-fila__doc">\n' +
      '        <input type="checkbox" class="kex-check"' + (on ? " checked" : "") + ' aria-label="Compartir ' + nombre + '" />\n' +
      '        <span class="kpc-fila__ic"><i data-lucide="' + (pendiente ? "file-plus-2" : "file-text") + '"></i></span>\n' +
      '        <span class="kpc-fila__id"><b>' + nombre + "</b><small>" + sub + "</small></span>\n" +
      "      </span>\n" +
      "    </label>\n";
  }

  function filaDest(ico, nombre, sub, vig) {
    return '    <div class="kpc-fila">\n' +
      '      <span class="c1 kpc-fila__doc">\n' +
      '        <span class="kpc-fila__ic kpc-fila__ic--plano"><i data-lucide="' + ico + '"></i></span>\n' +
      '        <span class="kpc-fila__id"><b>' + nombre + "</b><small>" + sub + "</small></span>\n" +
      "      </span>\n" +
      '      <span class="cvig">' + selectVig(nombre, vig) + "</span>\n" +
      '      <span class="cq"><button type="button" class="kex-acc" data-kui-quita aria-label="Quitar a ' + nombre + '" data-tip="Quitar"><i data-lucide="circle-minus"></i></button></span>\n' +
      "    </div>\n";
  }

  function filaCat(on, icoHTML, nombre, glosa, n, total) {
    return '    <label class="kpc-fila' + (on ? " is-on" : "") + '">\n' +
      '      <span class="c1 kpc-fila__doc">\n' +
      '        <input type="checkbox" class="kex-check"' + (on ? " checked" : "") + ' aria-label="Incluir ' + nombre + ' en tu perfil" />\n' +
      '        <span class="kpc-fila__ic kpc-fila__ic--plano">' + icoHTML + "</span>\n" +
      '        <span class="kpc-fila__id"><b>' + nombre + "</b><small>" + glosa + "</small></span>\n" +
      "      </span>\n" +
      '      <span class="cdocs"><b' + (n ? "" : ' class="is-cero"') + ">" + n + "</b> de " + total + "<small>" + (total === 1 ? "documento" : "documentos") + "</small></span>\n" +
      "    </label>\n";
  }

  var DOCS =
'<!-- Paso ① de «Compartir perfil de cumplimiento»: la fila ENTERA es la etiqueta de su casilla (label). -->\n' +
'<div class="kpc-tabla">\n' +
'  <div class="kpc-tabla__head"><span class="c1">Documento</span></div>\n' +
'  <div class="kpc-tabla__filas">\n' +
    filaDoc(true, false, "Opinión de cumplimiento", "Legal · 120 KB") +
    filaDoc(false, false, "Constancia de situación fiscal", "Legal · 96 KB") +
    filaDoc(false, true, "Acuse de la declaración anual", "Pendiente de cargar") +
'  </div>\n' +
'</div>';

  var DEST =
'<!-- Paso ② (KTEnviarA): la fila lleva controles propios, así que es div y no label. -->\n' +
'<div class="kpc-tabla">\n' +
'  <div class="kpc-tabla__head"><span class="c1">Destinatario</span><span class="cvig">Vigencia</span><span class="cq"></span></div>\n' +
'  <div class="kpc-tabla__filas">\n' +
    filaDest("circle-user-round", "Ximena López", "ximena@kuantik.mx · Usuario interno", "30") +
    filaDest("mail", "contador@despacho-externo.mx", "Usuario externo", "") +
    filaDest("building-2", "Manufacturas Bajío", "MABC850214H29 · Otro RFC", "90") +
'  </div>\n' +
'</div>';

  var LOGO_SAT = '<img class="kpc-fila__logo" src="../kuantik_prototipo/assets/logos/gobierno/logo-sat.svg" alt="" />';
  var CATS =
'<!-- «Configurar perfil» (KTPerfilCumplimiento): la columna .cdocs la declara perfil-cumplimiento.css con la\n' +
'     misma convención (clase compartida por cabecera y fila); el logotipo va en .kpc-fila__logo, de esa misma hoja. -->\n' +
'<div class="kpc-tabla">\n' +
'  <div class="kpc-tabla__head"><span class="c1">Categoría</span><span class="cdocs">En tu expediente</span></div>\n' +
'  <div class="kpc-tabla__filas">\n' +
    filaCat(true, LOGO_SAT, "SAT", "Opinión de cumplimiento, constancia de situación fiscal, listas negras y las declaraciones con sus acuses.", 9, 14) +
    filaCat(false, '<i data-lucide="file-badge"></i>', "REPSE", "Folio REPSE ante la STPS.", 0, 1) +
'  </div>\n' +
'</div>';

  var MINI =
'<div class="kpc-tabla">\n' +
'  <div class="kpc-tabla__head"><span class="c1">Documento</span></div>\n' +
'  <div class="kpc-tabla__filas">\n' +
    filaDoc(true, false, "Opinión de cumplimiento", "Legal · 120 KB") +
    filaDoc(false, true, "Acuse de la declaración anual", "Pendiente de cargar") +
'  </div>\n' +
'</div>';

  var ANAT =
'<div class="kpc-tabla">\n' +
'  <div class="kpc-tabla__head"><span class="c1">Destinatario</span><span class="cvig">Vigencia</span><span class="cq"></span></div>\n' +
'  <div class="kpc-tabla__filas">\n' +
'    <div class="kpc-fila is-on">\n' +
'      <span class="c1 kpc-fila__doc">\n' +
'        <span class="kpc-fila__ic kpc-fila__ic--plano"><i data-lucide="circle-user-round"></i></span>\n' +
'        <span class="kpc-fila__id"><b>Ximena López</b><small>ximena@kuantik.mx · Usuario interno</small></span>\n' +
'      </span>\n' +
'      <span class="cvig">' + selectVig("Ximena López", "30") + '</span>\n' +
'      <span class="cq"><button type="button" class="kex-acc" aria-label="Quitar a Ximena López"><i data-lucide="circle-minus"></i></button></span>\n' +
'    </div>\n' +
'  </div>\n' +
'</div>';

  KUI.registrar({
    slug: "lista-de-filas-card",
    nombre: "Lista de filas-card",
    categoria: "datos",
    alias: ["kpc-tabla", "kpc-fila", "filas-card", "lista", "renglones", "drawer", "documentos", "destinatarios", "categorías", "categorias", "compartir", "elegir"],
    estado: "aprobado",

    descripcion:
      "La lista de un drawer donde cada renglón se elige o se configura: cabecera teñida y filas-card blancas, con las " +
      "columnas como clases que comparten cabecera y fila (`c1`, `cvig`, `cq`). No es una Tabla: no ordena, no pagina y " +
      "sus renglones son controles.",

    fuentes: [
      { tipo: "CSS", ruta: "css/components/lista-filas.css" },
      { tipo: "Ficha", ruta: "js/components/fichas/lista-filas.md" }
    ],

    /* Mismo orden que plataforma.html. `kit.css` trae el `kt-select` de la
       vigencia; `checkbox.css`, la casilla `.kex-check`; `expediente.css`, el
       botón `.kex-acc` de quitar; `perfil-cumplimiento.css`, solo la columna
       `.cdocs` y el logotipo `.kpc-fila__logo` de «Categorías con conteo». */
    assets: {
      css: [
        "css/base.css",
        "css/components/kit.css",
        "css/components/checkbox.css",
        "css/components/expediente.css",
        "css/components/lista-filas.css",
        "css/components/perfil-cumplimiento.css"
      ],
      js: []
    },
    modulo: "home",
    anchoPreview: true,

    miniatura: { html: MINI, clase: "kui-surface--ancho", init: cablear },

    variantes: [
      { id: "documentos", nombre: "Documentos del paso ①", clase: "kui-surface--ancho", html: DOCS, init: cablear },
      { id: "destinatarios", nombre: "Destinatarios con vigencia", clase: "kui-surface--ancho", html: DEST, init: cablear },
      { id: "categorias", nombre: "Categorías con conteo", clase: "kui-surface--ancho", html: CATS, init: cablear }
    ],

    anatomia: {
      clase: "kui-surface--ancho",
      html: ANAT,
      partes: [
        { sel: ".kpc-tabla__head", tipo: "zona", lado: "izq", etiqueta: ".kpc-tabla__head",
          desc: "Cabecera teñida en --color-primary-100, 32px, texto blanco --text-sm en negrita; las columnas son clases" },
        { sel: ".kpc-tabla__filas", tipo: "zona", lado: "der", etiqueta: ".kpc-tabla__filas",
          desc: "El bloque que hace scroll (tope de 264px): la cabecera no se va con el contenido" },
        { sel: ".kpc-fila", tipo: "zona", lado: "izq", etiqueta: ".kpc-fila.is-on",
          desc: "Fila-card de 56px, blanca, --shadow-md y radio --radius-sm; con .is-on el borde pasa a --color-primary" },
        { sel: ".kpc-fila__ic", tipo: "punto", lado: "izq", ancla: "centro", etiqueta: ".kpc-fila__ic--plano",
          desc: "Caja gris de 28px con ícono de 16 en --color-gris; con --plano, ícono suelto de 20 en --color-primary" },
        { sel: ".kpc-fila__id", tipo: "punto", lado: "izq", ancla: "centro", etiqueta: ".kpc-fila__id",
          desc: "b en --text-sm con elipsis y small en --text-xs gris y ligera: qué es la fila" },
        { sel: ".kpc-fila .cvig", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".cvig",
          desc: "Columna de 200px con el kt-select a todo el ancho y 30px de alto; deshabilitado al 55 % si la fila no está marcada" },
        { sel: ".kpc-fila .cq", tipo: "punto", lado: "der", ancla: "centro", etiqueta: ".cq",
          desc: "Columna de 40px, centrada: el botón de quitar (.kex-acc)" }
      ]
    },

    props: [
      { nombre: "kpc-tabla", tipo: "clase", def: "—",
        desc: "La lista: columna flex con <code>--space-2</code> entre cabecera y filas." },
      { nombre: "kpc-tabla__head", tipo: "clase", def: "—",
        desc: "Cabecera teñida: <code>--color-primary-100</code>, 32px de alto mínimo, texto blanco <code>--text-sm</code> en <code>--font-bold</code>, padding <code>--space-4</code>, columnas separadas por <code>--space-3</code>." },
      { nombre: "kpc-tabla__filas", tipo: "clase", def: "—",
        desc: "El bloque con scroll propio (tope de 264px, 2px de padding para que la sombra no se recorte). Un consumidor quita el tope por id (<code>#kpc-cfg .kpc-tabla__filas</code>)." },
      { nombre: "kpc-fila", tipo: "clase", def: "—",
        desc: "Fila-card: 56px de alto mínimo, blanca, <code>--shadow-md</code>, radio <code>--radius-sm</code>, borde transparente de 1px y <code>flex: none</code> (el calendario desplegado no la encoge). Es <code>label</code> cuando la fila entera es la etiqueta de su casilla y <code>div</code> cuando lleva controles propios." },
      { nombre: "is-on", tipo: "clase", def: "—",
        desc: "Fila elegida: el borde pasa a <code>--color-primary</code>. Una <code>label.kpc-fila</code> lo insinúa al pasar el ratón (<code>--color-primary-100</code>)." },
      { nombre: "is-pendiente", tipo: "clase", def: "—",
        desc: "Sin respaldo en el expediente: solo se apaga el ícono (fondo transparente, contorno <code>--color-borde</code>, ícono <code>--color-gris-suave</code>); la fila no se deshabilita ni se tiñe de alerta." },
      { nombre: "c1 · cvig · cq", tipo: "clase", def: "—",
        desc: "Las columnas, compartidas por cabecera y fila: <code>c1</code> crece, <code>cvig</code> mide 200px, <code>cq</code> 40px centrada. Un consumidor suma las suyas en su hoja con la misma convención (<code>.cdocs</code> en perfil-cumplimiento.css, <code>.cval</code> en perfil-operacion.css), nunca en esta." },
      { nombre: "kpc-fila__doc", tipo: "clase", def: "—",
        desc: "La identificación: casilla opcional, ícono y texto en fila, con <code>--space-2</code> entre ellos y cursor de puntero." },
      { nombre: "kpc-fila__ic · kpc-fila__ic--plano", tipo: "clase", def: "—",
        desc: "Caja de 28px en <code>--color-superficie</code> con ícono de 16 en <code>--color-gris</code> (un archivo); con <code>--plano</code>, ícono suelto de 20 en <code>--color-primary</code> y 24 de ancho (una persona, una empresa o una categoría)." },
      { nombre: "kpc-fila__id", tipo: "clase", def: "—",
        desc: "<code>b</code> en <code>--text-sm</code> con elipsis y <code>small</code> en <code>--text-xs</code>, gris y ligera: carpeta y tamaño del respaldo, «Pendiente de cargar», correo y tipo del destinatario." },
      { nombre: "cvig .kt-select", tipo: "clase", def: "—",
        desc: "El select de vigencia a todo el ancho de la columna y 30px de alto; <code>:disabled</code> al 55 % mientras la fila no está marcada. El calendario de «Personalizada» va debajo en <code>.kpc-fila__dp</code>, con el campo a 30px." }
    ]
  });
})();
