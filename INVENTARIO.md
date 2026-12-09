# Inventario · Biblioteca de componentes Kuantik

> Resultado de las Fases 1 (recorrido del proyecto) y 2 (taxonomía).
> Fuente: repositorio `kuantik_prototipo` en **solo lectura**. Fecha del recorrido: **2026-10-14**.
> `git status` al inicio: **limpio** (rama `dev`, commit `ea7c254`).

---

## 0 · Ubicación y rutas

Las dos carpetas son **hermanas**, no anidadas:

```
Kuantik - Prototipos Code/
├── kuantik_prototipo/            ← repositorio (SOLO LECTURA)
│   ├── DESIGN.md
│   ├── css/{tokens,base,shell}.css · css/components/*.css
│   └── js/{core,components}/*.js · js/components/fichas/*.md
└── component-library-kuantik/    ← esta biblioteca
    └── index.html                → consume ../kuantik_prototipo/…
```

Ruta relativa desde `component-library-kuantik/index.html` hacia cualquier archivo del repo:
**`../kuantik_prototipo/<ruta>`**. La biblioteca **enlaza** ese CSS/JS, nunca lo copia.

---

## 1 · Fuentes de documentación previa encontradas

| Documento | Qué aporta |
|---|---|
| `DESIGN.md` | Design system narrado: paleta, tipografía, espaciado, radios, sombras, layout, do's & don'ts. **Declara que si difiere de `tokens.css`, gana `tokens.css`.** |
| `css/tokens.css` | **Autoridad real de los tokens** (475 líneas, comentadas decisión por decisión). |
| `js/components/LINEAMIENTOS.md` | Cómo se consumen y extienden los componentes; cánones ya cerrados. |
| `js/components/fichas/INDEX.md` + 40 fichas | Especificación y **estado aprobado** por componente (✅ aprobado · ⏳ pendiente de validación · 🟡 nuevo · ⚠ deuda · 🧊 congelado). |
| `docs/reglas-transversales.md` | Reglas R-0…R-17 (no-regresión, drawer-vs-modal, color por módulo, caché). |
| Comentarios de cabecera en cada `.css` y `.js` | Contrato, medidas de Figma y el porqué de cada desviación. |

**Consecuencia para esta biblioteca:** el inventario no inventa descripciones — las deriva de las fichas
y de los comentarios de cabecera. Donde no existía descripción de uso, se propone una marcada
`TODO: validar descripción` (lista completa en §6).

---

## 2 · Fundamentos extraídos

### 2.1 Color

Todos en `css/tokens.css` bajo `:root`. **Ningún hex vive fuera de ese archivo** (regla R-13).

**Marca** — `--color-primary` (= `--color-ultramar`) `#004d82` · `--color-primary-100` `#0b79aa` ·
`--color-ultramar-a12` `rgba(0,77,130,.12)` · `--color-menta` `#68d9b4` · `--color-logo` `#005abe` ·
degradados `--grad-isotipo`, `--grad-marca`.

**Neutrales** — `--color-blanco` `#ffffff` · `--color-superficie-50` `#f9fafb` ·
`--color-superficie` `#f3f4f6` · `--color-borde` `#e5e7eb` · `--color-borde-suave` `#e0e0e0` ·
`--color-texto` `#1e293b` · `--color-gris` `#747474` · `--color-gris-100` `#b9b9b9` ·
`--color-gris-suave` `#9ca3af` · `--color-gris-disabled` `#6a7280` · `--color-canvas` `#e9e9ea`.

**Escala de texto de la auditoría 2026-10-12** — `--color-texto-fuerte` `#000000` ·
`--color-texto-label` `#6b7280` · `--color-texto-sec` `#4b5563` · `--color-texto-proc` `#374151` ·
`--color-texto-kpi` `#1f2937` · `--color-borde-check` `#9ca3af` · `--color-dot-off` `#d1d5db`.

**Estado** — `--color-rojo` `#da4652` (+ `-a08/-a10/-a12`, `-50/-100/-200`) ·
`--color-verde` `#00ba91` (+ `-50/-100/-200`) · `--color-naranja-300` `#f09e48` (+ `-100/-200/-400`) ·
`--color-amarillo-50/-100/-400` · `--color-gris-disabled` · `--color-focus-ring` `#1c64f2`.

