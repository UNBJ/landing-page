# UNBJ México · Entrega de diseño

**Versión en revisión: [Portal UNBJ v2 · vistas, interacciones y verificación](v2/README.md).** El inventario y las capturas de esta página corresponden a la primera propuesta. Las fuentes, restricciones editoriales y rutas siguen vigentes para v2.

[Abrir Pencil](../../unbj-page.pen) · Inicio en [escritorio](w98X5.png), [tablet](FYpjJ.png) y [móvil](w0N8ed.png) · [Producto](../../PRODUCT.md) · [Marca](../../unbj-page.marca.md)

El entregable es visual. Los botones, reproductores, menús y el mapa son estados dibujados; el código Astro/React, el alojamiento y la web publicada no se han modificado. Conservar `unbj-page-assets/` junto al `.pen`.

## Antes de publicar

| Elemento | Qué se utilizó y qué falta |
|---|---|
| Institución | La presentación, misión y visión son propuestas, no declaraciones oficiales. Revisar con la directiva. Mantener el texto de Juan 17:21 del sitio actual. |
| Federaciones | **43 es provisional.** La ficha de Coahuila demuestra la interacción. El nombre procede del catálogo de CONAJEBA; NC, FJBNC y enlaces son referencias de diseño. Confirmar nombres, cobertura, logotipos, siglas y redes. No importar sin revisión el catálogo de inscripciones: incluye duplicados y respuestas libres. |
| Agenda | **Taller de liderazgo juvenil, 10 de julio de 2027, y encuentro de Saltillo, 17 de julio, horario incluido, son ejemplos. No publicarlos.** CONAJEBA sí anuncia 26–30 de julio de 2027, Torreón, Coahuila. Comprobar vigencia de inscripciones. |
| Devocionales | Octubre de 2026: serie Eterno, selección de episodios contrastados con Spotify y YouTube. El destacado del 30 de octubre representa el estado histórico, no la campaña actual. Enero de 2026: arte de muestra del PDF; confirmar versión final, días y enlaces por episodio. Hasta entonces se muestra el acceso a canales, no una lista inventada. |
| Medios | Confirmar autorización de fotografías para portada, licencias de fuentes y cartografía, enlaces originales de cada publicación y perfil de Facebook definitivo. Confirmar dominio público de Campus: el recibido es **staging**. |

## Mapa de navegación e inventario

`01 · Portal UNBJ` — buscar por nombre o ID. Las rutas son propuestas para el sitio nuevo, no páginas verificadas en producción.

| Página o estado | 1440 | 834 | 390 |
|---|---|---|---|
| `/` Inicio | `w98X5` | `FYpjJ` | `w0N8ed` |
| `/conocenos/` y `#federaciones` | `Z3VzGt` | `JabeN` | `bOWEA` |
| `/calendario/?vista=mes` | `G0JtMc` | `vUUZ3` | `OvIAs` |
| `/calendario/?vista=lista` | `N0FPM` | `f7NTA` | `aKWZR` |
| `/campanas/` | `umvjV` | `o5EFw1` | `blSjE` |
| `/campanas/eterno-2026/` | `zJ00s` | `W9XeV` | `Klkb9` |
| `/campanas/oracion-y-ayuno-2026/` | `E9FbJv` | `L1WeP` | `AkVZR` |
| `/404.html` | `ogedV` | `C7DVki` | `Hw28W` |

`02 · Interacciones` — son estados de las rutas anteriores, no rutas adicionales.

| Estado | 1440 | 834 | 390 |
|---|---|---|---|
| Menú | `Difj5` | `o1Fl8t` | `Hw0Hx` |
| Galería / CONAJEBA en plataformas | `sW16l` | `XnNjN` | `K8chVv` |
| Filtros | `FfXyR` | `BqERb` | `c9zrR` |
| Resultado filtrado | `b8XGA9` | `f1RUZ` | `k2Hocs` |
| Detalle de actividad | `iTWKV` | `INnpQ` | `J3tHL` |
| Directorio en lista | `T3xi1` | `G1nXIo` | `E2EJs` |
| Campaña activa | `JXpkp` | `O1uLr` | `VtsCO` |
| Video de episodio | `oq8lc` | `UPirP` | `Y4Zyz` |
| Carga, vacío y errores | `aEcYU` | `IdkqM` | `C2Slp` |

