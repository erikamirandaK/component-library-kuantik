# Plan · Biblioteca de componentes Kuantik

> Qué se construye y con qué decisiones. El avance se lleva en `STATUS.md`;
> el contenido del inventario, en `INVENTARIO.md`. Nada se repite entre los tres.

## 1 · Objetivo

Una biblioteca de componentes **documentada y navegable** que replique la arquitectura de
[UI Guideline](https://www.uiguideline.com/components) en **modo claro**, con la identidad de
`DESIGN.md`, y que **consuma el CSS/JS real** del repositorio `kuantik_prototipo` por ruta relativa.

**Regla que no se negocia:** el repositorio es de solo lectura. Nada se edita, mueve ni corrige;
los defectos encontrados se anotan en `INVENTARIO.md` §5.

## 2 · Fases

| Fase | Qué produce | Gate |
|---|---|---|
| 1 · Recorrido | Inventario de componentes y fundamentos | — |
| 2 · Taxonomía | Categorías, nombres canónicos, alias, orden | **Confirmación de Erika** |
| 3 · Contenido | Un archivo de datos por componente, separado de la página | — |
| 4 · Página | Listado · detalle · fundamentos, con URL propia cada una | **3 pilotos a revisión** |
| 5 · Entrega | Resto de componentes · `CHANGELOG.md` v1.0.0 · verificación | — |

**Pilotos de la Fase 4** (uno simple, uno de formulario, uno compuesto):
**Botón** · **Campo de texto** · **Tabla**.

## 3 · Decisiones de arquitectura

### 3.1 Aislamiento: Shadow DOM

Cada preview se monta en un **shadow root** que enlaza el CSS real del repo.

*Por qué.* Los estilos de la documentación no entran y los del producto no salen. Es lo que exige
la Observación **O-18**: `base.css` fija `body { overflow-y: hidden }` y pinta el lienzo gris del
shell, así que **el CSS del proyecto no puede cargarse a nivel de documento** sin romper la página.

*Por qué no iframes.* 25 componentes × varias variantes serían decenas de documentos; y medir la
anatomía exigiría cruzar la frontera del iframe, que en `file://` no es fiable.

*Validado en un spike* (servidor local, 2026-10-14):

| Comprobación | Resultado |
|---|---|
| `<link>` al CSS del repo dentro del shadow root | ✅ carga y aplica |
| Custom properties de `:root` heredan al shadow | ✅ (`--color-primary` = `#004d82`) |
| Cambio de módulo vía `body[data-module]` | ✅ (`--accent` = `#f6ce24` en empleados) |
| `getBoundingClientRect()` sobre nodos del shadow | ✅ — base de la anatomía |
| Render final (botón azul ultramar, chip verde) | ✅ idéntico al producto |
| `getComputedStyle()` sobre nodos del shadow | ⚠ **devuelve valores poco fiables** en el panel de previsualización |

> Consecuencia: la anatomía se posiciona **solo** con `getBoundingClientRect()`. Nada del código de
> la biblioteca puede depender de `getComputedStyle` dentro de un shadow root.

### 3.2 Color por módulo sin hardcodear

`tokens.css` resuelve el acento en `body[data-module]`, selector que **no alcanza al shadow DOM**.
En vez de copiar los hex (prohibido por R-13), al arrancar se leen los valores reales: se recorre
cada módulo estampando `document.body.dataset.module`, se capturan las 7 variables de acento con
`getComputedStyle(document.body)` —aquí sí es fiable, es el documento— y se cachean. Cada preview
recibe las suyas estampadas en el host. **Cero hex en el código de la biblioteca.**

### 3.3 Una sola fuente de verdad por componente

`contenido/componentes/<slug>.js` registra un objeto con: `slug`, `nombre`, `categoria`, `alias`,
`descripcion`, `fuentes`, `variantes[]` (cada una con su HTML real), `anatomia[]` (puntos y zonas,
ancladas por selector CSS) y `props[]` (tipadas: `clase` · `atributo` · `aria` · `data` · `opción JS`
· `evento`). La página **se genera** de ahí; añadir un componente es añadir un archivo y una línea
en el manifiesto.

### 3.4 Sin servidor ni build

`index.html` abre con doble clic. Nada de `fetch`/`import` de módulos (bloqueados por CORS en
`file://`): el contenido se carga con `<script src>` clásicos que se auto-registran. Enrutado por
**hash** (`#/componentes`, `#/componentes/boton`, `#/fundamentos`), que funciona igual en `file://`
y en HTTP, con historial y enlaces directos.

### 3.5 Estilo de la documentación

Modo claro único (`color-scheme: light` explícito — el panel puede estar en oscuro). La hoja de la
documentación usa **exclusivamente** los tokens de `tokens.css`, cargado también en el documento.
Prefijo `kui-` para no colisionar con ninguna clase del proyecto.

## 4 · Estructura de la carpeta

```
component-library-kuantik/
├── index.html                  única página; el router pinta las 3 vistas
├── README.md · CHANGELOG.md · INVENTARIO.md · PLAN.md · STATUS.md
├── css/
│   ├── doc.css                 piel de la documentación (prefijo kui-)
│   └── preview.css             se inyecta DENTRO de cada shadow root
├── js/
│   ├── app.js                  router + arranque
│   ├── registro.js             registro de componentes y categorías
│   ├── vista-listado.js · vista-detalle.js · vista-fundamentos.js
│   ├── preview.js              monta el shadow root y enlaza el CSS del repo
│   ├── anatomia.js             anotaciones medidas sobre el componente real
│   └── modulos.js              lectura de los acentos por módulo (§3.2)
└── contenido/
    ├── manifiesto.js           orden de categorías y componentes
    ├── fundamentos.js          datos de la página de Fundamentos
    └── componentes/<slug>.js   25 archivos, uno por componente
```

## 5 · Versionado

`CHANGELOG.md` en formato Keep a Changelog · SemVer. La versión y la fecha que muestra el listado
**se leen de una sola constante** (`contenido/manifiesto.js` → `VERSION`, `FECHA`), que se actualiza
en el mismo commit que la entrada del changelog. El README explica el procedimiento.

MAJOR: cambia la estructura de la biblioteca o se elimina un componente ·
MINOR: se agrega un componente o una sección · PATCH: se corrigen textos, props o previews.
