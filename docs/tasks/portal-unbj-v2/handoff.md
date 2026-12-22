# Handoff para el orquestador · Portal UNBJ v2

**Tarea:** `portal-unbj-v2` · **Repositorio:** `/Users/raulcanul/Documents/Dev/unbj-page` · **Sitio actual:** https://unbj.cnbm.mx/

**Estado:** el usuario aprobó el diseño v2 para implementación local. Falta aprobar el plan técnico. No hay autorización para integrar en `main`, hacer push ni publicar.

## Instrucción de arranque

Usa `orquestar-producto` para coordinar la implementación real del portal permanente de la Unión Nacional Bautista de Jóvenes (UNBJ México). Trabaja sobre el proyecto existente. No repitas la entrevista de producto, no rediseñes el sitio y no sustituyas el diseño aprobado por una propuesta genérica.

1. Inspecciona Git, el repositorio y las fuentes de verdad. Prepara el expediente y el plan técnico con los roles de planeación y diseño. **Detente en el punto de aprobación 1 antes de modificar la aplicación.**
2. Con el plan aprobado, ejecuta los bloques 0–2. **El primer entregable es Inicio completo, navegable, responsive y con movimiento**, servido localmente y comparado con Pencil. Detente para revisión visual antes de implementar las páginas internas.
3. Al aprobar Inicio, completa los bloques 3–8. Entrega el portal verificado y solicita la aprobación final. No te limites a recomendaciones ni pseudocódigo.

## 1. Fuentes de verdad

Las rutas de trabajo parten de la raíz del repositorio. Los enlaces de este documento son relativos al expediente.

| Fuente | Uso |
|---|---|
| [AGENTS.md](../../../AGENTS.md) y [memoria del proyecto](../../memory/) | Reglas de trabajo, contexto, arquitectura, decisiones y restricciones. Lee `product-definition.md` si existe, `context.md`, `architecture.md`, `decisions.md` y `roster.yaml`. |
| [PRODUCT.md](../../../PRODUCT.md) | Producto, audiencia, alcance y decisiones confirmadas. Si falta `docs/memory/product-definition.md`, utiliza este documento y registra su referencia por el flujo de memoria, sin duplicarlo. |
| [Perfil de marca](../../../unbj-page.marca.md) y [estado del diseño](../../../unbj-page.diseno-estado.md) | Identidad, recursos, restricciones y evolución. |
| [Guía v2](../../portal-unbj/v2/README.md) | Inventario completo de IDs, componentes, interacciones, especificaciones, movimiento y criterios de aceptación. |
| [Guía base](../../portal-unbj/README.md) | Rutas previas, fuentes de contenido, enlaces oficiales, requisitos técnicos, derechos y pendientes editoriales. Para el diseño prevalece v2. |
| [Pencil](../../../unbj-page.pen) y [assets](../../../unbj-page-assets/) | Inspección directa del diseño aprobado y de los recursos originales. Conserva ambos juntos en la raíz del proyecto. |

La aprobación de v2 comunicada por el usuario sustituye las etiquetas históricas «en revisión» de las guías. **No equivale a validar datos provisionales, licencias, permisos o publicación.** Si hay discrepancias que afecten el alcance o la fidelidad, documenta el conflicto y presenta una propuesta antes de hacer cambios sustanciales.

## 2. Diseño aprobado en Pencil

Usa Pencil MCP para inspeccionar las capas, componentes, imágenes, medidas, variables y estados. Revisa las tres variantes de cada vista antes de programarla.

- `04 · Portal UNBJ v2` (`YqKc9`): 24 composiciones.
- `05 · Interacciones v2` (`kDCT3`): 27 tableros de estados.
- `06 · Sistema y movimiento v2` (`doE42`): 22 componentes y tres guías. Entrada `k1L2ux`, comportamiento `V1DQ0o`, color y foco `P6rkr`.
- `03 · Sistema UNBJ` (`j1KIFD`): componentes base reutilizados por v2. Las páginas 01 y 02 son referencias históricas, no la versión que se debe implementar.

