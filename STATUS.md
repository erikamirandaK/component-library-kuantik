# Estado · Biblioteca de componentes Kuantik

> Seguimiento corto. Qué se construye está en `PLAN.md`; el inventario, en `INVENTARIO.md`.

**Actualizado:** 2026-12-09 · **Versión:** v1.1.1 · **27 de 27 componentes**

## Avance

| Fase | Estado |
|---|---|
| 1 · Recorrido del proyecto | ✅ 25 componentes · fundamentos · 22 observaciones |
| 2 · Taxonomía | ✅ Confirmada — 6 categorías, sin «Flujos» |
| 3 · Estructura de contenido | ✅ Una fuente de verdad por componente, página generada |
| 4 · Página + 3 pilotos | ✅ Botón · Campo de texto · Tabla |
| 4b · Marca, Poppins, degradado y limpieza del detalle | ✅ |
| 5 · 22 componentes restantes | ✅ **Completos** |

La 1.0.0 se mantiene mientras se arma: lo que cambie durante el armado se refleja en su entrada
del changelog, no abre versión nueva. El versionado por incrementos empieza en la 1.0.1.

## 1.1.0 · 2026-12-09 · sincronización con la auditoría de patrones

El prototipo pasó a componente cinco patrones repetidos en tres o más archivos
(`js/components/fichas/AUDITORIA_PATRONES.md`, commits `211654b`…`73c0dc0` en `dev`). Aquí:

| Qué | Dónde |
|---|---|
| **Nuevos:** Franjas de resultados · Título y leyenda de gráfica | `contenido/componentes/franjas-de-resultados.js` · `titulo-y-leyenda-de-grafica.js`, Datos |
| **Al día:** Tarjeta (indicador `vgd-kpi` completo, tarjeta con cabecera `.cbi-kpi`) · Campo de texto (`.kt-input--busq`) · Diálogo de confirmación (`KTModal.descarga`) | sus archivos en `contenido/componentes/` |
| Versión, orden y changelog | `manifiesto.js` (1.1.0 · 2026-12-09) · `CHANGELOG.md` · `INVENTARIO.md` § 3, 4.1, 6 y 7 |

**Rama:** desde el 2026-12-09 la librería se trabaja en `dev` (esta versión quedó ahí; `main` solo recibe lo que
Erika aprueba). Erika dio el **OK R-0** a los cinco componentes el mismo 2026-12-09 (1.1.1): las dos piezas nuevas llevan
`estado: "aprobado"` y las fichas del prototipo quedaron en ✅. Verificado en navegador: las 27 fichas montan sin errores de
consola y las variantes nuevas renderizan con el CSS del repositorio.

**Pendiente que dejó esta ronda:** las variantes «Acuse» y «Tono de advertencia» del Diálogo de
confirmación siguen mostrando el markup `.kdialog` anterior al 2026-10-21; desde esa fecha
`KTModal.dialog` emite la tarjeta `.kdoc-res` (la de la variante nueva «Acuse de descarga»). Se actualizan
en una ronda propia.

## Gate abierto

Lo que conviene revisar antes de dar por cerrada la 1.0.0:

1. **Las descripciones de uso** de los 25 componentes: son la parte que no sale del código.
2. Las **6 descripciones marcadas `TODO: validar`** — `INVENTARIO.md` §6.
3. El nivel de detalle de la **tabla de props**: hoy va de 5 filas (Select) a 21 (Tabla).
4. Si falta documentar algún estado o variante que sí exista en el código.

## Decisiones cerradas

**Alcance y taxonomía**

- Nombres y categorías **en español**; el inglés viaja como alias de búsqueda.
- **6 categorías**: Acciones (2) · Formulario (9) · Datos (4) · Navegación (3) ·
  Retroalimentación (3) · Superposiciones (4).
- **Sin categoría «Flujos».** La biblioteca documenta componentes; *Stepper de panel* cierra
  Formulario.
- Un flujo que necesita varios componentes **no abre ficha**. Esa relación vive en
  `INVENTARIO.md` §3.1.
