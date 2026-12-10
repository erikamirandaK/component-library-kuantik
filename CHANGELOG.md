# Documento de versiones · Biblioteca de componentes Kuantik

Todas las actualizaciones de la biblioteca se registran aquí.
Formato: Keep a Changelog · Versionado: SemVer

> La **versión y la fecha de la última entrada** deben coincidir con las constantes `VERSION` y
> `FECHA` de `contenido/manifiesto.js`, que son las que muestra el texto secundario del listado.
> Procedimiento en [`README.md`](README.md) § «Publicar una versión».
>
> Criterio: **MAJOR** cuando cambia la estructura de la biblioteca o se elimina un componente ·
> **MINOR** al agregar componentes o secciones · **PATCH** al corregir textos, props o previews.

## [1.4.0] - 2026-12-09

Cierre de la ronda 2 de la auditoría de patrones (`AUDITORIA_PATRONES.md` § 7.2, commits `27d5cd0`…`e1b1680` en `dev`):
los pendientes de § 7.1 que el prototipo resolvió. Un componente nuevo. La biblioteca pasa de 38 a **39 componentes** y de
190 a **193 variantes**.

### Agregado

- **Lista de filas-card** (`lista-de-filas-card`, Datos): `.kpc-tabla` · `.kpc-fila` · `.is-on` · `.is-pendiente`, la lista de
  un drawer donde cada renglón se elige o se configura, de `css/components/lista-filas.css` (`1d0ffaa`: subió de
  `perfil-cumplimiento.css` sin cambiar una regla). Tres variantes (documentos del paso ①, destinatarios con vigencia,
  categorías con conteo), anatomía de 7 partes y 11 props. Cierra O-41.

### Cambiado

- **Matriz árbol × meses** y **Enviar a**: la API es `montar` (`27d5cd0`; `mount` hasta el cierre de la ronda 2).
  `KTTabla.mount` queda como la única excepción documentada (`LINEAMIENTOS.md` § 10). Cierra O-42.
- **Enviar a** carga `lista-filas.css` en lugar de `perfil-cumplimiento.css`: ya no toma la piel de otro componente.
- `manifiesto.js` 1.4.0 · `index.html` · `INVENTARIO.md` § 3 (filas 37 a 39), 3.1, 4.1, 4.3, 5 (O-41 y O-42) y 7 · `STATUS.md`.

## [1.3.0] - 2026-12-09

Ronda 2 de la auditoría de patrones del prototipo (`js/components/fichas/AUDITORIA_PATRONES.md` § 7, commits
`64e8e21`…`8320eb8` en `dev`): Erika pidió atender todas las observaciones de las dos auditorías. Tres componentes
nuevos y las variantes que nacieron en la ronda. La biblioteca pasa de 35 a **38 componentes** y de 176 a **190 variantes**.

### Agregado

- **Título de sección** (`titulo-de-seccion`, Datos): `.fp-titulo` · `--centrado` · `--nivel`, de `css/components/titulo.css`
  (`c181a52`). Tres variantes (base, centrado, rótulo de nivel con ⓘ) y 4 props.
- **Matriz árbol × meses** (`matriz-arbol-por-meses`, Datos): `KTMatrizMeses.mount` · `.erp-grid`, la estructura E5
  (`cbb5880`). Cinco variantes montadas con la API real (Data Hub › ERP, con un mes desplegado, con casillas, grupos
  colapsables con botón del stepper, sin meses) y 12 props. Los datos de muestra son inventados.
- **Enviar a** (`enviar-a`, Formulario): `KTEnviarA.mount` · `.kea-alta` · `.kea-vacio`, el paso «Seleccionar
  destinatarios» de los drawers de compartir (`03f733e`). Cuatro variantes montadas con la API real (sin destinatarios, con
  destinatarios y vigencia, enviar sin destinatarios, sin mensaje) y 10 props. Las capas de vigencia personalizada y de
  otro RFC se abren en `document`, fuera del shadow root (ver Capa apilada).

### Cambiado

- **Título y leyenda de gráfica**: variantes «Leyenda arriba» (`.ws-chart-leyenda--arriba`) y «Leyenda de íconos» (ícono
  Lucide de 14px) y sus dos props (`a5fb1cc`: las siete leyendas y los tres títulos locales del prototipo pasaron a la pieza).
- **Franjas de resultados**: nota de origen; los 11 consumidores de `.kex-strip` ya la usan (`dc469d7`).
- **Zona de arrastre**: toda su piel vive en `modal.css` (`.km-drop.is-over` subió de `drawer.css`, `8320eb8`).
- `manifiesto.js` 1.3.0 · `index.html` · `INVENTARIO.md` § 3 (filas 36 a 38, 27 y 30), 3.1, 4.1, 4.3, 5 (O-41 a O-43) y 7 · `STATUS.md`.