**Módulo** — resuelto por `body[data-module]`, nunca codificado por el componente (R-3):

| Módulo | `--accent` | `--accent-100` | `--accent-tabla` | `--accent-tabla-fg` |
|---|---|---|---|---|
| home · directorio · tablero | `#004d82` | `#c6e3f7` | `#0b79aa` | blanco |
| datahub | `#004d82` | `#c6e3f7` | `#004d82` | blanco |
| fiscal | `#0093e5` | `#c6e3f7` | `#0093e5` | texto · `--accent-thead` `#c6e3f7` |
| clientes | `#00ba91` | `#c8ebe4` | `#00ba91` | texto |
| proveedores | `#4393b0` | `#c2ddea` | `#4393b0` | texto |
| empleados | `#f6ce24` | `#fcf0b7` | `#fcf0b7` | texto |

**Familia `--pf-*`** (≈90 tokens): paleta exclusiva de Home › Mi empresa. Documentada en Fundamentos
como grupo aparte y marcada «ámbito de una sola vista».

### 2.2 Tipografía

Familia **única: Roboto** (`--font-sans`), cargada por CDN de Google Fonts con pesos 300/400/500/700.

| Token | Tamaño | Interlineado |
|---|---|---|
| `--text-xxs` | 10px | `--leading-xxs` 12px |
| `--text-xs` | 12px | `--leading-xs` 16px |
| `--text-sm` | 14px | `--leading-sm` 20px ← **texto por defecto de UI** |
| `--text-base` | 16px | `--leading-base` 24px |
| `--text-lg` | 18px | `--leading-lg` 28px |
| `--text-2xl` | 22px | `--leading-2xl` 28px |

Pesos: `--font-light` 300 · `--font-regular` 400 · `--font-medium` 500 · `--font-bold` 700.

### 2.3 Espaciado · Radios · Sombras