| Vista o ruta propuesta | 1440 | 834 | 390 |
|---|---|---|---|
| Inicio `/` | [df5Di](../../portal-unbj/v2/df5Di.png) | [ygCB6](../../portal-unbj/v2/ygCB6.png) | [Y0zLh](../../portal-unbj/v2/Y0zLh.png) |
| `/conocenos/` y `#federaciones` | `KZxic` | `UGySH` | `GuVn4` |
| `/calendario/?vista=mes` | `aG7C8` | `K4UFM4` | `ro7TH` |
| `/calendario/?vista=lista` | `YxG44` | `fGsC8` | `KrHgC` |
| `/campanas/` | `xZ347` | `Q2flU` | `iwCGl` |
| `/campanas/eterno-2026/` | `LjiJe` | `qkuMt` | `RhsIT` |
| `/campanas/oracion-y-ayuno-2026/` | `i3JLk` | `T4s4Q` | `c0koQU` |
| `/404.html` | `ehFJE` | `ufzVM` | `r8RCe` |

Consulta en la guía v2 los IDs de menú, plataformas alternativas, filtros, selección, detalle de actividad, directorio, campaña activa, video y recuperación. Los PNG sirven para comparar, no para reemplazar el HTML. Si el MCP no está disponible, registra la limitación y solicita acceso para las vistas sin evidencia suficiente. No afirmes que inspeccionaste frames que no pudiste abrir.

## 3. Orquestación y expediente

- Ejecuta `git status --short --branch` primero. Conserva el trabajo previo, los archivos sin seguimiento y los commits locales. No resetees ni limpies el árbol del usuario.
- Respeta [roster.yaml](../../memory/roster.yaml), sus exclusiones, esfuerzos y alternativas. La configuración actual usa AGY/Gemini 4 Neon para orquestar, Codex en planeación e implementación, Codex/Pencil para diseño y auditoría cruzada. Claude está deshabilitado. Si cambia el archivo, prevalece su configuración activa.
- Mantén un solo Space de Herdr en la raíz. Revisa si ya existe la tarea antes de abrirla. Usa `wt-task open portal-unbj-v2` si corresponde y worktrees aislados en `.worktrees/`. No sobrescribas este handoff. Si todavía no está versionado, léelo desde la raíz original y asegúrate de que los workers puedan consultarlo.
- Lanza solo los agentes necesarios mediante `hc`, en el directorio de trabajo correcto. Si no está disponible, sigue el flujo secuencial documentado. Informa si no puedes asegurar una revisión independiente.
- Define contratos compartidos con un único responsable antes de paralelizar. Asigna rutas disjuntas; evita ediciones simultáneas del mismo archivo. No abras un frente de backend sin una necesidad y aprobación explícitas.

| Rol | Responsabilidad |
|---|---|
| `planner` | Usar `planificar-producto`. Revisar código, dependencias, migración, riesgos y criterios verificables. |
| `designer` | Usar `diseno-producto-pencil`. Extraer el handoff técnico del diseño aprobado y registrar diferencias sin rediseñar. |
| `implementer_heavy` | Usar `implementar-producto`. Encargarse de arquitectura, componentes compartidos, interacciones complejas e integración. |
| `implementer_fast` | Resolver trabajos independientes y acotados: datos, utilidades, componentes con especificación cerrada y pruebas. |
| `auditor` | Usar `verificar-producto`. Debe ser distinto del implementador: AGY si implementó Codex o Codex si implementó AGY, según el roster. |

Mantén el expediente en `docs/tasks/portal-unbj-v2/`:

- `handoff.md`: este encargo y sus límites. No reemplazarlo con un resumen generado.
- `01-brief.md`: máximo una página con alcance, exclusiones, contratos, riesgos y criterios de aceptación.
- `02-ui-handoff.md`: referencia al `.pen` de la raíz, IDs por bloque, recursos, decisiones responsive y diferencias de implementación.
- `03-estado.md`: progreso, responsables, comandos, resultados, evidencias, pendientes, bloqueantes, hallazgos menores y rondas de corrección con su causa.

