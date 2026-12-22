# Portal UNBJ v2 · Punto de aprobación 1

La portada de plenarias caduca con el evento. El [portal permanente](../../../PRODUCT.md) «Un Latir por el Reino» permitirá a jóvenes de México, líderes e iglesias encontrar actividades, federaciones y devocionales sin cuenta. [Diseño v2 aprobado](../../portal-unbj/v2/README.md). **Esperar aprobación técnica antes de modificar la aplicación.**

## Alcance y entregas

- **IN · Bloques 0–2.** Preparación y contratos → sistema fluido de [marca](../../../unbj-page.marca.md) → **Inicio completo** con menú, collage, Juan 17:21, aviso vigente, hasta tres próximas actividades ordenadas, federaciones, CONAJEBA 2027, plataformas, campañas, comunidad, canal de WhatsApp, pie, interacciones y movimiento. Identificar destinos pendientes sin simularlos. **Punto 2 · Esperar validación visual.**
- **IN · Bloques 3–8.** Conócenos y directorio → Calendario → Campañas y devocionales → 404, SEO y compatibilidad → ajuste de movimiento → auditoría cruzada, correcciones y nuevas pruebas. **Punto 3 · Solicitar autorización para integrar.**
- **OUT.** Rediseño, CMS, backend, cuentas, inscripciones internas y cambios externos. Integración en `main`, push y despliegue requieren permisos expresos.

## Línea base y decisiones propuestas

npm, Node 24.5.0, Astro 6.3.5 SSG para Hostinger, islas React 19.2.6 y configuración TypeScript estricta. Resultado reportado de `npm run astro -- build` correcto en 1.31 s (5 páginas). Mantener este comando local. `npm run build` ejecuta `sync-photos.js`, que consulta R2 y puede vaciar `photos.json` (881 fotos reales) ante errores o falta de credenciales.

- **Dependencias.** Faltan `typescript`, `@astrojs/check` y scripts `typecheck`, `lint`, `test`. Añadir únicamente ambos paquetes de desarrollo. Usar `astro check`, `node:test` y revisión manual de estilo. Sin webfonts locales licenciadas, verificar licencias y saltos de DM Sans, Newsreader Italic y Bodoni Moda.
- **Migración.** Mantener anclas HTML sin JS. Ubicar `#instagram` en `#comunidad`, `#calendario` en `#actividades` con enlace a `/calendario/` y `#galeria` en Galería de `#plataformas`. Conservar `/fotos/[dia]` de lunes a jueves y retorno a `/#galeria`. Reservar `schedule.json` para plenarias históricas.
- **Contratos locales.** Inferir tipos TypeScript con `astro/zod`. Validar IDs únicos, referencias, fechas y destinos al compilar. Inicio y Calendario comparten `Actividad` (ID, título, inicio/fin ISO, zona IANA, modalidad, categoría, ubicación, imagen, visibilidad, vigencia y destino discriminado entre ficha, campaña, curso, inscripción o transmisión). Relacionar entidades con varias federaciones y campañas con episodios fechados por proveedor. Separar institución, plataformas, redes, publicaciones y convocatorias.
- **Demo y producción.** Cargar ejemplos solo en desarrollo local. Excluir de `dist/` eventos del 10 y 17 de julio de 2027, staging, enlaces ficticios y avisos vencidos. Revalidar vigencia al hidratar y recompilar al cierre. Mantener Eterno en archivo. Omitir datos sin confirmar (43 y sello, directorio, textos, Campus, inscripciones, catálogos) y recursos sin permisos (fotos, mapas).

## Responsables y aceptación

[Roster](../../memory/roster.yaml) · AGY coordina, Codex planifica y Codex/Pencil documenta. Codex `implementer_heavy` fija contratos e integra. Luego `implementer_fast` cubre datos y pruebas independientes. AGY audita a Codex y viceversa.

- [ ] Comparar capturas con Pencil a 390/834/1440 px. Sin recortes a 320–1920 px y zoom 200 %. Verificar WCAG 2.2 AA, contraste sobre `187.jpg`, teclado, Escape, retorno de foco, lector, acordeón único, movimiento reducido y navegación sin JS.
- [ ] Mapa, búsqueda y lista coinciden. La URL conserva vista, fecha y filtros. El archivo `.ics` respeta zona y fin exclusivo para días completos. Pasar de audio 20 a video 19 detiene el anterior sin autoplay. Probar respaldo con proveedores bloqueados.
- [ ] Registrar compilación, tipos, pruebas, rutas y revisión de `dist/` según el [handoff](handoff.md). Lighthouse local de producción ≥90 en rendimiento y ≥95 en accesibilidad, buenas prácticas y SEO.