Espaciado base 4px: `--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 20 · `-6` 24 · `-8` 32 · `-10` 40.

Radios: `--radius-sm` 4 · `--radius-md` 8 · `--radius-lg` 16 · `--radius-full` 9999 ·
**`--radius-6` 6** y **`--radius-xl` 12** (reintroducidos en la auditoría 2026-10-12 — ver Observación O-2).

Sombras: `--shadow-sm` · `--shadow-md` · `--shadow-oscuro` · `--shadow-float` · `--shadow-panel` ·
`--shadow-tab` · `--shadow-tw-sm` · `--shadow-kpi` · direccionales `--shadow-lado-izq/-der`,
`--shadow-arriba`, `--shadow-abajo`.

Backdrops: `--backdrop-panel` · `--backdrop-suave` · `--backdrop-modal`.

### 2.4 Movimiento

`--ease` `cubic-bezier(.22,.61,.36,1)` · `--ease-pop` `cubic-bezier(.34,1.56,.64,1)` ·
`--transition-colors`. 18 bloques `@media (prefers-reduced-motion: reduce)` en el CSS.

### 2.5 Layout y breakpoints

`--sidebar-w` 240 · `--sidebar-w-collapsed` 80 · `--tab-h` 30 · **`--app-min-w` 1440** (piso del
layout) · `--panel-gutter` · `--cc-out` 0 · `--input-h` 30 · `--input-font` 16.

Breakpoints **realmente usados** en `css/`: `1500` ×1 · `1280` ×4 · `1200` ×1 · **`1100` ×10** ·
`960` ×1 · `900` ×4 · `720` ×1 · **`760` ×14** · `600` ×1. Los dos de referencia que declara
DESIGN.md (**1100** y **760**) son, efectivamente, los dominantes.

---

## 3 · Tabla de componentes

Leyenda de estado (de `fichas/INDEX.md`): ✅ aprobado · ⏳ pendiente de validación · 🟡 nuevo ·
⚠ deuda inventariada · 🧊 congelado.

| # | Nombre canónico | Clase raíz / API | Archivos fuente | Variantes · Tamaños | Estados | Ficha previa |
|---|---|---|---|---|---|---|
| 1 | **Botón** | `.kt-btn` | `css/components/kit.css` | `--acento` `--ghost` `--gris` `--menta` `--mint` `--mod` `--rojo` `--tonal` · alto fijo 30px | `:hover` `:disabled` `:focus-visible` `[aria-busy="true"]` | `kit-filtros.md` ✅ |
| 2 | **Centro de control** | `.floating-actions` / `.fab` · `KTPastilla.montar/html/fabsHTML` | `js/components/pastilla.js` · `css/shell.css` · `drawer.css` | — | `.fab:hover` (expande label) · `.is-drawer-active` · `.is-flow-active` · `[hidden]` | `centro-de-control.md` ✅ |
| 3 | **Campo de texto** | `.kt-input` + `.kt-input-wrap` · `KTInput` | `kit.css` · `js/components/input-clear.js` | `.kt-input-wrap.has-value` (botón borrar) · `data-validate="rfc"` · `.kt-input--busq` (164px, en `kit.css` desde el 2026-12-09) | `:focus` `.is-error` `+ .kt-help--error` `aria-invalid` `aria-describedby` | `kit-filtros.md` ✅ |
| 4 | **Select** | `.kt-select` | `kit.css` | — | `:focus` nativo | `kit-filtros.md` ✅ |
| 5 | **Casilla de verificación** | `.krow-check` · `.kex-check` | `css/components/checkbox.css` | variante `thead-mod` (sobre header teñido) · 20×20 | `:checked` `:hover` `:focus-visible` `:disabled` | `checkbox.md` ✅ |
| 6 | **Interruptor** | `.kswitch` · `KTSwitch.attach/html/set` | `switch.css` + `js/components/switch.js` | `.kswitch-fila` (con rótulo) · 48×24 | `aria-checked` `:focus-visible` `:disabled` | `switch.md` ✅ ⚠ |
| 7 | **Toggle segmentado** | `.kt-toggle` / `.kt-toggle__opt` · `KT.util.toggle` | `kit.css` · `js/core/util.js` | columnas iguales · alto 30px | `.is-active` | `kit-filtros.md` ✅ |
| 8 | **Selector de fecha** | `.dp` · `KTDp.attach/setMode/setDate` | `js/components/datepicker.js` · `kit.css` | `data-mode="month\|year\|day\|rango"` | `.dp-cell.is-selected` `.is-rango` `:disabled` · evento `dp:change` | `datepicker.md` ✅ |
| 9 | **Selector de periodo** | `.dp--periodo` / `.dpp__*` · `KTDpPeriodo` | `js/components/datepicker-periodo.js` · `kit.css` | modos Meses \| Días | `.is-ini` `.is-fin` `.is-mid` `.is-sel` `:disabled` | — (auditoría 2026-10-12) 🟡 |
| 10 | **Barra de filtros** | `.kt-filtros` / `.kt-campo` / `.kt-label` | `kit.css` | `.kt-campo--detalle` (empuja a la derecha) · `.kt-label b` (obligatorio) | `.kt-campo[hidden]` | `kit-filtros.md` ✅ |
| 11 | **Tarjeta** | `.kcard` | `css/components/card.css` | 3 familias de padding (a sangre · canónico · densa) · indicador `.vgd-kpi` completo (`.vgd-kpis[data-cols]`, `h3`, `.v`, `.desglose`, `.hz-info`) y tarjeta con cabecera `.cbi-kpi` (`__head`, `__body`, `__body--filas`, `.cbi-kpis`), en `card.css` desde el 2026-12-09 | `:hover` `:focus-visible` (en las variantes-botón) | `card.md` ✅ ⚠ |
| 12 | **Chip de estado** | `.chip` (+ `.chip-er`) | `css/components/chip.css` | `--punto` `--verde` `--amarillo` `--rojo` `--azul` · `.chip-er--r` | no interactivo | `chip.md` ✅ |
| 13 | **Barra de progreso** | `.k-progress` | `progress.css` | tinte por `--kp-fill` · alto 20px, máx 220px | — | `progress.md` ✅ |
| 14 | **Tabla** | `.kt-tabla` / `.tabla-k` · `KTTabla.mount` | `js/components/tabla.js` + `tabla.css` + `card.css` | `thead: "col"\|"gris"\|"mod"` · `kt-densa` · `layout:"flex"` · `expandible` (nido `.tk-nest`, + `--campos`) | orden (`sort`) · paginación · `checkbox` · `tr.is-exp` · `td.kt-vacio` · `onCheck` | `tabla.md` ✅ · `tabla-desplegable.md` ✅ |
| 15 | **Migas de pan** | `.breadcrumbs` / `.crumb` · `KT.util.crumbs` | `css/shell.css` · `js/core/util.js` | con pin de favoritos (`.crumb-wrap`) | `.crumb.is-active` `aria-current="page"` `:hover` | `breadcrumbs.md` ✅ |
| 16 | **Pestañas de sub-filtro** | `.ktabs` / `.ktab` · `KT.crumbtabs` | `crumbtabs.css` + `js/components/crumbtabs.js` | `ico` · `img` · conteo `(n)` | `.is-active` `aria-selected` `:hover` | `crumbtabs.md` ✅ |
| 17 | **Paginación** | `.pagination` · `KTExtra.paginacion` | `css/shell.css` · `js/components/kt-extra.js` | — | `.page-input` editable · oculta con 1 página | `paginacion.md` ✅ ⚠ |
| 18 | **Aviso** | `.kaviso` | `aviso.css` | `.kaviso__accion` (botón opcional) | persistente, no se cierra solo | `aviso.md` ✅ |
| 19 | **Toast** | `#toast` · `KT.toast` | `base.css` · `js/core/icons.js` | simple · `.is-rich` · `.is-success` | `.is-visible` · auto-cierre 2200ms | `toast.md` ✅ |
| 20 | **Tooltip** | `.ktip` · `data-tip` | `css/shell.css` · `js/core/tooltip.js` | `data-tip-always` (siempre) vs solo-si-truncado | `.visible` `.ktip--below` · no se instala en táctil | `tooltip.md` ✅ |
| 21 | **Modal** | `.kmodal` · `KTModal.open/close` | `js/components/modal.js` + `modal.css` | `width` · `desnudo` · `apilar` · `footRight` | `.open` · ESC · clic fuera · `fab.is-flow-active` | `modal.md` ✅ |
| 22 | **Diálogo de confirmación** | `.kdialog` · `KTModal.dialog` · `KTModal.descarga` (2026-12-09) | `modal.js` + `modal.css` (+ `docs.css` para el acuse `.kdoc-res`) | `tono: "rojo"` (`.kd-ico--warn`) · `icon` · preajuste `descarga({ archivo \| texto })` | `autoClose` 2200ms (desactivable) | `modal.md` ✅ |
| 23 | **Panel lateral** | `.kdrawer` · `KTDrawer.open/close` | `js/components/drawer.js` + `drawer.css` | `width` (def. 750px) · `icon` · `foot` | `.open` · ESC · clic fuera · chevron en el CC · `body.drawer-abierto` | `drawer.md` ✅ |
| 24 | **Capa apilada** | `KTCapa.abrir` (piel `.kmodal*`) | `js/components/capa.js` | `title` opcional · `z` 125/126 · `clase` | ESC en fase de captura · `onCerrar` | `capa.md` ⏳ |
| 25 | **Stepper de panel** | `.kds` / `.kds-row` · `KTStepper.pasos` | `js/components/stepper.js` + `drawer.css` | `editar` (lápiz) · `oculto` · `clase` · `gap` · `correosHTML` | `.kds-num.is-done` · `[hidden]` colapsa el paso | `stepper-drawer.md` ✅ ⚠ |
| 26 | **Franjas de resultados** | `.fp-strips` · `.fp-strip` · `.fp-res-strip` | `css/components/franjas.css` (2026-12-09; antes `css/views/fiscal.css`) | dos franjas en los extremos · una sola a la derecha | — | `franjas.md` ✅ |
| 27 | **Título y leyenda de gráfica** | `.ws-chart-tit` · `.ws-chart-leyenda` (+ `.dot`) | `css/components/grafica.css` (2026-12-09; antes `css/views/home.css`) | título con ⓘ (`.hz-info`) | leyenda cableada por `KT.util.bindLegend` | `grafica.md` ✅ |