Usa `impeccable`, `design-taste-frontend` y las guías de Pencil para diseño a código, sitios web, responsive, componentes y animaciones. Aprovecha, si están disponibles, `better-accessibility`, `better-colors`, `better-interface`, `better-layout`, `better-ui`, `better-writing`, `interface-review`, `ui-ux-pro-max` y `web-design-guidelines`. No instales herramientas ni cambies la dirección de arte solo para satisfacer una recomendación genérica.

## 4. Arquitectura y límites técnicos

- Mantén Astro SSG, React como islas interactivas, TypeScript estricto, HTML semántico, CSS fluido y salida estática para Hostinger. El repositorio utiliza npm y declara Node `>=22.12.0`; confirma versiones y scripts al iniciar.
- Prioriza Astro y HTML nativo para contenido estático. Hidrata únicamente lo necesario y conserva contenido y enlaces esenciales sin JavaScript. No dupliques el DOM por dispositivo.
- Separa datos locales, validación, lógica y presentación. Deja una interfaz sencilla para futuras fuentes de datos sin incorporar CMS, API propia, backend, base de datos, autenticación ni infraestructura nueva.
- Inspecciona la galería, las fotos y las rutas anteriores antes de migrar. Preserva anclas útiles como `#instagram`, `#calendario`, `#galeria` y verifica `/fotos/[dia]`. No retires rutas sin un destino equivalente acordado. No confundas `src/data/schedule.json`, programa histórico, con la agenda anual nueva.
- **Precaución con el build:** `npm run build` ejecuta `node scripts/sync-photos.js` antes de `astro build`. El script lista objetos en R2 y reescribe `src/data/photos.json`; sin credenciales genera un catálogo vacío. Inspecciona el script y el estado del archivo primero. Para comprobar solo la compilación local con datos existentes, usa `npm run astro -- build` en el worktree. No presentes esa prueba como el build completo. Ejecuta el pipeline completo cuando sea seguro, sin comprometer datos ni exponer secretos; documenta cualquier limitación o diferencia generada.

## 5. Identidad y fidelidad visual

El portal es para jóvenes bautistas de México, incluidos quienes aún no conocen a la UNBJ, así como líderes e iglesias. Escribe en español de México, de tú, con tono cercano y juvenil. La identidad permanente es **Un Latir por el Reino**; una convocatoria temporal nunca sustituye el Hero.

| Token o función | Color |
|---|---|
| Hueso | `#E9E7E1` |
| Tinta | `#1C1C1C` |
| Naranja principal (`oro`) | `#DA8842` |
| Terracota | `#D85446` |
| Naranja oscuro | `#984709` |
| Naranja suave | `#FAE5CF` |
| Activo y foco | `#783809` |
| Papel y divisiones no esenciales | `#F9F5EF` y `#A59C90` |

- El naranja es el acento de interfaz. No restablezcas el azul; conserva los colores originales de las portadas y el arte de marca. Sobre naranja usa tinta, no texto blanco pequeño.
- Satoshi, Self Modern Italic y Erstoria son las familias de marca. Palmore está en el logotipo original. Verifica licencias web y archivos autorizados antes de distribuir fuentes. Si faltan, utiliza las sustitutas documentadas en Pencil: DM Sans, Newsreader y Bodoni Moda. Informa diferencias de métricas y saltos de línea.
- Usa SVG y sellos originales, fotos reales de Galería UNBJ, capturas de las plataformas y arte de las campañas. No uses stock, imágenes generadas por IA ni logos reinterpretados. No conviertas pantallas en fondos planos.
- Respeta jerarquías, proporciones, ritmo, collage, rotaciones, sangrados intencionales y alternancia de superficies. No uses coordenadas fijas de una captura como sustituto del diseño adaptable.

## 6. Implementación por bloques

### Bloque 0 · Preparación técnica

Establece la línea base del build antes de modificar la aplicación. Verifica scripts, dependencias, rutas, datos, recursos y fuentes. Define contratos TypeScript, esquemas de validación, componentes comunes y estrategia de migración. Distingue fallos preexistentes de regresiones.

### Bloque 1 · Sistema de diseño

Implementa tokens CSS, tipografía y espaciado fluidos, contenedores, retículas, botones, enlaces, iconos, `hover`, `focus-visible`, `active`, `disabled`, utilidades accesibles y primitivas de movimiento reducido. Usa como referencias un ancho interior máximo de 1280 px y márgenes 80/40/20 px según la composición.

