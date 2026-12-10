# Estado · Biblioteca de componentes Kuantik

> Seguimiento corto. Qué se construye está en `PLAN.md`; el inventario, en `INVENTARIO.md`.

**Actualizado:** 2026-12-10 · **Versión:** v1.4.0 en `dev` y en `main` · **39 de 39 componentes**

## Avance

| Fase | Estado |
|---|---|
| 1 · Recorrido del proyecto | ✅ 25 componentes · fundamentos · 22 observaciones |
| 2 · Taxonomía | ✅ Confirmada — 6 categorías, sin «Flujos» |
| 3 · Estructura de contenido | ✅ Una fuente de verdad por componente, página generada |
| 4 · Página + 3 pilotos | ✅ Botón · Campo de texto · Tabla |
| 4b · Marca, Poppins, degradado y limpieza del detalle | ✅ |
| 5 · 22 componentes restantes | ✅ **Completos** |
| 1.1.0 / 1.1.1 · auditoría de patrones del prototipo | ✅ 27 componentes · OK R-0 de Erika |
| 1.2.0 · componentes de noviembre y variantes al día | ✅ 35 componentes · 176 variantes |
| 1.3.0 · ronda 2 de la auditoría de patrones | ✅ 38 componentes · 190 variantes |
| 1.4.0 · cierre de la ronda 2 (pendientes de § 7.1) | ✅ 39 componentes · 193 variantes |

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

~~**Pendiente que dejó esta ronda:** las variantes «Acuse» y «Tono de advertencia» del Diálogo de
confirmación siguen mostrando el markup `.kdialog` anterior al 2026-10-21.~~ **Resuelto en la 1.2.0:** el diálogo se
reescribió sobre `.kdoc-res`, la tarjeta que emite `KTModal.dialog`.

## 1.2.0 · 2026-12-09 · componentes de noviembre y variantes al día

Pedido de Erika: actualizar la biblioteca con todo lo que el prototipo sumó en `dev` desde la 1.0.0, componentes
nuevos y variantes nuevas de los existentes. Se leyó `dev` en `dd34950` (+ `56e6a3e`, solo documentación).

| Qué | Dónde |
|---|---|
| **Nuevos (aprobados):** Desplegable con buscador · Selector de día del mes · Zona de arrastre (Formulario) · Puntos de carga · Estado de proceso (Retroalimentación) | sus archivos en `contenido/componentes/` |
| **Nuevos (⏳ pendientes de OK R-0 en el prototipo):** Pegar listado · Selector de ítems (Formulario) · Calendario de sustituciones (Datos) | llevan `estado: "pendiente de OK R-0"`; al aprobarse basta cambiar ese campo |
| **Al día:** las 25 fichas que tenían variantes, props o datos viejos (Barra de progreso, Centro de control, Franjas y Título de gráfica ya lo estaban) | detalle en `CHANGELOG.md` 1.2.0 |
| Motor | `js/preview.js` reescribe los `fetch` de `assets/animaciones/` hacia el repositorio (vacío animado de la tabla) |
| Versión, orden y documentos | `manifiesto.js` (1.2.0 · 2026-12-09) · `index.html` · `CHANGELOG.md` · `INVENTARIO.md` § 3, 3.1, 4.1, 4.3, 5 (O-23 a O-40), 6 y 7 |

**Verificado en navegador** (Chromium headless, 1440px): las 35 fichas montan sin errores de consola ni 404, las 176
variantes renderizan con contenido, la anatomía resuelve en todas y el listado monta las 35 miniaturas con los
contadores por categoría (2 · 14 · 7 · 3 · 5 · 4).

**Lo que no entró:** `.vgd-kpi__cols` (Tarjeta) y el resto del trabajo sin commit de otra sesión en el prototipo;
`KTVigencia`, `KTPickRFC` y las demás funcionalidades compuestas, que siguen fuera por decisión (`INVENTARIO.md` § 4.4).

## 1.3.0 · 2026-12-09 · ronda 2 de la auditoría de patrones

Pedido de Erika en el prototipo: atender todas las observaciones de `AUDITORIA_PATRONES.md` y `AUDITORIA_COMPONENTES.md`
(nueve commits en `dev`, `64e8e21`…`8320eb8`; registro en `AUDITORIA_PATRONES.md` § 7). Aquí, lo que nació o cambió:

| Qué | Dónde |
|---|---|
| **Nuevos (aprobados):** Título de sección · Matriz árbol × meses (Datos) · Enviar a (Formulario) | `contenido/componentes/titulo-de-seccion.js` · `matriz-arbol-por-meses.js` · `enviar-a.js` |
| **Al día:** Título y leyenda de gráfica (`--arriba`, leyenda de íconos) · Franjas de resultados (nota de origen) · Zona de arrastre (toda la piel en `modal.css`) | sus archivos en `contenido/componentes/` |
| Versión, orden y documentos | `manifiesto.js` (1.3.0 · 2026-12-09) · `index.html` · `CHANGELOG.md` · `INVENTARIO.md` § 3, 3.1, 4.1, 4.3, 5 (O-41 a O-43) y 7 |

**Verificado en navegador** (Chromium headless, 1440px): las cuatro fichas tocadas montan sin errores de consola ni 404, sus
16 variantes renderizan con la API real (la matriz con `KTTabla` y su desplegable; Enviar a con destinatarios, vigencia y
validación) y la anatomía resuelve con geometría; el listado monta las 38 miniaturas con los contadores por categoría
(2 · 15 · 9 · 3 · 5 · 4).