`03 · Sistema UNBJ` — fundaciones `F2iOt`, acciones `Nfrkr`, responsive `X9EZn`, consulta `vyKJN`. Botón `N47FlL`, buscador `O8Hjq0`, selector `UahyA`, actividad `k9OUh`, enlace `Krv42`. En orden escritorio / tablet / móvil: cabecera `lsu9B / GIxXI / k5kae6`, pie `KIKHq / pEmsI / XRoXN`, tarjetas de octubre `OnrLy / wGf1G / r6Fhk`, enero `YD58h / ITD5w / U6idEy`, mensajes `Fz4vt / zHsCr / BVFKo`.

### Continuidad con el sitio anterior

- El sitio actual es una portada de evento con fragmentos `#instagram`, `#calendario`, `#galeria` y páginas `/fotos/[dia]` en el repositorio. Retener anclas útiles o remitirlas a su bloque nuevo; comprobar las rutas antiguas por día antes de retirar nada. No redirigir en bloque a una galería sin asegurar un destino equivalente.
- De Inicio a `#actividades` y luego al calendario completo; desde el aviso de CONAJEBA al portal externo de paquetes. Desde Conócenos al mapa y al directorio, no a un formulario interno. Desde Campañas a la serie, al episodio y al proveedor. `#plataformas` y `#comunidad` son bloques de Inicio, no duplicar rutas. El menú y pie enlazan a los mismos destinos.

## Implementación por bloques · Astro estático + React