### Bloque 2 · Inicio completo

Implementa en el orden de v2:

1. Cabecera y menú responsive. Logo a Inicio, Conócenos, Calendario, Campañas, Plataformas y acceso permanente al canal de WhatsApp. Ocultar al bajar y recuperar al subir o recibir foco. Menú compacto de pantalla completa, con cierre y desplazamiento interno.
2. Hero con collage real, sellos y logotipo original. Conservar visible: «Que todos sean uno, como tú, Padre, en mí, y yo en ti, para que el mundo crea que tú me enviaste.» — Juan 17:21. La acción lleva a `#actividades`.
3. Aviso de CONAJEBA con acceso explícito a inscripciones, también en móvil. Mostrarlo solo durante la vigencia verificada.
4. Próximas actividades: hasta tres, ordenadas, desde la misma fuente que Calendario. Fecha protagonista, lugar o modalidad, categoría, imagen cuando corresponda y destino correcto.
5. Presentación de la UNBJ y federaciones. No publicar la cifra 43 hasta confirmación; revisar también los sellos que la contengan.
6. CONAJEBA 2027: 26–30 de julio de 2027 en Torreón, Coahuila. Verificar la vigencia y el destino de los paquetes. Replicar el degradado de `187.jpg` indicado en la guía v2 y volver a medir el contraste del año y la descripción.
7. `#plataformas`: Campus Virtual, Galería UNBJ y CONAJEBA. Acordeón manual con un panel abierto. En móvil debe contener descripción, acción y captura antes del siguiente encabezado. Usar las capturas locales de escritorio y móvil indicadas en v2, no iframes de las webs ni carrusel automático.
8. Campañas: vigente cuando exista y biblioteca histórica con identidad, descripción, formatos y acceso al detalle.
9. `#comunidad`: «Nos vemos en redes». Conservar el CTA «Síguenos para escuchar los devocionales y enterarte del próximo encuentro» y los accesos oficiales a Instagram, Facebook, Spotify y YouTube.
10. Canal de difusión de WhatsApp, no chat. Pie con «Lealtad a Cristo», monograma LR, enlaces e iconos sociales.

Incluye las interacciones y animaciones de Inicio en este bloque, sin aplazarlas al bloque 7. Presenta los destinos internos aún pendientes como tales en el informe de revisión; no simules funcionalidad ni inventes enlaces. **Detente en el punto de aprobación 2.**

### Bloque 3 · Conócenos y federaciones

Presentación, misión, visión, fundamento bíblico y directorio. Construye un mapa interactivo por entidad, sincronizado con búsqueda por nombre, siglas y territorio, selector y listado equivalente accesible. Distingue el estado seleccionado con contorno, punto y nombre. `mexico.png` y el SVG con Coahuila seleccionado son referencias, no un control estático terminado.

Admite varias federaciones por estado, búsquedas sin acentos, nombres largos, logotipo, siglas, territorio y redes verificadas. Ajusta la altura de cada ficha al contenido. No publiques contactos personales. Incluye carga, estado vacío y recuperación.

### Bloque 4 · Calendario

Vistas mensual y cronológica, cambio de mes y año, filtros combinados de categoría y modalidad, selección accesible, eventos pasados y futuros, actividades de varios días y detalle. Conservar fecha, vista y filtros en la URL. Comenzar la semana en lunes. Contar una vez los eventos de varios días.

Ofrece acciones según el evento: ficha, inscripción, campaña, curso o transmisión. Genera `.ics` con zona horaria y fin exclusivo para eventos de día completo. Explica que el usuario debe confirmar la importación. No afirmes que se guardó el evento. Sin JS, ofrecer lista y enlaces. Diferencia un mes sin actividades de una búsqueda filtrada sin coincidencias.

### Bloque 5 · Campañas y devocionales

Archivo por fecha, campaña vigente y páginas individuales de Eterno y Oración y Ayuno. Selecciona el devocional del día o el último disponible, sin inventar episodios. Muestra título, autor, formato, proveedor y estado seleccionado. Compara audio 20 de Eterno con video 19 en Interacciones.

