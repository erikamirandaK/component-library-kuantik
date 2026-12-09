# Documento de versiones · Biblioteca de componentes Kuantik

Todas las actualizaciones de la biblioteca se registran aquí.
Formato: Keep a Changelog · Versionado: SemVer

> La **versión y la fecha de la última entrada** deben coincidir con las constantes `VERSION` y
> `FECHA` de `contenido/manifiesto.js`, que son las que muestra el texto secundario del listado.
> Procedimiento en [`README.md`](README.md) § «Publicar una versión».
>
> Criterio: **MAJOR** cuando cambia la estructura de la biblioteca o se elimina un componente ·
> **MINOR** al agregar componentes o secciones · **PATCH** al corregir textos, props o previews.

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
