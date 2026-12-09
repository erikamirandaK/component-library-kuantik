# Biblioteca de componentes · Kuantik

Documentación navegable de la interfaz de Kuantik, construida **sobre el código real** del
prototipo. No es una copia: cada preview enlaza el CSS y el JS de `kuantik_prototipo` por ruta
relativa, así que si mañana cambia `kit.css`, esta documentación cambia con él.

- **Inventario y taxonomía:** [`INVENTARIO.md`](INVENTARIO.md)
- **Plan y decisiones de arquitectura:** [`PLAN.md`](PLAN.md)
- **Avance:** [`STATUS.md`](STATUS.md)
- **Versiones:** [`CHANGELOG.md`](CHANGELOG.md)

---

## Abrir la biblioteca

**Doble clic en `index.html`.** No hay build, no hay dependencias que instalar y no hace falta un
servidor. El enrutado es por hash, así que los enlaces directos y el botón «atrás» funcionan igual
en `file://` que servidos por HTTP.

Si prefieres un servidor local —por ejemplo para probar con el inspector sin las restricciones de
`file://`—, **tiene que servir la carpeta PADRE**, porque la biblioteca sube un nivel para leer el
repositorio:

```bash
cd "Kuantik - Prototipos Code" && python3 -m http.server 8777
```

Después, `http://localhost:8777/component-library-kuantik/index.html`.

> La carpeta trae un `.claude/launch.json` con esa misma configuración, para el panel de
> previsualización. No es necesario para abrir el archivo.

### Qué necesita conexión

| Recurso | Para qué | Si no hay red |
|---|---|---|
| Google Fonts · **Poppins** | Tipografía de la página | Cae a la pila de respaldo del sistema; la maqueta no se rompe |
| Google Fonts · **Roboto** | Tipografía de los **componentes** (la del producto) | Los previews dejan de calcar al producto hasta que vuelva la red |
| Google Fonts · **Roboto Mono** | Código y anotaciones de anatomía | Cae a la monoespaciada del sistema |
| Lucide `1.31.0` (unpkg) | Íconos **dentro de los previews** (los pinta el producto) | Los `<i data-lucide>` quedan vacíos; el resto funciona |

La marca sale de `assets/` **de esta carpeta**, no del repositorio: el favicon usa
`Isotipo_Kuantik.svg` —la pieza cuadrada, la que lleva el degradado— y el nav compone el imagotipo
con `Isotipo_Kuantik.svg` + `Logotipo_Kuantik.svg`. Por debajo de 520px se reduce al isotipo.

El chrome de la propia documentación usa SVG embebidos, no Lucide: la biblioteca se lee aunque el
CDN no responda.

---

## Dónde está cada cosa

Las dos carpetas son **hermanas**, no anidadas:

```
Kuantik - Prototipos Code/
├── kuantik_prototipo/            ← repositorio · SOLO LECTURA
└── component-library-kuantik/    ← esta biblioteca
```

Desde cualquier archivo de la biblioteca, el repositorio es **`../kuantik_prototipo/`**.
Esa ruta está declarada **una sola vez**, en [`js/preview.js`](js/preview.js):

```js
var REPO = "../kuantik_prototipo/";
```

Si algún día las carpetas se mueven, se cambia ahí y en este README. Los archivos de contenido
declaran rutas **relativas al repositorio** (`css/components/kit.css`), nunca la ruta completa.

### Estructura

```
component-library-kuantik/
├── index.html              única página; el router pinta las tres vistas
├── assets/                 marca: isotipo y logotipo (SVG + PNG)
├── css/
│   ├── doc.css             piel de la documentación (prefijo kui-)
│   └── preview.css         se inyecta DENTRO de cada shadow root
├── js/
│   ├── app.js              router por hash + arranque
│   ├── registro.js         registro de componentes, búsqueda, utilidades
│   ├── modulos.js          lee de los tokens el acento de cada módulo
│   ├── preview.js          monta el componente real en un shadow root
│   ├── anatomia.js         anotaciones medidas sobre el componente
│   └── vista-{listado,detalle,fundamentos}.js
└── contenido/
    ├── manifiesto.js       categorías, orden, VERSION y FECHA
    ├── fundamentos.js      qué tokens documenta la página de Fundamentos
    └── componentes/        una sola fuente de verdad por componente
```

---

## Agregar o actualizar un componente

**Tres pasos. Nunca se toca la estructura de la página.**