Sincronización con lo que el prototipo sumó en `dev` desde la 1.0.0 (2026-10-14): ocho componentes que nacieron en
noviembre y nunca entraron a la biblioteca, y las variantes nuevas de los existentes. Se leyó `dev` en `dd34950`
(+ `56e6a3e`, solo documentación); el trabajo sin commit de otras sesiones (p. ej. `.vgd-kpi__cols` en `card.css`) no
se documentó. La biblioteca pasa de 27 a **35 componentes** y de 96 a **176 variantes**.

### Agregado

- **Desplegable con buscador** (`desplegable-con-buscador`, Formulario): `KTDesplegable` · `.kdd`. Cinco variantes
  (única, abierta, sin coincidencias, punto y campo vacío, múltiple) y 20 props; `punto` y `campoVacio` ⏳ pendientes de OK.
- **Selector de día del mes** (`selector-de-dia-del-mes`, Formulario): `KTDiaMes` · `.dp.dm`. Tres variantes
  (recordatorio, abierto, día obligatorio con `sinEspecificar: false`) y 12 props.
- **Zona de arrastre** (`zona-de-arrastre`, Formulario): `KTDropzone` · `.km-drop`. Cuatro variantes (vacía, con
  archivo, arrastrando, texto propio) y 11 props.
- **Pegar listado** (`pegar-listado`, Formulario, ⏳ pendiente de OK R-0): `KTPegarLista` · `.kpl`. Cuatro variantes
  (vacío, con inválidos, todo válido, editando una fila) con la configuración real de Listas negras y 14 props.
- **Selector de ítems** (`selector-de-items`, Formulario, ⏳ pendiente de OK R-0): `KTSelectorItems` · `.ksel`. Cuatro
  variantes (parcial, sin selección, todas, sin ítems) y 10 props.
- **Calendario de sustituciones** (`calendario-de-sustituciones`, Datos, ⏳ pendiente de OK R-0): `KTCalendarioSust` ·
  `.kcs`. Cuatro variantes (interactivo, informativo, grupo atenuado, sin cadenas) y 11 props.
- **Puntos de carga** (`puntos-de-carga`, Retroalimentación): `KTCargando.puntos()` · `.kcargando`. Tres variantes
  (sola, en tarjetas KPI, en la franja de resultados) y 5 props.
- **Estado de proceso** (`estado-de-proceso`, Retroalimentación): `KTProcesoEstado` · `.kpe`. Cinco variantes montadas
  con la API real (placeholder con «Cancelar», Lottie de Estados de cuenta, video con `fondo: "blanco"`, error con
  `fallar()` y compacta «Recuperando resultados...») y 14 props.

### Cambiado

- **Botón**: variantes «Secundario claro» (`--sec`, ⏳) y «Azul» (`--azul`); «Estados» suma el `aria-busy` de `--ghost`.
- **Interruptor**: variante «Chico (36×20)» (`.kswitch--sm`) y opción `clase` de `KTSwitch.html`.
- **Toggle segmentado**: variante «Deshabilitado» (`.is-disabled` + `aria-disabled`).
- **Barra de filtros** y **Campo de texto**: el error `.kt-help--error` en posición absoluta, sin mover la fila.
- **Casilla de verificación**: prop `indeterminate`, que documenta que el estado mixto no tiene piel.
- **Chip de estado**: variantes «Alto contraste» (`--rojo-fuerte`, `--naranja`), «Gris informativo» (`--gris`) y
  «Al ancho de la celda» (`--bloque`).
- **Tarjeta**: variantes «Con ícono» y «Con ícono · estados» (`.hz-card--ico` + `.kcard-ico`; cargando, apagada `.is-off` ⏳
  e informativa) y «Con desglose» (`.fp-kpi` ⏳); props de `.hz-resumen[data-cols]` (1 a 12) y `.hz-tit`.
- **Tabla**: siete variantes nuevas (header primario, checkbox de estado, pie con piel de fila, compacta, tabla de
  líneas, tarjetas < 1536px, error o carga) y el vacío único con animación; props `vacioAnimacion`, `checkControlado`,
  `tarjetas`, `refrescar()`, `KTTabla.vacioFila/vacioBloque/animaVacio` y `--kt-nest-tono`.