### 3.1 Dependencias entre componentes

```
Modal ─────────┬─► Botón (pie)          Panel lateral ─┬─► Centro de control (chevron + fab activo)
               └─► Diálogo (variante)                  ├─► Stepper de panel
Capa apilada ──┴─► piel de Modal                       ├─► Botón · Campo de texto · Aviso
Tabla ─────────┬─► Casilla · Tooltip · Paginación      └─► Tabla
               ├─► Tarjeta (piel de fila)       Stepper de panel ─► Campo de texto · Botón · Chip
               └─► Chip · Barra de progreso      Barra de filtros ─► Campo · Select · Toggle · Fecha · Botón
Migas de pan ──► Favoritos (pin)                 Pestañas sub-filtro ─► (independiente)
```

### 3.2 Dependencias externas del prototipo

| Dependencia | Versión fijada | Usada por |
|---|---|---|
| Lucide (CDN unpkg) | `1.31.0` | Todos los `data-lucide` — `KT.icons()` |
| Chart.js (CDN jsdelivr) | `4.4.1` | Gráficas (`KT.util.mkChart`) — fuera del alcance de esta biblioteca |
| Google Fonts · Roboto | 300/400/500/700 | Tipografía de toda la plataforma |

---

## 4 · Taxonomía propuesta (Fase 2)