Usa integraciones oficiales de Spotify y YouTube con carga diferida, título accesible y enlace externo de respaldo. Detén el medio anterior al cambiar; nada de autoplay. No confundas selección con reproducción. Muestra «Ver más» solo si hay registros. Sin cuentas, favoritos ni seguimiento de progreso.

### Bloque 6 · Páginas complementarias y SEO

Implementa 404 con accesos a Inicio y Calendario, títulos, descripciones, enlaces canónicos, Open Graph, favicon, sitemap, `robots.txt`, compatibilidad con rutas anteriores y metadatos por página. No publiques URLs de staging en metadatos ni enlaces de producción.

### Bloque 7 · Refinamiento y movimiento

Revisa y unifica el comportamiento ya integrado en cada bloque. Según las guías de Pencil:

- Logo, versículo y acción visibles desde el primer cuadro. Fotos: entrada única de 16 px en 500 ms, escalonadas 70 ms, curva `cubic-bezier(.16,1,.3,1)`. En móvil se omite la cuarta foto.
- Sellos: giro de 4° hacia el ángulo final durante 380 ms, a partir de 280 ms. Número y sello de federaciones: 360 ms, sin conteo.
- Plataformas: 220 ms al activar. Menús y cabecera: 180 ms. Filas y presión: 150 ms, flecha 3 px y escala 0.96.
- Solo animar con `prefers-reduced-motion: no-preference`. Con reducción o sin JS, composición final inmediata. No ocultar contenido esencial, capturar el scroll, retrasar el foco ni aplicar animaciones genéricas a todas las secciones.

### Bloque 8 · Auditoría y correcciones

Ejecuta las pruebas disponibles y encarga la revisión cruzada. Clasifica hallazgos como bloqueantes o menores en `03-estado.md`. Corrige los bloqueantes, repite las pruebas afectadas y documenta evidencia y limitaciones. No des por cerrado un flujo por el solo hecho de compilar.

## 7. Contenido y datos de demostración

El contenido se mantendrá inicialmente en archivos locales, sin modificar componentes de presentación. Separar actividades, federaciones, campañas, episodios, plataformas, publicaciones y redes, información institucional y convocatorias. Usar contratos TypeScript y validación. Para actividades, contemplar ID, fechas ISO, zona IANA, modalidad, categoría, ubicación, vigencia, imagen y tipo de destino.

**Solo para demostración local:** el taller del 10 de julio de 2027 y el encuentro en Saltillo del 17, incluidos sus horarios. No deben entrar al contenido público. La activación de Eterno del 30 de octubre es un estado histórico de ejemplo, no una campaña vigente permanente. Verificar que el build de producción excluya fixtures, enlaces ficticios y convocatorias vencidas.

Pendientes de validación editorial:

- Cifra de 43 federaciones y directorio oficial, siglas, territorios, logotipos y redes.
- Presentación, misión y visión oficiales; agenda completa de 2027.
- Arte definitivo y catálogos de campañas. El archivo `eterno.jpg` es del episodio 20. Para enero, mantener enlaces a canales hasta tener episodios verificados.
- Dominio productivo de Campus, enlaces definitivos de redes, inscripciones y derechos de las fotografías, fuentes y cartografía.

No inventar datos ni dejar que estos pendientes bloqueen trabajos independientes. Mantener un modo de demostración local claramente separado de producción y una alternativa pública segura cuando falten datos. Consultar los enlaces originales y el inventario de fotografías en la guía base.

## 8. Pruebas de aceptación

### Fidelidad en navegador

Para cada bloque: inspecciona el frame y sus estados en Pencil, implementa, inicia el servidor local, captura el navegador en los tres anchos de referencia, compara tipografía, espaciado, imágenes y composición, corrige diferencias y vuelve a capturar. Prueba los controles y sus resultados. Registra las evidencias por vista y tamaño. Usa el navegador integrado de Pencil y automatización disponible. Si es posible y está permitido, coloca las vistas locales en una página de implementación separada, sin alterar las composiciones aprobadas.