**Límites conocidos:** las dos capas de Enviar a (vigencia personalizada y otro RFC) se abren en `document`, fuera del
shadow root, y ahí se ven sin piel (O-43); los datos de la matriz y el directorio de Enviar a son de muestra.

## 1.4.0 · 2026-12-09 · cierre de la ronda 2

Pedido de Erika en el prototipo: atender todas las observaciones que quedaban en `AUDITORIA_PATRONES.md` (§ 7.1; cierre en
§ 7.2, cuatro commits en `dev`, `27d5cd0`…`e1b1680`). Aquí, lo que nació o cambió:

| Qué | Dónde |
|---|---|
| **Nuevo (aprobado):** Lista de filas-card (Datos) | `contenido/componentes/lista-de-filas-card.js` |
| **Al día:** Matriz árbol × meses y Enviar a (`montar`) · Enviar a carga `lista-filas.css` | sus archivos en `contenido/componentes/` |
| Versión, orden y documentos | `manifiesto.js` (1.4.0 · 2026-12-09) · `index.html` · `CHANGELOG.md` · `INVENTARIO.md` § 3, 3.1, 4.1, 4.3, 5 (O-41 y O-42 resueltas) y 7 |

**Verificado en navegador** (Chromium headless, 1440px): las tres fichas tocadas (Lista de filas-card, Enviar a, Matriz árbol × meses) montan sin
errores de consola ni 404, sus 12 variantes renderizan (la lista con el CSS del repositorio y los íconos resueltos; Enviar a y la
matriz con la API `montar`), la anatomía resuelve con geometría en las 7 + 8 + 9 partes y el listado monta las 39 miniaturas con
los contadores por categoría (2 · 15 · 10 · 3 · 5 · 4).

**Límite conocido:** las variantes de la lista son markup estático con un `init` mínimo (la casilla enciende `.is-on`, «Quitar» retira
la fila); el comportamiento real es del consumidor (`KTPerfilCumplimiento`, `KTEnviarA`).

## Ramas

`main` recibió la 1.4.0 el 2026-12-10, a pedido de Erika: avance directo desde `dev`, sin commit de merge, porque `main`
ya estaba contenido en `dev`. Hasta ese día tenía la 1.2.0.

## Siguiente · propuesta 2.0 (2026-12-10, en espera de las decisiones de Erika)

La página de cada componente se escribiría en el prototipo, en el mismo cambio que el componente y su ficha, y este
repositorio se publicaría solo desde ahí con una acción de GitHub: dejaría de editarse a mano y traería un paquete
instalable con los tokens y el CSS de los componentes para el equipo de desarrollo, que trabaja en Vue. La clasificación
pasaría a cinco niveles: Fundamentos, Componentes (las seis categorías de hoy), Patrones, Estructuras de pantalla y
Funcionalidades. Falta que Erika decida cuatro cosas: el OK a los niveles y sus nombres, el token de GitHub para la acción,
dónde vive este repositorio (hoy es público y está en su cuenta) y si desarrollo usa Tailwind. La propuesta cambia la
decisión técnica «Repositorio solo lectura; todo lo nuevo en `component-library-kuantik/`», así que no se aplica sin su OK.

## Gate abierto

Lo que conviene revisar antes de dar por cerrada la 1.0.0:

1. **Las descripciones de uso** de los 25 componentes: son la parte que no sale del código.
2. Las **9 descripciones marcadas `TODO: validar`** — `INVENTARIO.md` §6 (tres nuevas en la 1.2.0).
3. El nivel de detalle de la **tabla de props**: hoy va de 3 filas (Franjas) a 27 (Tabla).
4. Si falta documentar algún estado o variante que sí exista en el código.

## Decisiones cerradas

**Alcance y taxonomía**

- Nombres y categorías **en español**; el inglés viaja como alias de búsqueda.
- **6 categorías**: Acciones (2) · Formulario (14) · Datos (7) · Navegación (3) ·
  Retroalimentación (5) · Superposiciones (4).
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

- **9 descripciones de uso** por validar — `INVENTARIO.md` §6.
- **43 observaciones** sobre el repositorio — `INVENTARIO.md` §5 (O-23 a O-40 son de la 1.2.0; O-41 a O-43, de la 1.3.0; O-41 y O-42 las resolvió el prototipo el 2026-12-09). No se
  corrigen aquí; son insumo para el proyecto. Dos (O-1 y O-2) ya las resolvió la actualización de `DESIGN.md`.
- **3 componentes ⏳ pendientes de OK R-0** en el prototipo: Pegar listado, Selector de ítems y Calendario de
  sustituciones. Al aprobarse, se cambia `estado` en su archivo y su fila en `INVENTARIO.md` §3.
- Tres grupos se documentan con markup estático porque su JS delega en `document` y no alcanza al
  shadow root: **Tooltip**, **Toast** y las **superposiciones**. El contrato y la anatomía son
  reales; lo que no corre es la animación de apertura.
- Límites del shadow root que se rodean en el preview, no en el producto: el clic fuera de `KTDpPeriodo`
  (O-35) y el escucha de `paste` de `KTPegarLista`, que vive en el documento (un pegado dentro del campo
  de edición de una fila se toma como pegado de listado; solo pasa en la biblioteca).
- `.claude/launch.json` sirve el directorio padre para previsualizar en local. No hace falta para
  abrir `index.html`.