**Rama:** todo cambio entra a `dev` con commit y push directos, sin PR; `main` solo recibe lo que
Erika aprueba, igual que en el prototipo (decisión del 2026-12-09).

### 1 · Crear `contenido/componentes/<slug>.js`

```js
KUI.registrar({
  slug: "chip-de-estado",          // identificador y URL: #/componentes/chip-de-estado
  nombre: "Chip de estado",        // nombre visible, en español
  categoria: "datos",              // id de contenido/manifiesto.js
  alias: ["chip", "badge", "etiqueta", "tag"],
  descripcion: "Una o dos líneas sobre cuándo usarlo.",

  fuentes: [                       // se muestran como pastillas en la ficha
    { tipo: "CSS", ruta: "css/components/chip.css" },
    { tipo: "Ficha", ruta: "js/components/fichas/chip.md" }
  ],

  assets: {                        // RUTAS RELATIVAS AL REPOSITORIO,
    css: ["css/base.css", "css/components/chip.css"],   // en el mismo orden
    js:  []                                             // que plataforma.html
  },

  modulo: "clientes",              // acento a estampar en el preview

  variantes: [
    { id: "verde", nombre: "Vigente",
      html: '<span class="chip chip--punto chip--verde">Vigente</span>' }
  ],

  anatomia: {
    html: '<span class="chip chip--punto chip--verde">Vigente</span>',
    partes: [
      { sel: ".chip", tipo: "zona",  lado: "izq", etiqueta: ".chip", desc: "…" },
      { sel: ".chip", tipo: "punto", lado: "der", ancla: "inicio", etiqueta: "::before", desc: "…" }
    ]
  },

  props: [
    { nombre: "chip--verde", tipo: "clase", def: "—", desc: "Descripción con <code>HTML</code>." }
  ]
});
```

**Campos que conviene conocer:**

| Campo | Para qué |
|---|---|
| `init(surface, ctx)` | Cablea el componente cuando tiene JS (`KTTabla.mount`, `KTInput.attach`…). Recibe la superficie del shadow root, **nunca `document`**. |
| `variantes[].codigo` | `[{ titulo, txt }]` para mostrar HTML y JS por separado en «Ver código». Si se omite, se muestra el `html`. |
| `descripcion` | Una o dos líneas. Admite `` `código` `` entre comillas invertidas. |
| `miniatura` | Versión reducida para la tarjeta del listado. Útil cuando el componente es ancho (ver `tabla.js`). |
| `anchoPreview: true` | El preview ocupa todo el ancho del panel. |
| `anatomia.partes[]` | `sel` (selector CSS real) · `tipo` `"punto"\|"zona"` · `lado` `"izq"\|"der"` · `etiqueta` · `desc` · `ancla` `"inicio"\|"centro"\|"fin"` · `dx`/`dy`. |
| `props[].tipo` | `clase` · `atributo` · `aria` · `data` · `opción JS` · `evento`. |

### 2 · Registrarlo en `index.html`

```html
<script src="contenido/componentes/chip-de-estado.js"></script>
```

### 3 · Colocarlo en `contenido/manifiesto.js`

Añadir el `slug` en `orden`, dentro de su categoría. Un slug que no esté en `orden` no se pierde:
va al final de su categoría. Los contadores de las pestañas cuentan **componentes registrados**,
no entradas del manifiesto.

### Reglas al documentar

- **Solo lo que existe en el código.** Nada de variantes o props inventadas.
- Si propones una descripción de uso que el repositorio no tenía, márcala con
  `TODO: validar descripción` en [`INVENTARIO.md`](INVENTARIO.md) §6.
- Si encuentras un defecto en el repositorio, **no lo corrijas**: anótalo en `INVENTARIO.md` §5.
- El `html` de cada variante es el que se renderiza **y** el que se copia desde «Ver código»: debe
  ser markup real, con los saltos de línea e indentación que quieras que vea quien lo copie.

---

## Publicar una versión

La fecha y la versión del listado (**«Última actualización: … · v…»**) salen de
`contenido/manifiesto.js`. Tienen que coincidir siempre con la última entrada de `CHANGELOG.md`.

1. Añade la entrada nueva **arriba** en `CHANGELOG.md`, con la fecha real en `AAAA-MM-DD` y las
   secciones que apliquen: *Agregado · Cambiado · Corregido · Eliminado*.
