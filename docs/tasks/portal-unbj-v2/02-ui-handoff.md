# Portal UNBJ v2 · Handoff técnico de interfaz

**Diseño aprobado para implementación local.** Este documento cubre los bloques 1–7 del [encargo](handoff.md). El plan técnico requiere aprobación antes de tocar la aplicación. La primera revisión visual abarca Inicio completo, con estados y movimiento, antes de abordar las páginas internas. Los datos de muestra y la publicación quedan fuera de esa aprobación.

**Fuente de diseño** · Abrir por MCP de Pencil `/Users/raulcanul/Documents/Dev/unbj-page/unbj-page.pen`. Conservar [unbj-page.pen](../../../unbj-page.pen) y [unbj-page-assets/](../../../unbj-page-assets/) juntos en la raíz. Para archivos de imagen, las rutas cortas de este documento parten de [unbj-page-assets/portal/](../../../unbj-page-assets/portal/). No mover ni sobrescribir los originales.

**Lectura** · [Producto](../../../PRODUCT.md) · [Marca](../../../unbj-page.marca.md) · [Estado de diseño](../../../unbj-page.diseno-estado.md) · [Guía v2](../../portal-unbj/v2/README.md) · [Fuentes, enlaces y permisos](../../portal-unbj/README.md#origen-del-contenido). Prevalecen 04–06 para composición y comportamiento. 03 aporta las bases todavía en uso. 01–02 son históricas. Las ternas siguen **escritorio / tablet / móvil** (1440 / 834 / 390 px). Las medidas indican referencias de comparación, en px salvo indicación expresa.

## Índice de vistas y estados por bloque

### 04 · Portal UNBJ v2 · `YqKc9`

| Bloque y ruta prevista | 1440 | 834 | 390 |
|---|---|---|---|
| 2 · `/` | [`df5Di`](../../portal-unbj/v2/df5Di.png) | [`ygCB6`](../../portal-unbj/v2/ygCB6.png) | [`Y0zLh`](../../portal-unbj/v2/Y0zLh.png) |
| 3 · `/conocenos/` y `#federaciones` | `KZxic` | `UGySH` | `GuVn4` |
| 4 · `/calendario/?vista=mes` | `aG7C8` | `K4UFM4` | `ro7TH` |
| 4 · `/calendario/?vista=lista` | `YxG44` | `fGsC8` | `KrHgC` |
| 5 · `/campanas/` | `xZ347` | `Q2flU` | `iwCGl` |
| 5 · `/campanas/eterno-2026/` | `LjiJe` | `qkuMt` | `RhsIT` |
| 5 · `/campanas/oracion-y-ayuno-2026/` | `i3JLk` | `T4s4Q` | `c0koQU` |
| 6 · `/404.html` | `ehFJE` | `ufzVM` | `r8RCe` |

### 05 · Interacciones v2 · `kDCT3`

Los tableros muestran cambios dentro de las rutas. Algunos reúnen varias alternativas para comparar. Implementar solo el estado aplicable en cada momento.

| Bloque y estado | 1440 | 834 | 390 |
|---|---|---|---|
| 2 · Menú abierto | `NYrhq` | `P7lOl` | `a63eD` |
| 2 · Plataformas, Galería y CONAJEBA | `l7Wcv` | `m11zQ` | `at610` |
| 3 · Listado por estado | `C8S1jD` | `Y7Inw` | `Lcdk0` |
| 4 · Filtros abiertos | `FUIak` | `EdQ0U` | `vLR5b` |
| 4 · Resultado filtrado | `kFVHG` | `ASPXA` | `J0fkK` |
| 4 · Detalle de actividad | `SrgCe` | `U58cI` | `PMYFM` |
| 2 y 5 · Campaña activa de ejemplo | `VXsZC` | `T0lcgn` | `kmQjg` |
| 5 · Video 19 seleccionado | `n33Gr` | `U2uC8` | `W5LqW` |
| 2–5 · Carga, vacíos, importación y errores | `vx8ar` | `pUGun` | `O1FGLZ` |

## Bloque 1 · Fundaciones y componentes

### Variables exactas

`GetVariables()` devuelve 31 variables compartidas, sin ejes de tema. Conservar mayúsculas, guiones y valores al trasladar a CSS. Las unidades de los números se asignan según su uso. Los demás tamaños, grosores y colores de este documento son lecturas de capas o indicaciones de las guías.

| Variables de color | Valores respectivos | Uso |
|---|---|---|
| `hueso`, `tinta` | `#E9E7E1`, `#1C1C1C` | Lienzo cálido y texto principal. Invertir en pie y bandas oscuras. |
| `blanco`, `niebla` | `#FFFFFF`, `#F7F6F3` | Campos, impresión fotográfica y texto inverso. Niebla en agenda, lectura, fichas y diálogos. |
| `secundario`, `linea` | `#575652`, `#CAC9C2` | Metadatos y divisores de 1 px. |
| `oro`, `terracota` | `#DA8842`, `#D85446` | Naranja de acciones, archivo, canal y selección con tinta encima. Terracota en el corazón, evitarla como fondo de texto normal. |
| `naranjaTexto`, `naranjaSuave` | `#984709`, `#FAE5CF` | Fecha, enlaces e iconos sobre claro. Superficie de selección, filtros y Galería. |
| `v2-activo`, `v2-papel`, `v2-borde` | `#783809`, `#F9F5EF`, `#A59C90` | Activo y foco, Campus, divisiones decorativas de plataformas. |
| `error`, `exito` | `#952D25`, `#21573C` | Semánticos disponibles. Acompañar de texto. |
| `azul`, `azulActivo`, `claro` | `#2530C1`, `#172188`, `#DDE0F9` | Heredados. Reservar el azul al arte original, fuera del acento de UI. |

| Variables de cadena o número | Valores respectivos | Aplicación |
|---|---|---|
| `texto` | `DM Sans` | Sustituye Satoshi en navegación, lectura, controles y titulares fuertes. |
| `enfasis` | `Newsreader` | Sustituye Self Modern Italic. Cursiva 400 en citas, fechas expresivas y títulos de serie. |
| `titular` | `Bodoni Moda` | Sustituye Erstoria en títulos editoriales, p. ej. CONAJEBA 500. |
| `paso`, `margenD`, `margenT`, `margenM` | `8`, `80`, `40`, `20` | Ritmo y márgenes laterales de referencia. |
| `control`, `toque` | `48`, `44` | Altura nominal y área táctil de referencia. Respetar las variantes de 46 y 50 medidas. |
| `rFoto`, `rAccion` | `12`, `100` | Radios de foto institucional y píldora. |
| `v2-pausa`, `v2-entrada` | `70`, `500` | Desfase y duración de fotos en ms. |

En las tablas, **D** indica DM Sans, **N** Newsreader Italic y **B** Bodoni Moda. Usar las sustitutas del lienzo mientras falten archivos y licencias web de marca. Palmore permanece trazada en el SVG. Volver a medir anchos, pesos intermedios, altura de línea y cortes con cualquier cambio de fuente. En Inicio, los H2 fuertes suelen llevar peso 900, interlínea 1.08 y espaciado de letras −0.045 em. La lectura usa 500 e interlínea 1.32–1.4. Reservar 12–13 px para metadatos. Mínimo de texto editable observado en 04 y 05, 12 px.

### 03 · Sistema UNBJ · `j1KIFD`

Guías `F2iOt` (fundaciones), `Nfrkr` (acciones), `X9EZn` (responsive) y `vyKJN` (consulta). La página contiene 20 componentes contando los anidados. Esta distinción evita reconstruir una variante que ya cambió en v2.

| Pieza | ID o terna | Relación con v2 |
|---|---|---|
| Acción principal | `N47FlL` | Base de CTA con cambios de color, texto, ancho e icono. |
| Búsqueda y selector | `O8Hjq0`, `UahyA` | Directorio, calendario y filtros. |
| Cabecera | `lsu9B` / `GIxXI` / `k5kae6` | Inicio y 404. Las activas de 06 anidan `lsu9B`. Tablet y móvil mantienen base compacta. |
| Mensaje | `Fz4vt` / `zHsCr` / `BVFKo` | Ocho instancias por tablero de recuperación. |
| Fila de lista y enlace de archivo | `k9OUh`, `Krv42` | Patrones de consulta. Sin referencia directa en 04–05. |
| Pie histórico | `KIKHq` / `pEmsI` / `XRoXN` | Usar la firma de 06. |
| Tarjetas históricas de octubre y enero | `OnrLy` / `wGf1G` / `r6Fhk` y `YD58h` / `ITD5w` / `U6idEy` | Usar Biblioteca de 06. |

### 06 · Sistema y movimiento v2 · `doE42`

| Bloque y componente | 1440 | 834 | 390 |
|---|---|---|---|
| 2–5 · Navegación activa de Conócenos, Calendario, Campañas, Plataformas, en orden | `TmnMK`, `EhNTj`, `l34fs`, `VWiux` | `GIxXI` + menú | `k5kae6` + menú |
| 2–6 · Firma del pie | `N4Yxs` | `k2YX2R` | `zzlbc` |
| 2 · Agenda, taller | `EQa3i` | `DDEXH` | `Kztvg` |
| 2 · Agenda, encuentro | `y4lma` | `T0Nk23` | `PCNfY` |
| 2 · Agenda, congreso | `wRUMu` | `gjIlw` | `LDaMd` |
| 2 y 5 · Biblioteca, octubre | `KAicO` | `kJA15` | `XpAk7` |
| 2 y 5 · Biblioteca, enero | `rEPUU` | `fHHU3` | `Cq96S` |

Son 22 componentes nuevos. Las tres láminas transversales son `k1L2ux` (secuencia), `V1DQ0o` (respuesta) y `P6rkr` (color, foco y selección). Aplicarlas desde el primer bloque.

### Primitivas y foco

- **Acción** · `N47FlL` mide 195 × 50, radio 100, relleno horizontal 22, separación 15, D16/700 a 1.2 e icono 20. Variantes oro/tinta, tinta/blanco y hueso/tinta. Hover de muestra `#984709` con blanco. Deshabilitado `linea` con `secundario`, icono de prohibición y motivo junto al control. En carga, fondo hueso, indicador y nombre de acción conservado para tecnología asistiva.
- **Campos** · Búsqueda 332 × 50 y selector 326 × 50 en guía, fluidos en pantalla. Blanco, borde interior `#86847E` de 1, radio 9, margen interior 15, D16/650, icono 20. Lista blanca con borde `linea` y radio 9. Opción activa en naranja suave con check y texto naranja oscuro. Dar nombre a limpiar, cerrar y abrir. Lucide para controles, Phosphor para logos sociales. Flecha horizontal interna, diagonal externa y vertical para anclas.
- **Foco v2** · `P6rkr` prevalece sobre el contorno de 2 y separación de 3 de 03. `GVaTg` mide 764 × 126, radio 6, alrededor de `GQ7vs` de 754 × 116. Traducir a `outline: 3px solid #783809` y `outline-offset: 5px` por la geometría. Invertir a blanco sobre oscuro. Fila enfocada en `#FAE5CF`. Mostrar `:focus-visible` de inmediato, sin sombra sustitutiva ni recorte. Ampliar a 44 × 44 el área interactiva de iconos y enlaces pequeños. Usar el estado textual además de color.

### Responsive · adaptación propuesta

Un único DOM semántico por vista en Astro SSG, islas React para la interacción. `lang="es-MX"`, salto al contenido, un `main`, un H1 identificable y orden lógico de foco. Fondos de borde a borde. Interior centrado de hasta **1280 px**, margen de referencia **80 / 40 / 20** e interior resultante **1280 / 754 / 350**. Usar Grid, Flexbox, `clamp()` y medidas relativas. Reservar proporciones y dejar crecer el contenido. Recortar solo la capa decorativa del álbum.

Pencil define tres muestras, sin umbrales CSS. Como punto de partida a probar, usar composición móvil por debajo de 768 px, intermedia desde 768 y amplia desde 1200. Interpolar márgenes de 20 a 40 entre 390 y 834 y de 40 a 80 entre 834 y 1440. Pasar al menú compacto, apilar o simplificar filas por espacio disponible si el contenido deja de caber antes. En 320 px dejar envolver textos, abreviar WhatsApp a icono con nombre si hace falta y ofrecer lista cuando no quepan siete días operables. En 1920 mantener el límite interior y controlar el sangrado de fotos. No fijar anchos, alturas ni posiciones de la página a las de los PNG.

## Bloque 2 · Inicio completo

### Plano de comparación

Cada celda identifica el nodo o instancia y su **inicio vertical / alto** dentro de la página con el aviso visible. Altos totales **5702 / 4966 / 6042**. Si faltan convocatorias o cambia el número de filas, recomponer el flujo sin huecos. Los valores de `y` en los apartados siguientes se miden desde el inicio de cada sección.

| Sección | Fondo base | `df5Di` | `ygCB6` | `Y0zLh` |
|---|---|---|---|---|
| Navegación | `#E9E7E1` | `FuG1V` · 0 / 94 | `H9aNiG` · 0 / 82 | `x62Wu` · 0 / 70 |
| Un latir por el Reino · Portada | `#E9E7E1` | `mUQPS` · 94 / 668 | `LG6d0` · 82 / 607 | `r2oZAN` · 70 / 696 |
| Aviso · Inscripciones abiertas | `#DA8842` | `WKvGU` · 762 / 100 | `KrVIP` · 689 / 100 | `CSyJT` · 766 / 130 |
| Agenda · Actividades próximas | `#F7F6F3` | `LvJQD` · 862 / 742 | `U2h3FC` · 789 / 572 | `f5mx3` · 896 / 650 |
| Conócenos · Federaciones | `#E9E7E1` | `VhnDv` · 1604 / 626 | `bfHz2` · 1361 / 471 | `s1K4v` · 1546 / 678 |
| CONAJEBA · Torreón | `#1C1C1C` | `MS41Y` · 2230 / 582 | `tJydl` · 1832 / 452 | `hZ9Uv` · 2224 / 588 |
| Plataformas · Campus Virtual | `#F9F5EF` | `hrD8p` · 2812 / 766 | `LQLp1` · 2284 / 604 | `roQIL` · 2812 / 752 |
| Campañas · Archivo devocional | `#DA8842` | `qGu2F` · 3578 / 627 | `AYgnN` · 2888 / 786 | `JsVT8` · 3564 / 725 |
| Comunidad · Nos vemos en redes | `#E9E7E1` | `ISY9G` · 4205 / 881 | `j1Jx1z` · 3674 / 711 | `FRSky` · 4289 / 926 |
| Canal de difusión | `#DA8842` | `x5zLBd` · 5086 / 230 | `N0yf4A` · 4385 / 195 | `f5DVNh` · 5215 / 292 |
| Pie de página · V2 | `#1C1C1C` | `J2HS29` · 5316 / 386 | `KlTNE` · 4580 / 386 | `kvVYy` · 5507 / 535 |

### 2.1 · Cabecera y menú

Identificador `logo-unbj.png` de 38 × 40 más UNBJ en D31/900, interlínea 1.2, espaciado −1.9 px, separados por 10. Todo enlaza a Inicio. A 1440, grupo central de 469, D17/650, separación 30. Conócenos, Calendario, Campañas y botón Plataformas con chevrón de 17. Subrayado activo de 3 en `v2-activo` y `aria-current` en la ruta real. WhatsApp externo siempre disponible, tinta con blanco, 165 × 46 en escritorio y tablet, 136 × 46 en móvil, allí con margen interior 12 y separación 7. A 834 y 390 aparece el icono de menú de 30.

- **Escritorio** · `NYrhq` abre bajo la cabecera el panel `D0B4gh` de 550 de alto en hueso. Tres columnas con capturas web de 397 × 253, radio 10, borde tinta 1, título D25/800, flecha diagonal y descripción D18/500. Exponer `aria-expanded` y `aria-controls`, cierre por el botón y Escape. Diferenciar desplegar de navegar a `/#plataformas`.
- **Compacto** · `P7lOl` y `a63eD` muestran un diálogo oro a pantalla completa con logo oscuro, X, filas de 88 / 76 con separador `#A4531C` y D43 / 33 en 900. Conservar la marca de verificación en la ruta actual (Calendario en la muestra). Plataformas se expande con sus tres enlaces. Incluir Canal de WhatsApp, redes y `fed-tinta.png`. El león adicional solo aparece en tablet. Permitir desplazamiento interno según alto disponible. Aplicar el manejo de foco del bloque 7.

### 2.2 · Portada permanente

Centro en hueso, tinta y oro. Mantener visibles desde el primer cuadro «UNIÓN NACIONAL BAUTISTA DE JÓVENES», el SVG «Un Latir por el Reino», el versículo, su referencia y **Ver actividades** con flecha abajo a `#actividades`. Dar nombre accesible al lema una sola vez.

> “Que todos sean uno, como tú, Padre, en mí, y yo en ti, para que el mundo crea que tú me enviaste.”
>
> JUAN 17:21

| Capa centrada | 1440 | 834 | 390 |
|---|---|---|---|
| Institución · D800, interlínea 1.24 | y 48 · 14, tracking 2.5 | y 69 · 14, tracking 2.5 | y 27 · 12, tracking 1.12 |
| Lema · nodo y caja | `Rg5LN` · y 93 · 576.3 × 299.1 | `Wnq0l` · y 114 · 425.3 × 220.8 | `kkoHU` · y 61 · 314.3 × 163.2 |
| Cita · N400, 1.17, tracking −0.32 px | y 426 · N27 · ancho 553, 2 líneas | y 365 · N22 · ancho 373, 3 líneas | y 250 · N21 · ancho 344, 3 líneas |
| Referencia · D850, 1.24, tracking 2, naranja oscuro | y 506 · 13 | y 459 · 13 | y 338 · 12 |
| Acción oro · 206 × 50 | y 549 | y 502 | y 375 |

En tablet y móvil el texto de referencia corta tras «Padre,» y «mundo». Permitir reflujo si cambia la fuente o el ancho. En escritorio y tablet, fotos laterales en dos pares, los inferiores por delante. En móvil, después de la acción, dos fotos traseras y una central delante. Sellos en primer plano, sin tapar rostros ni controles.

**Geometría local del collage.** Notación `x,y · ancho×alto · giro Pencil · borde`, caja de imagen previa a rotación. Origen superior izquierdo de la portada. Pencil gira en sentido antihorario positivo. Para CSS en escritura izquierda a derecha, invertir el signo con `transform-origin: 0 0` sobre la caja de imagen. Convertir las posiciones a anclajes relativos del conjunto decorativo. Mantener la zona central libre.

| Imagen real | 1440 | 834 | 390 |
|---|---|---|---|
| `45.jpg` | −16,57 · 311×369 · +9° · 8 | −51,70 · 201×256 · +9° · 8 | −22,477 · 166×190 · +9° · 5 |
| `34m.jpg` | 83,349 · 316×210 · −8° · 8 | 9,315 · 195×165 · −8° · 5 | Omitida |
| `279m.jpg` | 1151,22 · 321×342 · −8° · 8 | 692,75 · 207×231 · −8° · 8 | 224,459 · 170×192 · −8° · 5 |
| `186.jpg` | 1051,383 · 322×229 · +10° · 8 | 613,364 · 207×169 · +10° · 8 | 108,532 · 160×119 · −2° · 5 |
| `corazon.png` | 292,89 · 113×145 · −14° | 144,233 · 69×90 · −13° | 267,583 · 54×71 · −13° |
| `leon-naranja.png` | 1031,438 · 112×146 · +11° | 597,425 · 72×93 · +12° | 102,470 · 55×73 · +10° |

Fotos con `cover`, esquinas rectas, borde exterior blanco y dos sombras `0 9px 24px #301A0F23` y `0 2px 4px #2715091A`. Sellos sin borde añadido. Preservar el sangrado con un contenedor local. Separar la transformación animada del giro final de la foto.

### 2.3 · Aviso temporal de inscripciones

Oro y tinta. A 1440, icono de calendario de 31, «CONAJEBA 2027» D25/900, «26 al 30 de julio / Torreón, Coahuila» D19, «Registro abierto» D16 y botón tinta **Inscripciones** ↗ de 187 × 50. A 834, título D20 y fecha D15, se omite el rótulo de registro. A 390, título D18, fecha y lugar en dos líneas D15 a la izquierda, sin icono, acción 163 × 50 a la derecha. El texto visible prevalece sobre el nombre interno «Ver paquetes». En menos ancho dejar bajar el botón. Validar periodo y enlace externo de paquetes antes de mostrar. Al caducar, retirar aviso y acciones vencidas también al hidratar, sin depender de otra compilación.

### 2.4 · Próximas actividades · `#actividades`

Hasta tres próximas actividades ordenadas desde la misma agenda anual que Calendario. Encabezado D66 / 44 / 31, y 72 / 59 / 46. **Ver calendario** de 197 × 50 arriba a la derecha en tinta en los dos anchos mayores. En móvil va al final a la izquierda en oro, y 540. Filas desde y 200 / 160 / 119 con separadores `linea` de 1. La fila completa es un único destino.

| Medida | 1440 | 834 | 390 |
|---|---|---|---|
| Fila | 1280 × 152 | 754 × 116 | 350 × 129 |
| Día / rango · N400, naranja oscuro | 77 / 61 a 0.95 | 52 / 34 a 0.95 | 40 / 23 a 1.2 |
| Mes · D800, mayúsculas, tracking 1.55 | 13 | 13 | 12 |
| Foto a radio 6 | x 187 · 143 × 108 | x 108 · 86 × 74 | Omitir |
| Título D800 a 1.15 y lugar D500 | x 360 · 30 y 18 | x 212 · 22 y 16 | x 77 · 17 y 14 |
| Categoría | x 965 · D17/650 activo | x 523 · D15/650 activo | Bajo el lugar · D14/550 secundario |
| Disco y flecha | 48 y 26 | 48 y 26 | 44 y 22 |

10 JUL · Taller de liderazgo juvenil, En línea, Capacitación, `53.jpg` ↗. 17 JUL · Encuentro de jóvenes, Saltillo, Coahuila, Federaciones, `78.jpg` → ficha. 26–30 JUL · CONAJEBA 2027, Torreón, Coahuila, Congreso nacional, `186.jpg` ↗ con disco oro frente al hueso de las dos anteriores. **El 10 y el 17 de julio de 2027 son ejemplos locales**, incluidos horario y enlaces. La flecha debe responder al destino real. Las fotos ilustran la comunidad de 2026.

### 2.5 · Conócenos

Foto `74.jpg` de 596 × 451 / 362 × 322 / 350 × 243 a radio 12. En escritorio y tablet, texto a la derecha desde x 752 / 438. En móvil, foto arriba y texto debajo. Sello `fed-naranja.png` de 135 × 186 / 92 × 127 / 82 × 113 con respaldo hueso, giro Pencil −10° y solape inferior derecho. La cifra D184 / 99 / 89 de peso 900, «federaciones.» D56 / 29 / 34 y «Un solo latir.» N65 / 35 / 37 en naranja oscuro forman una unidad.

«Somos la Unión Nacional Bautista de Jóvenes. Conoce nuestra misión y encuentra la federación de tu estado.» D21 / 17 / 17 a 1.38. **Conoce la UNBJ** → `/conocenos/`. La cifra 43 es provisional. Antes de publicar, confirmar o retirar cifra y sellos que la incorporen, también en menú y pie. Mantener el acceso al directorio.

### 2.6 · CONAJEBA 2027

`187.jpg` (1900 × 1067) en `cover` a sangre sobre tinta. Capa lineal **encima de la foto y debajo de todo el texto**. Las rotaciones de Pencil 270° y 180° equivalen aquí a derecha y abajo. Valores exactos de las capas `jrvzw` / `IAhyJ` / `AWkBQ` expresados en CSS.

| Frame | Degradado |
|---|---|
| `MS41Y` | `linear-gradient(to right, #0B0908DC 0%, #0B0908BD 37%, #0B0908CA 62%, #0B09082C 100%)` |
| `tJydl` | `linear-gradient(to right, #0B0908DC 0%, #0B0908BD 37%, #0B0908CA 76%, #0B09082C 100%)` |
| `hZ9Uv` | `linear-gradient(to bottom, #130F0B32 0%, #0B090863 18%, #0B0908AD 32%, #0B0908CC 49%, #0B0908CC 67%, #0B0908DE 100%)` |

Alinear con el margen interior. «TORREÓN, COAHUILA» blanco D15 / 15 / 13, y 112 / 75 / 197. «CONAJEBA» en hueso B97 / 72 / 53 de peso 500, tracking −2 px. «2027» en oro N110 / 83 / 65, a su derecha en escritorio y tablet, en renglón propio en móvil. «26 al 30 de julio de 2027» blanco D32 / 26 / 23 en 750. «Cinco días, un mismo latir por el Reino.» hueso D22 / 19 / 17. **Ver paquetes e inscribirme** ↗ en hueso, 295 × 50, y 427 / 332 / 490, sujeto a vigencia.

La guía v2 estima 3.40:1 / 3.51:1 / 4.03:1 bajo el año y más de 7:1 en la descripción. Son cálculos previos sobre blanco. Medir en el navegador con recorte y fuentes finales. Si el año invade la zona clara, prolongar la protección oscura bajo todo el título y registrar la adaptación.

### 2.7 · Plataformas UNBJ · `#plataformas`

Acordeón manual con un panel abierto, Campus al inicio. Cada encabezado es un botón con `aria-expanded` y `aria-controls`. Activar por clic, Enter o espacio. Sin avance por tiempo ni activación por hover. Cambiar conjuntamente fondo, signo, texto, destino y ambas imágenes. Las capturas son ilustraciones estáticas del producto. Mantener los enlaces utilizables sin JS, por ejemplo con detalles nativos. Excluir controles dibujados de la navegación por teclado.

| Plataforma y superficie | Capturas emparejadas | Texto y destino |
|---|---|---|
| Campus Virtual · `#F9F5EF` | `web1.jpg` + `v2/movil0.jpg` | «Aprende a tu ritmo con cursos prácticos para servir en tu iglesia y en tu comunidad.» **Explorar cursos**. El dominio facilitado es de staging, pendiente de URL pública. |
| Galería UNBJ · `#FAE5CF` | `web0.jpg` + `v2/movil1.jpg` | «Vuelve a vivir CONAJEBA 2026 y descarga tus fotos favoritas del álbum Como el Alba.» [Ver las 881 fotos](https://galeria.unbj.app/). La cantidad corresponde a la captura, validar antes de mostrar. |
| CONAJEBA 2027 · `#1C1C1C` | `web2.jpg` + `v2/movil2.jpg` | «Consulta los paquetes disponibles para Torreón y da seguimiento a tu inscripción.» [Ver paquetes](https://conajeba2027.com/). Verificar enlace específico y vigencia. |

- **Composición** · Título D65 / 50 / 35. Columna de 431 / 270 / 350. Cabeceras D32 / 23 / 21, peso 800 abierta con menos y 600 cerrada con más, iconos 24. Descripción D20 / 16 / 16 a 1.4. En claro, activo `v2-activo`, resto tinta y cuerpo secundario. En oscuro, activo oro, resto hueso y divisiones `#70695F`. Botones oro con tinta.
- **Dispositivos** · Imágenes web 1320 × 840 y móvil 780 × 1688. Ventana blanca de 703 × 477 / 399 × 272 / 300 × 209 con franja de 30 / 18 / 18 y tres puntos `#918B82`. Radio 13 / 8 / 8 y borde 1 `#0000001F`. Teléfono tinta superpuesto abajo a la derecha, 169 × 354 / 114 × 240 / 93 × 194, radio 19 / 13 / 13, borde 1 `#FFFFFF88`, marco 5 / 3 / 3. Sombra de ambos `0 13px 27px #27160B29`.
- **Orden** · A 1440 y 834, ventana desde x 570 / 344 y teléfono desde x 1191 / 680, a la derecha del acordeón. A 390, montar encabezado, texto, acción y par de capturas dentro del panel, antes del encabezado siguiente. Ventana en x 20, teléfono en x 276. En `roQIL` se sitúan a y 330 y 367. Para Galería (`bNP5p`) pasan a 386 y 423, para CONAJEBA (`nXeWA`) a 442 y 479. Esto refleja el flujo de las filas cerradas de 56, sin posicionar la captura de forma fija al final.

### 2.8 · Campañas

Banda oro. «Campañas» D68 / 52 / 40 y **Ver archivo** → `/campanas/` en tinta de 172 × 50. En escritorio y tablet, acción junto al encabezado. En móvil, al final a y 622. Primera fila a y 189 / 144 / 110. Dos columnas de 610 con separación 60 a 1440. A 834 y 390, dos filas apiladas con arte a la izquierda. Separador superior de 1 en `#825124`.

| Elemento | 1440 | 834 | 390 |
|---|---|---|---|
| Ficha | 610 × 358 | 754 × 291 | 350 × 245 |
| Octubre · `eterno.jpg` | 250 × 250 | 189 × 189 | 123 × 123 |
| Enero · `oracion.jpg` | 250 × 311 | 189 × 235 | 123 × 153 |
| Radio del arte y separación al texto | 9 y 32 | 9 y 29 | 6 y 18 |
| Mes / título / descripción / formato / enlace | 13 / 36 / 19 / 15 / 18 | 13 / 34 / 18 / 15 / 18 | 12 / 23 / 15 / 13 / 16 |

Sombra como en dispositivos. Octubre de 2026, **Eterno** · «Mes de la Juventud. Devocionales sobre la esperanza en Cristo.» En móvil «Devocionales del Mes de la Juventud.» Enero de 2026, **Oración y Ayuno** · «21 días de oración y ayuno con jóvenes de todo México.» Mostrar Spotify y YouTube con icono y nombre. **Ver devocionales** lleva a cada serie. Incorporar el destacado del bloque 5 solo si hay una campaña vigente.

### 2.9 · Comunidad · `#comunidad`

«Nos vemos en redes» centrado en D70 / 52 / 34, peso 900 a 1.24. «Síguenos para escuchar los devocionales y enterarte del próximo encuentro.» en D21 / 18 / 17 a 1.35. Mantener esta invitación antes del álbum también en el orden de lectura.

| Composición | Fotos en orden de capa con giro Pencil | Borde exterior blanco |
|---|---|---|
| 1440 | `315.jpg` +8°, `78.jpg` −6°, `309m.jpg` +4°, `193.jpg` −5°, `248m.jpg` +9° | 8 en las cinco |
| 834 | Mismos archivos, +9°, −6°, +3°, −7°, +9° | 5 / 8 / 5 / 8 / 5 |
| 390 | `78.jpg` +8° a la izquierda, `248m.jpg` −6° a la derecha, `309.jpg` +2° delante al centro | 5 en las tres |

Sombra `1px 6px 17px #1C1C1C25`. `corazon.png` a −17° delante. Instagram, Facebook, Spotify y YouTube en fila centrada, separación 36 / 19, D24 / 20 en 700. En móvil, cuatro filas de 83 desde y 526 con separadores, icono 30, D23/750 y flecha diagonal 24. Usar la [selección y destinos de la guía base](../../portal-unbj/README.md#origen-del-contenido), verificar perfil definitivo de Facebook y enlaces de cada publicación. Los destinos individuales de las fotografías requieren datos editoriales.

### 2.10 · Canal y pie

**UNBJ en WhatsApp** en D56 / 40 / 34. «Recibe fechas, convocatorias y novedades directamente en tu celular.» D21 / 17 / 18 a 1.4. [Unirme al canal](https://whatsapp.com/channel/0029Va6l4e04IBhCKrZIih1C) en tinta de 203 × 50 con símbolo de 23. Es el canal de difusión común a todos los accesos. Alineado a la derecha en los dos anchos mayores y debajo del texto en móvil.

Pie tinta con identificador inverso, «Lealtad a Cristo», LR oro y columnas SECCIONES y COMUNIDAD. Títulos oro D12/800, tracking 1.55, enlaces hueso D16/550 a intervalos de 44 con iconos sociales de 21. A 1440 las columnas empiezan en x 659 y 977 y se añade `fed.png` de 126 × 174. A 834 empiezan en 357 y 587 y se omite ese sello. A 390 aparecen bajo las firmas en x 20 y 197 desde y 204. Divisor `#56544E` de 1 a y 307 / 307 / 466, línea de copyright D15 / 15 / 13. «Volver arriba» con flecha oro en escritorio y tablet. Conservar los mismos destinos del menú, incluido `/#plataformas`, y las cinco redes.

### Recursos de identidad y procedencia

| Recurso | Fuente y uso |
|---|---|
| Lema original | Página 1 (`page`) · `HxTx9`, Recurso 100.svg oscuro `#1C1C1C` y `O0HHDG`, Recurso 97.svg inverso `#E8E6DF`. Tres trazados cada uno, caja 301.48 × 156.39. Usar el oscuro en Inicio. |
| Lealtad a Cristo | `qAXzg`, Recurso 144.svg, 189.33 × 78.61, un trazado `#E8E6DF`. En 06, `r5aodD` / `Vpjke` / `EEgKD`, anchos 286 / 208 / 151. Conservar el color vectorial original, ligeramente distinto de `hueso`. |
| Monograma LR | En 06, `FmtWA` / `Qz84p` / `Da6cL`, 156 × 160 / 69 × 71 / 92 × 94. La firma de escritorio contiene los trazados `sRayP` y `n6fvWA` en `#DA8842`. Usar esta variante sin escudo. |
| Identificador y sellos | `logo-unbj.png` y `logo-unbj-white.png`. Corazón `corazon.png`, león `leon-naranja.png`, federaciones `fed-naranja.png`, `fed-tinta.png` y `fed.png`. Seguir la URL del relleno, aunque la capa diga `lion.png` o `fedB.png`. |

Los SVG de firma y lema están dentro de Pencil. Los nombres Recurso identifican nodos del documento. No hay archivos SVG independientes de estas firmas en `portal/`. Al implementar, obtener los vectores por MCP y preservar proporciones y trazados. Evitar reconstruir el lettering o sustituirlo por `latir.png`. No se exportaron recursos en esta entrega.

**Galería UNBJ · Como el Alba, CONAJEBA 2026.** Cargar los archivos de la primera columna. La segunda recoge nombres de procedencia según la guía base, ausentes como archivos independientes en `portal/`. En las copias locales `m` indica monocroma. Preservar el tratamiento de cada composición y usar archivos autorizados, sin stock ni URLs firmadas temporales.

| Archivos locales | Originales respectivos | Ubicación |
|---|---|---|
| `45.jpg`, `34m.jpg`, `279m.jpg`, `186.jpg` | `_DSC8966.JPG`, `_DSC8928.JPG`, `IMG_1010.jpg`, `IMG_1884.jpg` | Portada. 186 también ilustra la agenda. |
| `53.jpg`, `53m.jpg`, `78.jpg` | `_DSC8984.JPG` (dos versiones), `_DSC9031.JPG` | Taller, archivo de campañas, encuentro y comunidad. |
| `74.jpg`, `187.jpg`, `281.jpg` | `_DSC9023.JPG`, `IMG_1886.jpg`, `IMG_1025.jpg` | Federación en Inicio, anuncio de Torreón, presentación en Conócenos. |
| `315.jpg`, `309m.jpg` y `309.jpg`, `193.jpg`, `248m.jpg` | `IMG_6758.JPG`, `IMG_6723.JPG` (dos versiones), `IMG_1900.jpg`, `IMG_8282.jpg` | Álbum de comunidad. |

Reservar dimensiones, servir tamaños adecuados y diferir imágenes inferiores. Marcar como decorativos sellos, fotos repetidas y capturas redundantes. Proporcionar alternativas útiles cuando transmitan información. Confirmar permisos antes de publicar.

## Bloque 3 · Conócenos y federaciones

1. **Presentación** · Tras cabecera y migas, «Somos la UNBJ» D84 / 72 / 46, introducción y `281.jpg` de 1280 × 486 / 754 × 304 / 350 × 331, radio 12 con león naranja a −10° Pencil abajo a la derecha. En escritorio, introducción junto al titular. En tablet baja y se alinea a la derecha. En móvil todo en columna.
2. **Misión y visión** · Banda tinta, títulos oro N78 / 60 / 55 y párrafos hueso, dos columnas que se apilan en móvil. Confirmar redacción institucional. Sigue Juan 17:21 en niebla, cita centrada naranja oscuro N39 / 31 / 25, misma versión de Inicio.
3. **`#federaciones`** · Hueso, «Encuentra tu federación» D65 / 48 y «Busca tu federación» D35 en móvil. «Elige un estado en el mapa o busca por nombre y siglas.» Mapa a la izquierda de 733 × 439.8 / 381 × 228.6 y columna derecha de 442 / 349. En móvil, mapa 350 × 210, «Ver listado por estado», búsqueda, selector de estado, cantidad y fichas en columna de 350. Siguen canal y pie.
4. **Búsqueda y lista** · Normalizar acentos y mayúsculas. Cruzar estado y búsqueda por nombre, siglas o territorio. Actualizar selección, total y fichas en ambos sentidos. «Ver listado por estado» abre la alternativa de 05, columna de 750 / 620 / 350, búsqueda «Buscar estado o federación», «Ver mapa» y estados desplegables con más/menos. Conservar consulta y selección al alternar. Proporcionar selector nativo y lista completa operable con teclado incluso sin mapa.
5. **Ficha** · Superficie niebla, radio 14, identificador de 54, siglas, territorio, nombre completo y redes junto a ese nombre. Altos de ejemplo 225 / 252 / 246 junto al mapa. Permitir varias fichas, varias líneas y enlaces variables. Coahuila, «1 resultado», NC, FJBNC y los enlaces ilustran el flujo. Validar directorio y redes oficiales, excluir contactos personales y respuestas libres. Prever carga con estado accesible y las recuperaciones indicadas abajo.

**Cartografía.** `entidades-naranja.svg` y `v2/mexico.svg` tienen 32 trazados con nombres de entidad, tamaño 1000 × 600 y `viewBox="0 -5 918 560"`. Usar la geometría del primero y asociar cada ruta a una clave estable. Ambos ya colorean Coahuila. Normalizar todas las entidades a `#ECC69F` con trazo `#85502C` de 2 antes de aplicar la selección. El segundo pone Coahuila al final con `#DA8842` y contorno `#1C1C1C` de 6 unidades SVG. Replicar ese realce para la entidad elegida. Añadir el punto tinta de 12 con borde blanco de 2 y la etiqueta tinta con check y nombre blanco, alto 34, radio 8. Posicionarlos para cada territorio. `v2/mexico.png` es el relleno estático que se ve en 04. Tanto ese PNG como `mapa-naranja.png` y el SVG preseleccionado sirven para cotejo visual. Revisar derechos y procedencia de los [límites geográficos](../../portal-unbj/README.md#implementación-por-bloques--astro-estático--react) antes de distribuir.

## Bloque 4 · Calendario

**Cabecera de consulta.** Superficie niebla. Migas, «Calendario» D70 / 54 / 49, selector Mes/Lista de 230 × 50 con mitad activa tinta y texto blanco. En móvil baja del título. Campos Categoría y Modalidad de 204 y 200 de ancho, en móvil 168 y 170. Altura 50. Mes y año D40 / 34 / 27 en 800, con anterior y siguiente de 44. Preservar fecha, vista, categorías y modalidad en la URL, también al volver atrás, cambiar de año o consultar el pasado.

- **Mes** · Lunes a domingo. Celdas blancas de aproximadamente 182 × 115 / 107 × 93 / 49 × 52. Días ajenos al mes en hueso. El sábado 17 de julio de 2027 lleva oro, marco tinta de 2.5 / 2.5 / 2, radio 5 y selección textual. En los dos anchos mayores mostrar los títulos y banda del 26 al 30, «3 actividades en julio / Selección: sábado 17». En móvil usar L M X J V S D, puntos, rótulo «SÁBADO 17 DE JULIO» y actividades de esa fecha debajo. Cada día anuncia fecha completa, cantidad y selección. Elegir día actualiza resultados sin mover el foco. Elegir el encuentro abre la ficha. Un evento de varios días cuenta una vez.
- **Lista** · Orden cronológico, sin miniaturas, fecha en DM Sans, lugar/modalidad, categoría y disco tinta. Ritmo de 118 / 108 / 126 entre divisores. La categoría baja en móvil. Mantener toda la fila operable incluso cuando el disco mide 34. Ofrecer lista y enlaces funcionales sin JS. Usar datos anuales validados, separados del programa histórico de plenarias.
- **Filtros** · 04 enseña dos selectores cerrados y 05 un panel combinado. Como adaptación, permitir entrar desde cualquiera al mismo formulario con foco en el grupo correspondiente y valores sincronizados. Casillas para Eventos nacionales, Campañas y devocionales, Congresos y plenarias, Capacitaciones y cursos, Federaciones y Fechas especiales. Modalidad Todas, Presencial o En línea. Casilla 23, radio 5, seleccionada oro con check tinta. «Ver 1 actividad» varía con la cuenta. «Limpiar» reinicia. Resultado de muestra Federaciones + Presencial → dos etiquetas extraíbles de 44 de alto en naranja suave y solo el encuentro del 17. En móvil el total pasa al final.
- **Diálogo y hoja inferior** · Fondo de referencia `#393A40`. Filtros 565 × 757 y actividad 565 × 665 en escritorio y tablet, centrados, niebla, radio 16. En móvil ocupan todo el ancho desde abajo, radios superiores 22, margen interno 22, X visible. Limitar altura al espacio disponible y permitir scroll interno. La altura de los tableros incluye el fondo.
- **Actividad regional** · `78.jpg` de 493 × 181 o 346 × 181 en móvil, radio 9. Nombre, fecha, hora local y lugar con iconos. Ejemplo de Saltillo de 10:00 a 14:00. «Agregar a mi calendario» descarga `.ics` con zona IANA correcta. Para días completos, fin exclusivo al día siguiente. Mostrar «Abre el archivo .ics en tu calendario y confirma que quieres agregar la actividad.» La descarga no acredita importación. Otras actividades enlazan a ficha, campaña, curso, inscripción o transmisión según los datos.

## Bloque 5 · Campañas y devocionales

**Archivo.** Sobre hueso, migas, «Campañas» D94 / 68 / 52 y «Vuelve a escuchar los devocionales de cada campaña en Spotify y YouTube.» Foto `53m.jpg` a +4° Pencil, borde blanco 8 y león a −10°. A la derecha en escritorio y tablet, debajo en móvil. Agrupar por año, más reciente primero, con la Biblioteca oro de Inicio y el año como encabezado. Pie compartido.

**Destacada.** Solo dentro de vigencia. El 30 OCT de Eterno en 05 es histórico. Banda tinta, metadato oro, nombre N66 / 46 / 40, título de episodio, «Escuchar el episodio» y «Ver campaña». Arte cuadrado de 338 / 256 / 224 a la derecha o arriba en móvil. Seleccionar el devocional del día o el último publicado si ese día no hay entrega. Sin campaña activa, mantener archivo.

**Eterno.** Distinguir campaña «Mes de la Juventud» y serie «Eterno». Cabecera hueso, octubre 2026, N121 / 88 / 68 y `eterno.jpg` de 312 / 216 / 109 cuadrados. El archivo de 640 × 640 corresponde al episodio 20 y requiere sustitución si llega portada oficial. Panel tinta con metadatos y enlace externo a la izquierda, reproductor a la derecha o debajo en móvil. Lista sobre niebla con título D54 / 44 / 35.

| Estado | Contenido y acción | Reserva visual en 1440 / 834 / 390 |
|---|---|---|
| 04 · Audio 20 | «Vivir hoy con los ojos puestos en la eternidad» · Carolina Ayala · Audio · Spotify · «Abrir en Spotify» | Vista previa `#801D19`, radio 15, 647 × 252 / 375 × 174 / 350 × 174 |
| 05 · Video 19 | «La esperanza que sostiene en tiempos difíciles» · Josué Blanco · Video · YouTube · «Abrir en YouTube» | `youtube.jpg` ilustra 16:9, anchos 647 / 375 / 350 |

Al cambiar, detener y desmontar el medio anterior. Actualizar título, autor, formato, proveedor, URL y marcador en la misma acción. Una fila en `naranjaSuave` con barra lateral `v2-activo` y «Seleccionado». Las demás ofrecen «Escuchar» o «Ver video». La selección no implica reproducción. Usar reproductor oficial diferido con título accesible, sin autoplay, con enlace de respaldo. Ajustar la reserva a las dimensiones reales del proveedor, sin simular controles ni duración. Lista de muestra 20–16. Las otras tres entradas son María José Canul, Clau Olivas y Keren Chablé. Consultar [enlaces por episodio](../../portal-unbj/README.md#origen-del-contenido). «Ver más episodios» solo con registros adicionales. Sin cuentas, favoritos ni progreso.

**Oración y Ayuno.** Regreso a Campañas, enero de 2026, fondo oro, `oracion.jpg` de 1230 × 1530, colocado a 398 × 495 / 284 × 353 / 226 × 281. Arte a la izquierda o arriba en móvil. Título D78 / 47 / 39 y texto sobre los 21 días. En niebla, «Devocionales», «Consulta los episodios de enero en los canales oficiales de la UNBJ.» y «Abrir en Spotify» / «Abrir en YouTube», apilados en móvil. El arte del manual es de muestra. Reutilizar la lista de Eterno al disponer de episodios confirmados.

### Estados compartidos de 05

`vx8ar` / `pUGun` / `O1FGLZ` son tableros de consulta. Mostrar cada mensaje en el módulo afectado. En carga real usar indicador accesible y reservar espacio. La única carga dibujada explícitamente en estos tableros es la de actividades, con dos filas de esqueleto. Para directorio o medios adaptar el patrón sin fingir latencia en contenido estático.

| Estado | 1440 | 834 | 390 | Acción o anuncio |
|---|---|---|---|---|
| Agenda en carga | `mcjFB` | `Prlqr` | `CykX6` | Cargando actividades… |
| Sin actividades este mes | `rAG5J` | `y34ty` | `gL8mp` | Ver el siguiente mes |
| Sin resultados con estos filtros | `tgQry` | `gRa8W` | `A1qGIB` | Quitar filtros |
| No pudimos cargar la agenda | `eZDYG` | `h512BB` | `TA0j8` | Reintentar |
| Importar actividad al calendario | `b6jWx` | `RyYjJ` | `KjmmR` | Volver al calendario |
| Sin coincidencias | `NJzFp` | `e1glVR` | `C1THLt` | Borrar búsqueda |
| Directorio no disponible | `u4JnZ0` | `B4SZR` | `r8dK8Y` | Reintentar |
| El audio no está disponible | `h8qKDy` | `jegyI` | `MEwnw` | Abrir en Spotify |
| No se pudo cargar el video | `O1dwQ` | `x8MRud` | `MlTwD` | Abrir en YouTube |

## Bloque 6 · 404, continuidad y metadatos

Cabecera neutra, espacio central hueso de 631 / 631 / 582 de alto y firma v2. Corazón a −11° Pencil, «Error 404», «No encontramos esta página» D62 / 46 / 37 en 900, centrado, dos líneas en móvil. **Volver al inicio** en oro y **Consultar calendario** con icono de calendario y texto naranja oscuro. Ambos enlaces deben funcionar sin JS.

Generar título, descripción, canonical y Open Graph por ruta, favicon, sitemap y `robots.txt` con destinos públicos confirmados. No hay tableros específicos de SEO en las páginas inspeccionadas. Mantener o remitir `#instagram`, `#calendario` y `#galeria` a destinos equivalentes verificados. Comprobar cada `/fotos/[dia]` antes de retirar rutas. Evitar redirecciones genéricas y enlaces de staging.

## Bloque 7 · Movimiento y revisión transversal

Aplicar lo correspondiente a Inicio desde el bloque 2. El bloque 7 revisa la coherencia de todos los recorridos. Las láminas describen tiempos y estados finales, sin una animación ejecutada en Pencil.

### Entrada única · `k1L2ux`

Desde el primer cuadro, logo, cita y acción visibles. Solo fotos y sellos de portada en movimiento. Las fotos ascienden de `translateY(16px)` a su posición de reposo en 500 ms, con desfase de 70 ms y curva `cubic-bezier(.16,1,.3,1)`. Mantener la orientación final del álbum. Los sellos recorren 4° hacia su ángulo final, sin giro continuo.

| Pista de la lámina | Inicio | Final | Duración |
|---|---:|---:|---:|
| Abrazo | 0 ms | 500 ms | 500 ms |
| Celebración | 70 ms | 570 ms | 500 ms |
| Adoración | 140 ms | 640 ms | 500 ms |
| Encuentro | 210 ms | 710 ms | 500 ms |
| Sellos | 280 ms | 660 ms | 380 ms |

**Ajuste móvil.** La lámina pide omitir la cuarta entrada. No asigna nombres de archivo a las pistas. `r2oZAN` muestra `45.jpg`, `279m.jpg` y `186.jpg`, sin `34m.jpg`. Para reproducirlo, asignar a esas tres fotos las salidas 0, 70 y 140 ms, en ese orden. Para escritorio y tablet se propone 45, 279m, 34m, 186 según el contenido de cada foto. Mantener el inicio de los sellos a 280 ms en los tres anchos. Cotejar la composición final contra los tres frames.

### Respuesta · `V1DQ0o` y `P6rkr`

| Elemento | Tiempo | Resultado verificable |
|---|---|---|
| Cabecera | 180 ms | Visible al llegar. Se retira al bajar y reaparece al subir, enfocar un enlace o abrir el menú. Mantener estable el contenido y despejar anclas y foco. Con reducción, dejarla visible. |
| Menú y filtros | 180 ms | Dar foco al abrir sin esperar la transición. En diálogo limitar Tab y Mayús+Tab al interior, ofrecer cierre visible, Escape, scroll interno y devolver foco al disparador. Aplicar también al detalle modal. |
| Agenda | 150 ms | Destacar fila en hover o foco y desplazar la flecha 3 px. El contorno de foco se dibuja inmediatamente. |
| Enlaces y acciones | 150 ms | Cambio de tono al pasar el puntero. Presión a escala 0.96 sin desplazar la caja, restaurar al soltar o cancelar. |
| Federaciones | 360 ms | Entrada única del número y el sello al aparecer en pantalla, por ejemplo con `IntersectionObserver` que deja de observar tras la entrada. Sin conteo ni repetición al volver. |
| Plataformas | 220 ms | Solo tras activar, abrir el panel y fundir capturas y fondo. Mantener el foco en su botón, sin saltos al cargar las imágenes. |
| Mapa y calendario | Inmediato | Actualizar contorno, nombre o fecha y resultados juntos. Anunciar la cantidad sin mover el foco. |
| Devocionales | Inmediato | Parar el medio anterior y cambiar indicador, formato, título y proveedor juntos. La carga del elegido no inicia la reproducción. |

**Accesibilidad del movimiento.** Partir del estado final en HTML/CSS. Activar mejoras únicamente con JS disponible y `@media (prefers-reduced-motion: no-preference)`. Con `prefers-reduced-motion: reduce`, al cambiar a reducción durante una animación o sin JS, mostrar la composición terminada inmediatamente, con los giros estáticos de impresión. Eliminar traslaciones animadas, giros, escalas de presión, fundidos, desplazamiento suave y demoras. Mantener visibles contenido, cabecera, enlaces, foco y estados. Usar alternativas nativas para navegación, agenda, directorio y acceso al proveedor. No interceptar scroll, imponer parallax ni aplicar entradas indiscriminadas a las secciones.

## Registro de inspección y límites de entrega

**21 de diciembre de 2026 · Pencil MCP, solo lectura.** Se consultó el documento de la raíz mediante `get_app_state`, `Pages`, `GetVariables`, `Get` con recorridos directos y con instancias y variables resueltas, y `TakeScreenshot`. Las tablas anteriores identifican los frames revisados. Se diferenciaron los vínculos reales de instancia de las semejanzas visuales.

| Página | Evidencia de esta lectura |
|---|---|
| 04 · `YqKc9` | 24/24 vistas recorridas por capas y vistas en captura. Para Inicio, capturas completas ajustadas a pantalla y detalle de `mUQPS`, `LG6d0` y `r2oZAN`. Medición de secciones, rellenos, estilos, instancias, fotos sin rotar y sus giros. Para las otras 21 vistas se revisaron capturas generales y propiedades, sin inspección píxel a píxel. |
| 05 · `kDCT3` | 27/27 tableros recorridos por capas y en capturas generales. Se contrastaron variantes, textos, activos, imágenes y recuperación. |
| 06 · `doE42` | 25/25 raíces leídas por estructura y propiedades. Lectura textual y captura de las tres láminas, vista de `N4Yxs` y detalle de firmas. Las 22 variantes se cotejaron también mediante sus instancias, sin captura individual de cada componente. |
| 03 · `j1KIFD` | 19 raíces recorridas, incluidas cuatro guías y cinco componentes anidados dentro de ellas, 20 reutilizables en total. Revisión por propiedades y referencias en v2, sin capturas separadas de toda la página. |
| Página 1 y archivos | Inventario raíz, inspección visual y trazados de las firmas indicadas. Se cotejaron las copias locales de `portal/` con las de la raíz, dimensiones de capturas y geometría de los SVG de mapa. La atribución de nombres originales de Galería procede de la guía base. |

El recorrido con instancias resueltas de 04–05 señaló **12 rectángulos parcialmente recortados**, todos fotográficos de Inicio. Son los sangrados de portada y comunidad. No señaló texto ni controles recortados. Esto describe el lienzo. Los umbrales CSS, la asignación temporal de fotos y la entrada al formulario combinado son adaptaciones propuestas para el navegador.

**Pruebas pendientes al implementar**

- [ ] Por bloque, capturar a 1440, 834 y 390 con fuentes cargadas, fecha y datos de demostración equivalentes, movimiento reducido y página completa. Comparar con Pencil, registrar diferencias de tipografía, recorte, ritmo y controles, corregir y repetir. Probar el movimiento por separado.
- [ ] Revisar 320, 360, 375, 390, 430, 768, 834, 1024, 1280, 1440 y 1920, ambos lados de cada quiebre y zoom al 200 %. Comprobar nombres largos, múltiples resultados, foco sin recortes, desbordes y estabilidad al cargar.
- [ ] Objetivo WCAG 2.2 AA. Comprobar teclado, lector de pantalla, táctil, retorno de foco, cambios anunciados, contraste sobre imágenes y sólidos (4.5:1 normal y 3:1 grande), reducción de movimiento, ausencia de JS y proveedores bloqueados.
- [ ] Validar navegación, vigencias y enlaces, sincronización mapa/lista, filtros y vuelta atrás, cambios de año, varios eventos diarios, importación y cambio de medio. En la primera revisión de Inicio declarar destinos internos pendientes sin inventar enlaces.
- [ ] Separar datos de demostración de producción. Confirmar textos oficiales, cifra y sellos, directorio, campañas, derechos de fotos, fuentes y mapa, enlaces sociales, Campus e inscripciones antes de publicar.

Esta extracción no incluye implementación, pruebas de navegador, build, auditoría funcional, validación editorial ni despliegue. No se editaron el diseño ni el estado de diseño.