- **Toast**: variantes «Atención», «Error» y «Éxito animado» con la animación de proceso, `posicion` y `cerrar`.
- **Tooltip**: variante «Varias partes» (`data-tip-lineas`) y el teclado (foco visible, Escape).
- **Aviso**: variantes «Error» (`--error`) y «Ámbar» (`--ambar`, ⏳).
- **Pestañas de sub-filtro**: variantes «Con logotipo» y «Tarjetas (no caben)» (`.ktabs--tarjetas` ⏳); esquinas cóncavas.
- **Migas de pan**: variantes «Con pin de favoritos» y «En un modal» (`button.crumb`).
- **Paginación**: variante «Color del contexto» (`--col`) y el `role="navigation"` del contenedor.
- **Stepper de panel**: variantes «Correos con validación», «Banda de conteo» y «Wizard horizontal» (`KTStepper.wizard`).
- **Selector de fecha**: variantes «Años desde 2012 · hasta hoy» y «Texto mientras está abierto».
- **Selector de periodo**: popovers reales de meses y de días; la anatomía muestra el flujo guiado Desde/Hasta.
- **Panel lateral**: variantes «Botonera en el cuerpo» (`.kds-btns--centro`) y «Guarda de cierre» (`antesDeCerrar`).
- **Modal**: variante «Tarjetas de opción 2×2» (`.km-opciones--2x2`).
- **Diálogo de confirmación**: reescrito sobre `.kdoc-res`; variantes «Éxito», «Aviso», «Error», «Varios a la vez» y
  «Confirmación con botones» (`open({ dialog: true })`, en lugar de «Apilado»).
- **Capa apilada**: los ejemplos salen de llamados reales («Vigencia personalizada» y la confirmación del gestor).
- **Motor** (`js/preview.js`): los `fetch` a `assets/animaciones/` se reescriben hacia el repositorio, para que el vacío
  animado de la tabla cargue desde la biblioteca (INVENTARIO O-31). Tabla y Selector de ítems cargan
  `proceso-estado.js`, del que depende esa animación.

### Corregido

- **Botón**: la variante «Verificar» usaba `.kt-btn--mint`, renombrada a `--verde` el 2026-11-06, y se veía como el primario.
- **Select**: la anatomía hablaba de la flecha nativa; desde el 2026-10-21 lleva chevron propio.
- **Toast**: `"success"` ya no figura como la única variante.
- **Aviso**: `.kaviso__accion` va en el botón, no en un envoltorio.
- **Migas de pan**: la miga activa va en `--accent` y peso medio (desde el 2026-10-21), no solo en peso.
- **Pestañas de sub-filtro**: el desbordamiento es `flex-wrap` y luego tarjetas, no scroll horizontal; `util.js` entra
  a sus assets.
- **Tarjeta**: «Borde de acento» pasa a «Tarjeta que filtra», con la anatomía real de `.hz-card`.
- **Tabla**: el chip de Estatus usa la base `.chip`, no la familia congelada `kdoc-est`; «Sin resultados» ya no pasa un
  `vacio` que el componente ignora.
- **Diálogo de confirmación**: «Acuse» y «Tono de advertencia» mostraban el `.kdialog` anterior al 2026-10-21 (pendiente
  de la 1.1.0); salen `icon`, `apilar`, `fab` y el `autoClose` de 2200.
- **Selector de periodo**: el popover se abría y cerraba en el mismo clic dentro del preview; estado «nuevo» → aprobado.
- **Capa apilada**: estado «pendiente de validación» → aprobado (`capa.md` ✅ desde el 2026-11-06).
- **Stepper de panel**: el lápiz de «Paso cumplido» salía sin estilo (faltaban `emision-retenciones.css` y `.ker`).
- **Selector de fecha**: el recuento de usos pasa de 41 a 58 archivos (2026-11-06).
- **INVENTARIO § 4.1**: el total seguía en 25 desde la 1.0.0.

## [1.1.1] - 2026-12-09

### Cambiado

- **Franjas de resultados** y **Título y leyenda de gráfica** pasan a `aprobado`: Erika dio el OK R-0 a los cinco
  componentes de la auditoría de patrones (también Tarjeta, Campo de texto y Diálogo de confirmación) el 2026-12-09.
  `INVENTARIO.md` § 3 y § 6 al día.

## [1.1.0] - 2026-12-09

Sincronización con la auditoría de patrones del prototipo (`js/components/fichas/AUDITORIA_PATRONES.md`,
2026-12-09): dos piezas nuevas y tres fichas al día. Al publicarse, todo estaba ⏳ pendiente de OK R-0 en el
prototipo; el OK llegó el mismo día (1.1.1).

### Agregado

- **Franjas de resultados** (`franjas-de-resultados`, Datos): `.fp-strips` · `.fp-strip` · `.fp-res-strip`,
  de `css/components/franjas.css` (antes en `css/views/fiscal.css`). Dos variantes, anatomía y tres props.
