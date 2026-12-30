# Portal UNBJ v2 · Diseño aprobado

> Implementado en `task/portal-unbj-v2` ([estado](../../tasks/portal-unbj-v2/03-estado.md)). Lo que abajo dice «en revisión» o «sin cambios en Astro/React» describe la entrega de diseño original. IDs, especificaciones y pendientes editoriales siguen vigentes.

[Abrir Pencil](../../../unbj-page.pen) · [Inicio 1440](df5Di.png) · [Inicio 834](ygCB6.png) · [Inicio 390](Y0zLh.png) · [Comparar con la primera propuesta](../README.md)

Alcance: diseño visual, estados y especificaciones. No hay cambios en Astro/React, pruebas funcionales del portal nuevo ni despliegue. Mantener `unbj-page-assets/` junto a `unbj-page.pen`. Las páginas 01–03 conservan la referencia de v1. V2 reutiliza componentes base de 03: no eliminarla al implementar.

## 04 · Portal UNBJ v2 (`YqKc9`)

| Ruta propuesta | 1440 | 834 | 390 |
|---|---|---|---|
| `/` | `df5Di` | `ygCB6` | `Y0zLh` |
| `/conocenos/` y `#federaciones` | `KZxic` | `UGySH` | `GuVn4` |
| `/calendario/?vista=mes` | `aG7C8` | `K4UFM4` | `ro7TH` |
| `/calendario/?vista=lista` | `YxG44` | `fGsC8` | `KrHgC` |
| `/campanas/` | `xZ347` | `Q2flU` | `iwCGl` |
| `/campanas/eterno-2026/` | `LjiJe` | `qkuMt` | `RhsIT` |
| `/campanas/oracion-y-ayuno-2026/` | `i3JLk` | `T4s4Q` | `c0koQU` |
| `/404.html` | `ehFJE` | `ufzVM` | `r8RCe` |

## 05 · Interacciones v2 (`kDCT3`)

| Estado | 1440 | 834 | 390 |
|---|---|---|---|
| Menú | `NYrhq` | `P7lOl` | `a63eD` |
| Plataformas: Galería y CONAJEBA | `l7Wcv` | `m11zQ` | `at610` |
| Filtros | `FUIak` | `EdQ0U` | `vLR5b` |
| Resultado filtrado | `kFVHG` | `ASPXA` | `J0fkK` |
| Actividad | `SrgCe` | `U58cI` | `PMYFM` |
| Directorio por estado | `C8S1jD` | `Y7Inw` | `Lcdk0` |
| Campaña activa de ejemplo | `VXsZC` | `T0lcgn` | `kmQjg` |
| Video seleccionado | `n33Gr` | `U2uC8` | `W5LqW` |
| Carga, sin resultados, importación y errores | `vx8ar` | `pUGun` | `O1FGLZ` |

## 06 · Sistema y movimiento v2 (`doE42`)

22 componentes nuevos y tres guías. Las variantes se documentan por ancho; en la web usar componentes fluidos y datos, no copiar tres DOM separados.

| Familia | IDs |
|---|---|
| Navegación activa: Conócenos, Calendario, Campañas, Plataformas | `TmnMK`, `EhNTj`, `l34fs`, `VWiux` |
| Firma del pie: 1440, 834, 390 | `N4Yxs`, `k2YX2R`, `zzlbc` |
| Agenda: taller, encuentro, congreso | 1440: `EQa3i`, `y4lma`, `wRUMu` · 834: `DDEXH`, `T0Nk23`, `gjIlw` · 390: `Kztvg`, `PCNfY`, `LDaMd` |
| Biblioteca: octubre, enero | 1440: `KAicO`, `rEPUU` · 834: `kJA15`, `fHHU3` · 390: `XpAk7`, `Cq96S` |
| Secuencia de entrada, respuesta, color y foco | `k1L2ux`, `V1DQ0o`, `P6rkr` |