**Decisión de idioma:** nombres y categorías **en español**, para no romper con `DESIGN.md`,
las fichas y el propio CSS. Los equivalentes en inglés viajan como **alias de búsqueda**.

### 4.1 Categorías, orden y contenido

Orden de categorías: de lo más elemental a lo más compuesto. Dentro de cada una, igual.

| Orden | Categoría | n | Componentes (en orden) |
|---|---|---|---|
| 1 | **Acciones** | 2 | Botón · Centro de control |
| 2 | **Formulario** | 9 | Campo de texto · Select · Casilla de verificación · Interruptor · Toggle segmentado · Selector de fecha · Selector de periodo · Barra de filtros · Stepper de panel |
| 3 | **Datos** | 6 | Chip de estado · Barra de progreso · Tarjeta · Tabla · Franjas de resultados · Título y leyenda de gráfica (las dos últimas desde la 1.1.0) |
| 4 | **Navegación** | 3 | Migas de pan · Pestañas de sub-filtro · Paginación |
| 5 | **Retroalimentación** | 3 | Tooltip · Toast · Aviso |
| 6 | **Superposiciones** | 4 | Diálogo de confirmación · Modal · Capa apilada · Panel lateral |
| | **Total** | **25** | |

**Confirmado el 2026-10-14 · la biblioteca documenta COMPONENTES, no flujos.**

- No hay categoría «Flujos». *Stepper de panel* cierra **Formulario**, que es donde encaja: es el
  andamiaje de un formulario de varios pasos, no una superposición.
- Un flujo que necesita varios componentes **no abre ficha propia**. La v2.0.0 retiró la sección
  «Agrupaciones» de la ficha a petición de Erika, así que hoy esa relación vive solo aquí, en el
  inventario (§3.1 Dependencias entre componentes).
- Un componente tiene ficha propia **cuando se usa de forma principal**, no secundaria. Aplicado a
  los cuatro casos dudosos: *Diálogo de confirmación* (se invoca solo y es la superficie principal
  mientras vive) ✅ propio · *Capa apilada* (API y z-index propios) ✅ propio · *Selector de periodo*
  (archivo, API y markup distintos de `KTDp`) ✅ propio · *Tabla desplegable* ❌ no: no existe sin la
  tabla, va como variante y como parte de su anatomía.

### 4.2 Nomenclatura canónica y equivalencias

Casos donde el código tiene **más de un nombre** para la misma cosa:

| Nombre canónico propuesto | Equivalencias encontradas en el código | Nota |
|---|---|---|
| **Aviso** | `.kaviso` (código) · «Toast» (Figma) · `.kds-info` (drawer) · `.fbi-info` (fiscal) | Figma lo llama Toast, pero ese nombre ya es del transitorio. Las dos últimas son pieles hermanas **congeladas**. |
| **Toast** | `#toast` · `KT.toast` | El transitorio. |
| **Casilla de verificación** | `.krow-check` · `.kex-check` | Unificados el 2026-08-15; misma implementación. |
| **Interruptor** | `.kswitch` (canon) · `.fw-switch` · `.eje-switch` | Las dos últimas son deuda declarada, migran al tocar su vista. |
| **Tabla** | `KTTabla` · `.kt-tabla` (componente) · `.tabla-k` (piel) | Tres nombres, una implementación (R-4). |
| **Centro de control** | `.floating-actions` · `.fab` · `KTPastilla` · «pastilla» | Un solo generador desde la Fase 2b. |
| **Pestañas de sub-filtro** | `.ktabs`/`.ktab` · `KT.crumbtabs` · «Breadcrumbs-tab» · «folder» | No sustituye a las pestañas del topbar (R-5). |
| **Migas de pan** | `.breadcrumbs`/`.crumb` · `KT.util.crumbs` | Vistas hermanas, no jerarquía. |
| **Chip de estado** | `.chip` (base) + 11 familias heredadas | Ver O-5. |

### 4.3 Alias de búsqueda

| Componente | Alias |
|---|---|
| Botón | botón · button · CTA · acción |
| Centro de control | pastilla · fab · floating actions · acciones flotantes |
| Campo de texto | input · text field · entrada · caja de texto |
| Select | lista desplegable · dropdown · combo · selector |
| Casilla de verificación | checkbox · casilla · check · marcar |
| Interruptor | switch · toggle · on/off · palanca |
| Toggle segmentado | segmented control · mensual/anual · grupo de botones |
| Selector de fecha | datepicker · calendario · fecha · periodo |
| Selector de periodo | date range · rango · periodo · de–a |
| Barra de filtros | filters · criteria bar · búsqueda · campos |
| Chip de estado | chip · badge · pastilla de estado · tag · etiqueta |
| Barra de progreso | progress · porcentaje · avance · barra |
| Tarjeta | card · kcard · panel · ficha |
| Tabla | table · listado · grid · datos · filas |
| Migas de pan | breadcrumbs · ruta · navegación · miga |
| Pestañas de sub-filtro | tabs · pestañas · crumbtabs · folder |
| Paginación | pagination · páginas · paginador · pager |
| Tooltip | globo · ayuda · hint · data-tip |
| Toast | notificación · snackbar · confirmación · mensaje |
| Aviso | banner · alert · nota · info |
| Diálogo de confirmación | dialog · confirmación · acuse · alerta |
| Modal | modal · ventana · popup · diálogo |
| Capa apilada | layer · capa · overlay · diálogo anidado |
| Panel lateral | drawer · panel · lateral · sidepanel |
| Stepper de panel | stepper · pasos · wizard · asistente |

### 4.4 Qué queda FUERA de la v1 (y por qué)

No son componentes de design system sino **funcionalidades compuestas** con ficha propia, dueñas de
su vista y de su dataset. Se registran aquí para que la exclusión sea explícita, no un olvido:

`KTDocs` (gestor documental) · Expedientes (`Mi`/`RFC`/`UUID`) · `KTGrafo` · `KTPerfilPublico` ·
`KTPerfilCumplimiento` · `KTPerfilOperacion` · `KTPerfilEmpresa` · `KTSolicitudes` ·
`KTConversacion` · `KTEmisionRetenciones` · `KTCuenta` · popups del shell (`KTAtajos`,
`KTTutoriales`, `KTBuscador`, `KTBuzon`) · `KTBancos`/`KTDrawers` (catálogos de contenido) ·
`KTVigencia` · `KTPickRFC` · `KTListasNegras` · Shell y navegación · REPSE (portado).

**Son 18 candidatos para una v1.1** si decides que la biblioteca también documente el nivel «feature».

---

## 5 · Observaciones

> Hallazgos del recorrido y de la construcción. **Ninguno se corrigió** — el repositorio quedó intacto.
> Varios ya están anotados por el propio proyecto; se marcan como *(ya declarado)*.

**Contradicciones entre documentos**

- ~~**O-1 · `--color-clientes`.**~~ **Resuelta el 2026-10-14.** `DESIGN.md` declaraba `#00b894`
  mientras `tokens.css` ya resolvía `var(--color-verde)` = `#00ba91`. El documento se actualizó en
  los dos sitios y además explica el porqué (la auditoría unificó el `main` de Clientes con el color
  de éxito).