Comprueba **320, 360, 375, 390, 430, 768, 834, 1024, 1280, 1440 y 1920 px**, ambos lados de los quiebres y zoom al 200 %. Usa Grid, Flexbox, `clamp()` y consultas de medios o contenedor según convenga. Sin desbordes horizontales involuntarios, texto cortado, imágenes deformadas, superposiciones accidentales, controles fuera de alcance ni saltos al cargar.

### Accesibilidad y funcionamiento

Objetivo WCAG 2.2 AA. Verifica `lang="es-MX"`, enlace de salto, estructura semántica, encabezados, alternativas de imagen, etiquetas y nombres accesibles. Revisa contraste sobre fondos sólidos y fotos: 4.5:1 para texto normal, 3:1 para grande. No comunicar estados solo mediante color. Procura objetivos táctiles de 44 × 44 px y foco visible inmediato.

Prueba teclado, lector de pantalla, movimiento reducido y ausencia de JS. Comprueba `aria-current`, `aria-expanded`, Escape, foco inicial y retorno en diálogos, búsqueda, filtros, varias federaciones por estado, selección de fecha, cambio de año, `.ics`, proveedores bloqueados, activación de enlaces y recuperación de errores. Si no se puede realizar una prueba, marcarla como pendiente.

### Compilación, rendimiento y SEO

- Verifica los scripts reales. Instala dependencias con npm según el lockfile y las reglas del entorno. Para vista local: `npm run dev`. Para la salida compilada: `npm run preview`. Registra la URL y el puerto reales.
- Ejecuta build, typecheck, lint, tests y pruebas de flujo que existan. No inventes scripts: al preparar este encargo `package.json` no declara `typecheck`, `lint` ni `test`. Propón comprobaciones equivalentes cuando falten y distingue las no ejecutadas.
- Optimiza imágenes, tamaños reservados, formatos modernos, carga diferida debajo del primer pliegue y carga de reproductores. Revisa CLS, LCP e interacciones. Distingue pruebas de laboratorio de Core Web Vitals de campo.
- Objetivos Lighthouse sobre una build de producción: rendimiento ≥90, accesibilidad ≥95, buenas prácticas ≥95 y SEO ≥95. Reporta mediciones reales, URL, dispositivo, condiciones y limitaciones. Una puntuación automatizada no acredita por sí sola WCAG.

## 9. Entregas, aprobaciones y restricciones

En cada entrega informa: bloques terminados, archivos modificados, URL local y comando de arranque, capturas de escritorio/tablet/móvil, resultados y comandos de pruebas, diferencias con Pencil, hallazgos y correcciones, contenido pendiente, decisiones requeridas y siguiente bloque. Conserva el estado suficiente para retomar la tarea desde otro agente.

| Punto de aprobación | Mostrar al usuario | Antes de continuar |
|---|---|---|
| **1. Plan técnico** | Brief, handoff técnico, alcance, dependencias, contratos, riesgos y decisiones nuevas. | Esperar autorización para modificar la aplicación. No volver a pedir aprobación de la dirección visual ya elegida. |
| **2. Inicio funcional** | Inicio local con sus interacciones, capturas comparadas y pruebas de los bloques 0–2. | Esperar validación visual antes de implementar páginas internas. |
| **3. Portal completo** | Portal verificado, auditoría independiente, correcciones y pendientes de publicación. | Solicitar autorización expresa antes de integrar. Integrar localmente no autoriza publicar. |

**Límites:** trabajo local y aislado. No desplegar, hacer push ni integrar en `main` sin permiso explícito. No modificar Hostinger, DNS, dominios, R2, infraestructura, credenciales ni servicios externos. No afectar Campus, Galería o CONAJEBA. No sobrescribir el diseño, eliminar cambios del usuario, publicar datos provisionales ni incorporar dependencias innecesarias. No registrar secretos en el expediente o capturas.

Tras la aprobación de integración, sigue el cierre de `orquestar-producto`: promueve solo decisiones duraderas a memoria en 3–5 líneas, conserva evidencias y verifica que no se perderá trabajo antes de cerrar workers y limpiar el worktree de la tarea.

**Empieza ahora por el punto 1: inspección, brief y handoff técnico. Entrega el plan para aprobación; no inicies todavía la implementación.**