1. **Base:** layout Astro con `lang="es-MX"`, enlace de salto, único `main`, títulos y metadatos por ruta. Reutilizar tokens y tipografía de marca si se confirma licencia. Ancho interior máximo de 1280 px, márgenes de referencia 80/40/20; usar grid y flujo, no escalar el frame. Las fotos se recomponen en móvil; reservar su proporción. Marcar como decorativos sellos e imágenes redundantes. Optimizar con `astro:assets`, servir el tamaño necesario y diferir fotos inferiores. No cargar las tres webs en iframes: son capturas con enlace.
2. **Navegación:** el logotipo lleva a Inicio. Cabecera visible al llegar, se retira al bajar y vuelve al subir, al recibir foco o al abrir menú. Botón Plataformas con `aria-expanded`; a ancho insuficiente, diálogo móvil completo, cierre visible, Escape, foco inicial y retorno al disparador. En 320 px abreviar WhatsApp a icono con nombre accesible si hace falta. No usar el color como único indicador. El carrusel de plataformas es un acordeón con botones: el panel abierto muestra descripción, acción y captura correspondiente. No cambiar automáticamente la selección al pasar el puntero.
3. **Datos y agenda:** no reutilizar el programa interno de plenarias como agenda anual. Crear colección validada de actividades: `id`, título, inicio/fin ISO, zona IANA, ubicación, modalidad, categoría, visibilidad, imagen y destino discriminado (ficha, campaña, curso, inscripción o transmisión). Separar datos de ejemplo del contenido publicado. Fuente manual compartida por Inicio y Calendario. Mostrar hasta tres próximas actividades ordenadas; al agotar el mes, permitir cambiarlo, revisar el pasado y limpiar filtros. Conservar fecha, vista y filtros en URL. Mes de lunes a domingo; un evento de varios días cuenta una vez. En móvil, el día con punto tiene una etiqueta con cantidad; al seleccionar, actualizar lista inferior y anunciar el resultado. La ficha permite descargar `.ics` con zona correcta. Para eventos de día entero, fin exclusivo al día siguiente. Sin JS entregar una lista y enlaces funcionales. No depender de una reconstrucción para ocultar convocatorias vencidas: comprobar vigencia al hidratar y programar recompilación editorial.
4. **Directorio:** usar `entidades-naranja.svg` como referencia de geometría, no `mapa-naranja.png` como control. Asociar identificadores estables de entidad a una o varias federaciones. Selección bidireccional mapa/listado; búsqueda insensible a acentos y siglas; estado, cantidad y mensaje vacío explícitos. Contorno y texto de selección además del naranja; alternativa nativa por estado y listado completo por teclado. No publicar enlaces ficticios o datos privados. `entidades.svg` proviene de [mexicoHigh.json](https://github.com/angelnmara/geojson/blob/master/mexicoHigh.json); revisar procedencia y derechos o sustituir por límites oficiales autorizados.
5. **Campañas:** generar rutas por slug, fechas y episodios ordenados con identificador, título, autor y URL por proveedor. Destacar solo campañas vigentes. Sin campaña activa, mostrar archivo; sin episodio del día, último publicado, sin fabricar uno en fines de semana. Reproducir un solo episodio a la vez sin autoplay. Los controles dibujados son esquemas: usar embeds oficiales con título y alternativa externa. Reservar el área del reproductor antes de cargarlo; mostrar reintento o enlace si está bloqueado. Para enero, incorporar la lista y el reproductor de Eterno al recibir enlaces. No pedir cuenta, guardar progreso ni favoritos.
6. **Redes y movimiento:** selección manual de publicaciones y contenidos de plataformas mediante datos locales con `imagen`, `alt`, `enlace`, `orden` y vigencia. Separar el adaptador para futuras APIs; no hace falta backend nuevo. Etiquetar el CTA como canal, no chat. Mantener visible el contenido inicial y sin JS. Solo con `prefers-reduced-motion: no-preference`, entrada de fotos 16 px / 500 ms escalonada 70 ms, revelado único con IntersectionObserver, rotación corta de sellos al entrar y fundido de capturas al elegir plataforma. Sin parallax forzado ni captura del scroll. Foco inmediato, transiciones específicas de 150 ms y presión 0.96. Con movimiento reducido, eliminar desplazamientos y rotaciones.

## Origen del contenido

- [Campus de prueba](https://campus-unbj-staging.vercel.app/), [Galería UNBJ](https://galeria.unbj.app/) y [CONAJEBA 2027](https://conajeba2027.com/): capturas `web1.jpg`, `web0.jpg`, `web2.jpg` respectivamente. Referencia: `unbj-page-assets/portal/`. La cifra de fotos corresponde al álbum en la captura, no al total permanente.
- [Instagram](https://www.instagram.com/unbjmx/) · [Facebook compartido](https://www.facebook.com/share/18zs37UpEw/?mibextid=wwXIfr) · [Spotify](https://open.spotify.com/show/4Oc9AiblXSoXH8s2fyX8tn) · [YouTube](https://youtube.com/@unionnacionaljuvenilbautis603) · [WhatsApp](https://whatsapp.com/channel/0029Va6l4e04IBhCKrZIih1C).
- Eterno: [20 · Carolina Ayala](https://open.spotify.com/episode/150TIdgTAlmcSjLswDic2X), [19 · Josué Blanco](https://www.youtube.com/watch?v=2AUPF3MgnQg), [18 · María José Canul](https://www.youtube.com/watch?v=bkGqQUwF-kg), [17 · Clau Olivas](https://www.youtube.com/watch?v=K14b_tNr6Dk), [16 · Keren Chablé](https://www.youtube.com/watch?v=mnFZX92u8kU). `eterno.jpg` pertenece al episodio 20, no es una portada genérica oficial; sustituir por la de campaña al recibirla. `oracion.jpg` deriva del manual, no confirma la programación real.
- Fotos de Galería UNBJ, álbum Como el Alba: `45` = `_DSC8966.JPG`, `34` = `_DSC8928.JPG`, `279` = `IMG_1010.jpg`, `186` = `IMG_1884.jpg`, `74` = `_DSC9023.JPG`, `187` = `IMG_1886.jpg`, `281` = `IMG_1025.jpg`, `53` = `_DSC8984.JPG`, `78` = `_DSC9031.JPG`, `193` = `IMG_1900.jpg`, `248` = `IMG_8282.jpg`, `309` = `IMG_6723.JPG`, `315` = `IMG_6758.JPG`. Sufijo `m` = monocroma. Usar archivos locales autorizados, no URLs firmadas temporales.

## Verificación

Revisadas composiciones de Pencil, capturas de detalle y las tres portadas exportadas. Sin solapamientos de frames raíz ni recortes de texto o controles detectados con instancias resueltas. Las fotografías laterales se cortan deliberadamente. Contraste WCAG sobre sólidos: tinta/hueso 13.78:1, tinta/oro 6.15:1, naranja oscuro/hueso 5.24:1, naranja oscuro/blanco 6.48:1, secundario/hueso 5.94:1. Comprobar texto sobre imágenes y foco en el navegador real.

**Pendiente al implementar:** `npm run build`; revisar 320, 390, 834 y 1440 px, a ambos lados de cada quiebre, ampliación al 200 %, teclado, lector de pantalla, movimiento reducido y sin JS. Probar enlaces, filtros combinados, cambio de año, múltiples eventos por día, cierre de diálogos, botones de 44 px, retorno de foco y proveedores bloqueados. No se realizó prueba de interacción del rediseño, auditoría de diff ni despliegue: no existe todavía una implementación de estas pantallas.