- ~~**O-2 · Escala de radios.**~~ **Resuelta el 2026-10-14.** `DESIGN.md` afirmaba 4 pasos;
  `tokens.css` declaraba 6. El documento ahora lista los seis (`sm` · `6` · `md` · `xl` · `lg` ·
  `full`) y aclara que `--radius-6` y `--radius-xl` existen para calzar con componentes ya alineados
  a la referencia, no para elegir libremente en trabajo nuevo.
  ↳ **Resto pendiente (menor):** el bloque «Quick Start» de `DESIGN.md` sigue listando solo
  `sm/md/lg/full`. La tabla de arriba manda, pero quien copie el bloque se lleva la escala corta.
- **O-3 · `--color-error` vs `--color-rojo`.** Conviven `#dc2626` y `#da4652` *(ya declarado con ⚠ en
  tokens.css y en DESIGN.md)*. `--color-error` tiene un solo consumidor (`KTCuenta`).
- **O-4 · `--color-ultramar-100` `#065e8e`.** `tokens.css` anota que «en el DS este hex es el 200,
  no el 100» *(ya declarado)*.

**Duplicados / deuda de componentes**

- **O-5 · Chips.** Junto a la base `.chip` conviven **11 familias heredadas** (`.km-estado`,
  `.bcf-chip`, `.erp-carga`, `.erp-estado`, `.kdoc-tag`, `.kdoc-est`, `.kex-chip`,
  `.kexr-chip-origen`, `.kmi-chip-wf`, `.cred-pill`, `.ph-chip`) *(ya declarado: congeladas, migran
  al tocar su vista)*.
- **O-6 · Interruptores.** `.kswitch` es el canon, pero siguen vivos `.fw-switch` (38×20) y
  `.eje-switch` *(ya declarado)*.
- **O-7 · Aviso.** Tres pieles del mismo componente de Figma: `.kaviso`, `.kds-info`, `.fbi-info`
  *(ya declarado)*.
- **O-8 · Steppers.** La ficha anota «⚠ 3 steppers»: `.kds-*` (canon), `.kdz-*` y `.krp-*`
  *(ya declarado)*.
- **O-9 · Paginación.** Marcada ⚠ «lógica fragmentada»: la piel es común pero cada vista implementa
  su propio cálculo; `KTExtra.paginacion` es el generador nuevo y aún no lo usan todas
  *(ya declarado)*.

**Valores fuera de token**

- **O-10 · Radios literales en el datepicker.** `.dp__pop` `10px` · `.dp-cell--month` `12px` ·
  `.dpp__meses` `10px` · `.dpp__cel.is-ini/.is-fin` `12px` · `.dp__badge` sin token para `13px` de
  fuente. No salen de la escala declarada.
- **O-11 · `rgba()` literales.** `.kt-input.is-error` → `rgba(218,70,82,.2)` ·
  `.dp-cell.is-selected` y `.dpp__anio.is-sel` → `rgba(0,77,130,.5)` ·
  `.dpp__cel.is-mid` → `rgba(11,121,170,.314)` · `.erp-carga__lbl` → `rgba(0,0,0,.25)` ·
  `.erp-estado .dot` → `rgba(0,0,0,.05)`. Existen familias de translúcidos (`--color-rojo-a08/a10/a12`,
  `--color-ultramar-a12`) que cubren el patrón, pero estos cinco no se migraron.
- **O-12 · `.ktip` line-height `1.4`** — el propio comentario dice «valor medido, no hay token
  equivalente» *(ya declarado)*.

**Dependencias no declaradas**

- **O-13 · `.kt-btn--mod` consume `--exp`**, una variable que **no existe en `tokens.css`**: la
  estampa el host del Expediente RFC. Fuera de ese contexto la variante se queda sin fondo.
- **O-14 · `.page-input` consume `--col`**, que estampa `KTTabla`. Fuera de una tabla cae a
  `--color-primary` (fallback correcto, pero la dependencia no está documentada).
