/* ============================================================================
   KUI — registro de componentes y utilidades compartidas
   ----------------------------------------------------------------------------
   Una sola fuente de verdad por componente: cada archivo de
   `contenido/componentes/` llama a `KUI.registrar({...})` y nada más. Ni la
   página ni el router conocen un solo nombre de componente.
   ============================================================================ */
"use strict";

window.KUI = (function () {

  var componentes = [];
  var porSlug = {};

  function registrar(def) {
    if (porSlug[def.slug]) return;
    porSlug[def.slug] = def;
    componentes.push(def);
  }

  /* Orden del manifiesto: categorías primero, y dentro de cada una el orden
     declarado. Un componente que no aparezca en el manifiesto va al final de
     su categoría (no se pierde). */
  function ordenados() {
    var man = window.KUI_MANIFIESTO;
    var cats = man.categorias.map(function (c) { return c.id; });
    return componentes.slice().sort(function (a, b) {
      var ca = cats.indexOf(a.categoria), cb = cats.indexOf(b.categoria);
      if (ca !== cb) return (ca < 0 ? 99 : ca) - (cb < 0 ? 99 : cb);
      var oa = man.orden.indexOf(a.slug), ob = man.orden.indexOf(b.slug);
      return (oa < 0 ? 999 : oa) - (ob < 0 ? 999 : ob);
    });
  }

  function get(slug) { return porSlug[slug] || null; }

  function categoria(id) {
    var c = window.KUI_MANIFIESTO.categorias.filter(function (x) { return x.id === id; })[0];
    return c || { id: id, nombre: id };
  }

  /* ---- Búsqueda ---------------------------------------------------------
     Insensible a mayúsculas y a acentos (brief §4.2). Busca en nombre, alias
     y nombre de categoría. */
  function normalizar(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function coincide(comp, q) {
    if (!q) return true;
    var heno = [comp.nombre, comp.categoria, categoria(comp.categoria).nombre]
      .concat(comp.alias || [])
      .map(normalizar)
      .join(" | ");
    /* Todos los términos deben aparecer: "chip estado" encuentra el chip. */
    return normalizar(q).split(/\s+/).every(function (t) { return heno.indexOf(t) >= 0; });
  }

  function filtrar(q, cat) {
    return ordenados().filter(function (c) {
      if (cat && cat !== "todos" && c.categoria !== cat) return false;
      return coincide(c, q);
    });
  }

  /* ---- Utilidades -------------------------------------------------------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Ícono inline. No se usa Lucide para el chrome de la documentación: la
     biblioteca debe poder leerse aunque el CDN no responda. Lucide sí se carga,
     pero solo para los íconos que el PRODUCTO pinta dentro de los previews. */
  var ICONOS = {
    buscar: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    copiar: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    ok: '<path d="M20 6 9 17l-5-5"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    flechaIzq: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    flechaDer: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    vacio: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/><path d="m8 8 6 6"/><path d="m14 8-6 6"/>'
  };
  function icono(n, clase) {
    return '<svg class="kui-i ' + (clase || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONOS[n] || "") + "</svg>";
  }

  return {
    registrar: registrar,
    ordenados: ordenados,
    get: get,
    categoria: categoria,
    filtrar: filtrar,
    normalizar: normalizar,
    esc: esc,
    icono: icono,
    get todos() { return ordenados(); }
  };
})();