2. Actualiza las dos constantes de `contenido/manifiesto.js`:

   ```js
   VERSION: "1.1.0",
   FECHA: "2026-11-03",
   ```
3. Recarga `index.html` y comprueba que el texto secundario del listado dice lo mismo que el
   changelog.

**Criterio de versión** — MAJOR (`2.0.0`): cambia la estructura de la biblioteca o se elimina un
componente · MINOR (`1.1.0`): se agrega un componente o una sección · PATCH (`1.0.1`): se corrigen
textos, props o previews.

---

## Lo que conviene saber del motor

### Los previews viven en un shadow root

`css/base.css` del producto fija `body { overflow-y: hidden }` y pinta el lienzo gris del shell, así
que **su CSS no puede cargarse a nivel de documento** sin romper esta página. Cada preview se monta
en un shadow root que enlaza el CSS del repositorio: los estilos de la documentación no entran y los
del producto no salen.

Dos consecuencias prácticas:

- **No uses `getComputedStyle` sobre nodos de un shadow root.** En el panel de previsualización
  devuelve valores poco fiables. Para medir, `getBoundingClientRect`, que sí es exacto — es lo que
  usa `anatomia.js`.
- **Los componentes que delegan en `document` no funcionan dentro del preview.** El tooltip global
  (`js/core/tooltip.js`) es el caso vivo: delega en `document` y el evento le llega retargeteado al
  host, así que el globo no aparece. Está anotado en la ficha de Tabla; en el producto sí funciona.

### El color de módulo se lee, no se copia

`tokens.css` resuelve `--accent` en `body[data-module="…"]`, un selector que no alcanza al shadow
DOM. En vez de copiar los hex —que es justo lo que se desincronizó en `DESIGN.md` con
`--color-clientes`—, `js/modulos.js` recorre cada módulo al arrancar, lee las variables ya resueltas
en el documento y las estampa en el host de cada preview.

**En esta biblioteca no hay un solo valor de color escrito a mano.** La página de Fundamentos
también lee cada token en tiempo de ejecución.

### Las animaciones del producto se piden al repositorio

Algunos componentes arman la ruta de sus animaciones **relativa al documento** (`KTTabla` pide
`assets/animaciones/resultados_no_encontrados.json` para el vacío). En la plataforma el documento vive en la raíz del
repo; aquí vive en `component-library-kuantik/`, así que esa ruta daría 404. `js/preview.js` reescribe **solo** los
`fetch` que empiezan por `assets/animaciones/` hacia `REPO`. Lo que va en atributos (`<video src>` de Toast y del
Diálogo, la imagen de Pegar listado) no pasa por `fetch`: esas fichas dan la ruta del repositorio en su markup o en su
`init`, y «Ver código» la sigue mostrando como en el producto. Detalle en `INVENTARIO.md` O-31.

### Tokens propios de la documentación

Tres, declarados juntos al principio de `css/doc.css` para que sean auditables:

| Token | Por qué existe |
|---|---|
| `--kui-font-sans` | **Poppins**, la tipografía de la página. Los componentes conservan `--font-sans` (Roboto) dentro de su shadow root, así que el marco y lo documentado nunca se confunden. |
| `--kui-grad` | Alias de `--grad-marca`, el degradado de marca que ya vive en `tokens.css`. |
| `--kui-velo` | Velo oscuro sobre el degradado, derivado de `--pf-hero-1`. Existe por contraste: blanco sobre el extremo cian da 1.9:1 y no pasa AA. |
| `--kui-font-mono` | El brief pide monoespaciada en las anotaciones de anatomía y en la columna `Prop`. Roboto Mono es la hermana monoespaciada de Roboto, no una familia ajena. |
| `--kui-display` · `--kui-title` | La escala del producto llega a 22px porque es una app densa; una portada de documentación necesita un escalón de display. Se derivan de ese tope. |
| `--kui-max` · `--kui-detalle` · `--kui-gutter` · `--kui-header-h` | Medidas de maqueta de esta página. |

Todo lo demás —color, espaciado, radios, sombras— sale de `tokens.css`. Los **pesos** sí son
propios: Poppins se usa en 400/500/600/700 y la escala `--font-*` del producto está pensada para
Roboto, que es la que siguen usando los componentes.

---

## El repositorio no se toca

La biblioteca **lee** `kuantik_prototipo`; no escribe nada en él. Para comprobarlo:

```bash
cd ../kuantik_prototipo && git status --short
```

Debe salir vacío.