- **O-22 · `KTTabla` depende de la hoja de una VISTA.** La piel base de `.tabla-k` —fuente, padding
  de celda, `border-spacing`, `text-align`— no vive en `css/components/`, sino en
  **`css/views/datahub.css`** (líneas 191-258). El propio `tabla.js` lo declara en su cabecera, así
  que no está oculto, pero significa que un componente compartido no puede montarse sin cargar la
  hoja de Data Hub. Es lo contrario de lo que pide R-16 para las vistas.
  *(Encontrada al construir el preview de Tabla: sin esa hoja, la tabla se renderiza sin su piel.)*

**Comportamiento / accesibilidad**

- **O-15 · Hover del botón inconsistente por variante.** El base aclara a `--color-primary-hover`;
  `--rojo/--acento/--gris/--menta/--mod` usan `filter: brightness(.94)`; `--mint` aclara a
  `--color-verde-100`; `--ghost` tiñe el fondo; `--tonal` **no cambia nada en hover**
  *(parcialmente declarado en los comentarios)*.
- **O-16 · Botón de borrar del campo de texto.** Es un `<span role="button">` con `tabIndex = -1` y
  sin devolver el foco — réplica deliberada de la referencia, con interruptores `REFOCUS` y
  `TABBABLE` listos para activarse *(ya declarado)*. Hoy **no es alcanzable por teclado**.
- **O-17 · Tooltip no se instala en táctil.** `js/core/tooltip.js` retorna en seco si
  `(hover: none)`. Los controles que solo se explican con `data-tip-always` (íconos de fila del
  centro de control, acciones de tabla) quedan **sin etiqueta accesible visible** en táctil; el
  `aria-label` sí está.
- **O-18 · `base.css` fija `body { overflow-y: hidden }`.** Es correcto para el shell de la
  plataforma, pero significa que **el CSS del proyecto no se puede cargar a nivel de documento** en
  una página de documentación sin perder el scroll vertical. Es la razón técnica por la que esta
  biblioteca aísla cada preview (ver `PLAN.md` §3).

**Marcas «No verificado» que dejó el propio proyecto**

- **O-19 ·** `KTExtra.paginacion`: «el orden exacto de los extremos con más de 3 páginas … es No
  verificado».
- **O-20 ·** `.dp--periodo .dp__value--abierto`: «color No verificado».
- **O-21 ·** Ficha `emision-retenciones.md`: «⚠ 2 colores estimados, sin muestrear».

---

## 6 · `TODO: validar descripción`

Componentes cuya **descripción de uso** (1–2 líneas para la ficha de la biblioteca) se propone aquí
porque no existía redactada en el repositorio. El contrato técnico sí sale del código; lo que falta
validar es el **texto**.

| # | Componente | Por qué |
|---|---|---|
| 1 | Select | `kit-filtros.md` lo agrupa con los inputs; no tiene párrafo propio. |
| 2 | Selector de periodo | Nació en la auditoría 2026-10-12 y **no tiene ficha**. |
| 3 | Barra de filtros | Documentada como «kit», sin descripción de cuándo usarla. |
| 4 | Capa apilada | La ficha explica *por qué existe*, no *cuándo elegirla* frente a Modal. |
| 5 | Toggle segmentado | Descrito por su caso de origen (Mensual/Anual), no en general. |
| 6 | Barra de progreso | La ficha documenta la técnica invertida, no el criterio de uso. |
| 7 | ~~Franjas de resultados~~ | **Resuelta el 2026-12-09:** OK R-0 de Erika a la ficha `franjas.md`, que trae la descripción de uso (de `LINEAMIENTOS.md` § 11). |
| 8 | ~~Título y leyenda de gráfica~~ | **Resuelta el 2026-12-09:** OK R-0 de Erika a la ficha `grafica.md` (descripción de `LINEAMIENTOS.md` § 7). |

---

## 7 · Verificación de no-modificación

| Momento | `git status` |
|---|---|
| Inicio del recorrido | limpio (`dev`, `ea7c254`) |
| Cierre de Fases 1-2 | limpio |
| Pilotos de la Fase 4 | limpio |
| Cierre de la 1.0.0 · 25 componentes | limpio |
| 1.1.0 · sincronización con la auditoría de patrones (2026-12-09) | limpio salvo el trabajo sin commit de otras sesiones; la biblioteca solo leyó `dev` en `73c0dc0` |

Todo lo producido vive en `component-library-kuantik/`, carpeta **hermana** del repositorio.