- Ficha propia **cuando el componente se usa de forma principal**, no secundaria. Por esa regla
  *Diálogo de confirmación*, *Capa apilada* y *Selector de periodo* son propios; *Tabla
  desplegable* es variante de Tabla.
- Las 18 funcionalidades compuestas (gestor documental, expedientes, perfiles, popups del
  shell…) quedan fuera de la v1 — `INVENTARIO.md` §4.4.

**Técnicas**

- Repositorio **solo lectura**; todo lo nuevo en `component-library-kuantik/`.
- Ruta al repo: **`../kuantik_prototipo/`**, declarada una vez en `js/preview.js`.
- Aislamiento por **shadow root**; `preview.css` repite la regla `body` de `base.css` con sus
  mismos tokens, y aporta el **marco** que acota a los componentes que se posicionan `fixed` o
  `absolute` contra el shell (modal, capa, drawer).
- Anatomía posicionada **solo** con `getBoundingClientRect`.
- Acentos por módulo **leídos de los tokens** (`js/modulos.js`). Cero hex en la biblioteca.
- Sin build ni servidor: enrutado por hash, `<script src>` clásicos.
- **Dos tipografías:** Poppins en la página, Roboto en los componentes.
- Marca desde `assets/`: favicon con el **isotipo**, imagotipo en el nav, isotipo solo en teléfono.
- La ficha de componente **no lleva** notas de código, agrupaciones, subtítulos de sección ni
  texto por variante.

## Verificado en navegador (2026-10-14)

| Comprobación | Resultado |
|---|---|
| Las **25 fichas** montan sin errores de consola | ✅ |
| Las **96 variantes** renderizan con contenido real | ✅ |
| Las **113 partes de anatomía** resuelven **con geometría**, no solo con selector | ✅ |
| `KTTabla` corre de verdad: orden, paginación, selección, desplegable, totales | ✅ |
| `KTInput`, `KTSwitch`, `KTDp`, `KTStepper`, `KTPastilla`, `KTExtra`, `KT.crumbtabs` montados | ✅ |
| Búsqueda por nombre, alias y categoría, sin acentos ni mayúsculas | ✅ |
| Atajo `/`, limpieza con `Esc`, filtros reflejados en la URL | ✅ |
| Anatomía con marcadores numerados + leyenda (móvil) | ✅ |
| Fundamentos lee los valores de `tokens.css` en vivo | ✅ |
| Grid 3 / 2 / 1 columnas · `scrollWidth === innerWidth` | ✅ |
| Contraste AA de los 5 textos del banner, medido sobre píxeles reales | ✅ 4.99 – 10.24 |
| Apertura con **doble clic** (`file://`) | ✅ |
| Repositorio intacto (`git status` vacío) | ✅ |

### Defectos encontrados y corregidos durante la verificación

- **La anatomía de ancho completo colapsaba a 0px.** El canal central usa `place-items: center`,
  así que el host se encogía a su contenido; un marco vacío con `width: 100%` caía a cero. Las
  etiquetas seguían resolviendo pero apuntaban a una caja sin ancho — por eso la comprobación
  ahora exige **geometría**, no solo que el selector encuentre el nodo.
- `.fab-label` mide 0 en reposo (esa *es* su definición): su anotación se ancla al `.fab`.
- Las miniaturas de los componentes compuestos se recortaban en la tarjeta de 190px: ocho
  declaran una `miniatura` reducida.

## Pendientes registrados

- **6 descripciones de uso** por validar — `INVENTARIO.md` §6.
- **22 observaciones** sobre el repositorio — `INVENTARIO.md` §5. No se corrigen aquí; son insumo
  para el proyecto. Dos (O-1 y O-2) ya las resolvió la actualización de `DESIGN.md`.
- Tres grupos se documentan con markup estático porque su JS delega en `document` y no alcanza al
  shadow root: **Tooltip**, **Toast** y las **superposiciones**. El contrato y la anatomía son
  reales; lo que no corre es la animación de apertura.
- `.claude/launch.json` sirve el directorio padre para previsualizar en local. No hace falta para
  abrir `index.html`.