- **Título y leyenda de gráfica** (`titulo-y-leyenda-de-grafica`, Datos): `.ws-chart-tit` · `.ws-chart-leyenda`,
  de `css/components/grafica.css` (antes en `css/views/home.css`). Dos variantes, anatomía y cuatro props.

### Cambiado

- **Tarjeta**: variantes «Indicador vgd-kpi» (rejilla `.vgd-kpis`, `h3` con ⓘ, `.v`, `.desglose`, `[data-rojo]`)
  y «Tarjeta con cabecera» (`.cbi-kpi`, `__head`, `__body`, `__body--filas`, `.cbi-kpis`), que `card.css` recibió
  de `home.css` y `clientes.css`; cinco props nuevas y la de `vgd-kpi` ampliada.
- **Campo de texto**: variante «Campo de búsqueda (164px)» y prop `kt-input--busq` (ahora en `kit.css`).
- **Diálogo de confirmación**: variante «Acuse de descarga · KTModal.descarga» con su código y la prop
  `KTModal.descarga(...)`; `docs.css` entra a sus assets porque el acuse es la tarjeta `.kdoc-res`.
- Datos pasa de 4 a 6 componentes; la biblioteca, de 25 a 27.

## [1.0.0] - 2026-10-14

Primera versión de la biblioteca. **Se mantiene en 1.0.0 mientras se construye**: lo que cambia
durante el armado de esta versión se refleja aquí, no abre entrada nueva. El versionado por
incrementos empieza a correr a partir de la 1.0.1.

### Agregado

**Arquitectura**

- Construida sobre el código real de `kuantik_prototipo` (solo lectura), enlazado por ruta relativa
  `../kuantik_prototipo/`. Nada se copia: si cambia `kit.css`, cambia la documentación.
- **Aislamiento por shadow root:** cada preview enlaza el CSS del repositorio y queda aislado en
  ambas direcciones de la hoja de la documentación.
- **Acentos por módulo leídos de los tokens** (`js/modulos.js`); la página de fundamentos también
  lee cada valor en tiempo de ejecución. **Sin un solo hex escrito a mano.**
- Sin build ni servidor: `index.html` abre con doble clic, enrutado por hash.
- Una sola fuente de verdad por componente en `contenido/componentes/`; la página se genera de ahí.

**Vistas**

- **Listado** (`#/componentes`): banner con el degradado de marca, buscador en vivo por nombre,
  alias y categoría —insensible a mayúsculas y acentos—, atajo `/` y limpieza con `Esc`, pestañas
  de categoría con contador, grid con el componente real renderizado y estado vacío. La búsqueda y
  la pestaña activa se reflejan en la URL.
- **Detalle** (`#/componentes/<slug>`): breadcrumb, nombre con badge, descripción, fuentes en el
  repositorio, preview con selector de variantes y «Ver código» con botón de copiar, anatomía
  anotada, tabla de props de cinco filas con «Mostrar más» y navegación anterior / siguiente.
- **Fundamentos** (`#/fundamentos`): color, módulos, tipografía, forma, profundidad, espaciado,
  layout, breakpoints y movimiento.
- **Anatomía ligada al código:** las partes se declaran con un selector CSS y se posicionan
  midiendo el componente renderizado. Por debajo de 640px se sustituyen por marcadores numerados
  con leyenda.

**Identidad**

- Favicon con el isotipo e imagotipo en el nav, compuesto con los dos archivos de `assets/`.
  En teléfono se reduce al isotipo.
- **Dos tipografías a propósito:** la página usa **Poppins** y los componentes conservan
  **Roboto**, la del producto. La frontera la marca `preview.css` dentro de cada shadow root.
- El **degradado de marca** (`--grad-marca`) viste los banners, la pastilla activa del nav, el
  subrayado de la pestaña activa, el filete de la ficha y las barras de espaciado. Sobre él va un
  velo derivado de `--pf-hero-1`, porque el extremo cian da 1.9:1 con blanco y no pasa AA.

**Componentes documentados — 25 de 25**

Acciones: Botón · Centro de control ·
Formulario: Campo de texto · Select · Casilla de verificación · Interruptor · Toggle segmentado ·
Selector de fecha · Selector de periodo · Barra de filtros · Stepper de panel ·
Datos: Chip de estado · Barra de progreso · Tarjeta · Tabla ·
Navegación: Migas de pan · Pestañas de sub-filtro · Paginación ·
Retroalimentación: Tooltip · Toast · Aviso ·
Superposiciones: Diálogo de confirmación · Modal · Capa apilada · Panel lateral.

### Documentos de la carpeta

`INVENTARIO.md` (inventario, taxonomía y 22 observaciones sobre el repositorio) · `PLAN.md`
(decisiones de arquitectura) · `STATUS.md` (avance) · `README.md` (cómo abrirla y cómo agregar un
componente).