Se añaden `v2-activo` (#783809, texto y foco), `v2-papel` (#F9F5EF, Campus), `v2-borde` (#A59C90, divisiones no esenciales), `v2-pausa` (70 ms) y `v2-entrada` (500 ms). `oro` sigue siendo el naranja #DA8842. Preservar los SVG del logotipo, «Lealtad a Cristo» y el monograma. La guía base de fuentes, licencias y sustitutas sigue vigente.

## Recorridos y criterios de aceptación

1. **Contraste de CONAJEBA.** Mantener la capa sobre `187.jpg` y bajo el texto. En escritorio y tablet, degradado de izquierda a derecha `#0B0908DC 0%`, `#0B0908BD 37%`, `#0B0908CA 62%` (76% en tablet), `#0B09082C 100%`. En móvil, de arriba abajo: `#130F0B32 0%`, `#0B090863 18%`, `#0B0908AD 32%`, `#0B0908CC 49%`, `#0B0908CC 67%`, `#0B0908DE 100%`. Si cambia el ajuste del título, prolongar la zona protegida debajo de todo el año.
2. **Directorio.** Contorno, punto y nombre del estado. La ficha debe corresponder al estado y al término de búsqueda. `portal/v2/mexico.svg` y `.png` son referencias con Coahuila seleccionado, no controles. En web aplicar la selección dinámicamente por entidad y mantener el listado accesible.
3. **Calendario.** El 17 se distingue con marco, contraste y etiqueta de fecha. Añadir texto accesible por día, cantidad y estado; mantener selección y filtros en la URL. Al elegir el encuentro, abrir el detalle; el archivo .ics requiere confirmación del usuario en su calendario. No afirmar que fue guardado.
4. **Plataformas.** Un panel abierto a la vez. En móvil, texto, acción y captura deben preceder al siguiente encabezado. Sin carrusel automático. Capturas reales en `unbj-page-assets/portal/`: Campus `web1.jpg` + `v2/movil0.jpg`, Galería `web0.jpg` + `v2/movil1.jpg`, CONAJEBA `web2.jpg` + `v2/movil2.jpg`. No embeber las páginas completas.
5. **Devocionales.** Comparar Eterno, audio 20, con video 19 en Interacciones. Proveedor, formato y indicador de selección cambian juntos. Detener el medio anterior. No confundir selección con reproducción ni iniciar automáticamente. Ofrecer enlaces oficiales si el reproductor falla. Mostrar «Ver más» solo si hay más registros reales.
6. **Recuperación.** Mes sin agenda → mes siguiente. Sin coincidencias tras filtrar → quitar filtros. Directorio sin coincidencias → borrar búsqueda. Fallo de carga → reintentar. 404 → Inicio o Calendario.
7. **Inscripciones.** Aviso con acción explícita también en 390. Comprobar vigencia y destino externo antes de mostrarlo. Retirar la convocatoria al finalizar el periodo.
8. **Lectura y tacto.** Etiquetas desde 12 px, reservarlas para metadatos. Cuerpo fluido y controles con nombre; procurar objetivos de 44 × 44 px. A 320 px permitir cambios de línea y ofrecer agenda de lista si la cuadrícula no resulta usable.
9. **Navegación.** Subrayado o verificación además del color. Marcar la ruta actual con `aria-current`; distinguir el botón desplegable con `aria-expanded`. Escape y cierre visible; devolver el foco al control de origen.
10. **Fichas.** Redes junto al nombre de la federación, altura según contenido y número de enlaces. Probar nombres largos y estados con varias federaciones.

### Movimiento especificado, no ejecutado

Logo, versículo y acción siempre visibles. Fotos: entrada única de 16 px en 500 ms, escalonadas 70 ms, curva `cubic-bezier(.16,1,.3,1)`. Sellos: 4° hacia su posición final, 380 ms desde el instante 280 ms. Sin cuarta foto en móvil. Número y sello de federaciones: 360 ms al entrar, sin conteo. Paneles y fondo: 220 ms al activar. Menús y cabecera: 180 ms. Fila y presión: 150 ms, flecha 3 px y escala de presión 0.96. No retener el foco ni retrasar estados o anuncios. Solo animar con `prefers-reduced-motion: no-preference`; sin JS o con reducción, composición final inmediata.

## Comprobaciones y límites

- Inspección de capturas y geometría de 24 vistas, 27 tableros y 25 elementos raíz de sistema. Sin choques entre tableros ni recortes de textos o controles detectados. Los 12 recortes de rectángulos son sangrados fotográficos intencionales. Ningún texto editable inferior a 12 px en v2. Las capturas de plataformas son imágenes, no controles.
- Estimación conservadora de contraste del año en `MS41Y`, `tJydl`, `hZ9Uv`: **3.40:1, 3.51:1 y 4.03:1** respectivamente. Se modeló el degradado alfa en sRGB sobre blanco puro, redondeando el fondo hacia arriba y aplicando luminancia relativa WCAG en las áreas de texto. En las tres composiciones los textos descriptivos superan 7:1 en este modelo. No es una certificación del sitio; volver a medir al renderizar cada quiebre con las fuentes finales.
- Se conservan los [pendientes editoriales y las fuentes de v1](../README.md#antes-de-publicar). 43 federaciones: confirmado el 2026-12-29. No publicar el taller del 10 ni el encuentro del 17 de julio: son ejemplos. Las fotos de agenda ilustran las filas, no acreditan esos eventos. Confirmar la portada de Eterno, el catálogo de enero, misión y visión, directorio, licencias, cartografía, permisos de foto y URL pública de Campus. El anuncio real de CONAJEBA corresponde al 26–30 de julio de 2027 en Torreón, Coahuila.
- Tras aprobar el diseño: seguir el [plan de implementación](../README.md#implementación-por-bloques--astro-estático--react). Verificar navegación, zoom, teclado, lector de pantalla, reducción de movimiento, 320–1440 px y más, proveedores bloqueados, funcionamiento sin JS, rendimiento y build. No publicar sin autorización.
