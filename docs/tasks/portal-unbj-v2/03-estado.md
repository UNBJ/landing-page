# Estado de tarea — portal-unbj-v2

- **Rama:** `task/portal-unbj-v2`
- **Worktree:** ninguno en el equipo actual; se trabaja en la raíz del repositorio (el original estaba en el equipo del desarrollador anterior)
- **Nivel de autonomía:** Nivel 1 (Asistido)
- **Estado actual:** **Bloques 0–8 completados y verificados con auditoría cruzada independiente (AGY sobre implementación Codex)** — esperando **Punto de Aprobación 3 (Portal completo)** antes de integrar localmente en `main`, promover decisiones a `docs/memory/` y cerrar el worktree. **Rama subida a GitHub; sin integración en `main` ni despliegue en Hostinger.**
- **Reverificación (2026-12-28, clon limpio en Windows, Node 24.12):** `astro check` sin errores, 11 páginas compiladas, 28/28 pruebas. `npm ci` reporta 23 vulnerabilidades (2 críticas), sin analizar.

## Traspasos y checks ejecutados
- [x] Apertura de worktree aislado (`wt-task open portal-unbj-v2`) y copia de `handoff.md` sin alterar la raíz
- [x] **Checkpoint #1** — `01-brief.md` (`t38`) y `02-ui-handoff.md` (`t39` vía Pencil MCP solo lectura) aprobados (2026-12-21)
- [x] **Bloques 0–2** — Contratos `astro/zod`, separación demo/prod, SVG originales desde `unbj-page.pen`, sistema de diseño e Inicio completo (`t3b`, `t3c`, `t3d` cerrados con `hc kill`)
- [x] **Punto de Aprobación 2** — Inicio validado visualmente y aprobado por el usuario (2026-12-22)
- [x] **Bloques 3, 4, 5 y 6 (en paralelo sobre rutas disjuntas):**
  - Bloque 3 (`/conocenos/` y `#federaciones`): `impl-b3-conocenos` (`t3f`, `impl-heavy`, cerrado con `hc kill`)
  - Bloque 4 (`/calendario/` Mes/Lista, filtros, URL, `.ics`): `impl-b4-calendario` (`t3g`, `impl-heavy`, cerrado con `hc kill`)
  - Bloques 5–6 (`/campanas/`, `/campanas/eterno-2026/`, `/campanas/oracion-y-ayuno-2026/`, `/404.html`, `/sitemap.xml`, `robots.txt`): `impl-b56-campanas-seo` (`t3h`, `impl-heavy`, cerrado con `hc kill`)
- [x] **Suite ampliada de pruebas** (`tests/portal/features.test.ts` + `build-smoke.test.ts`): `fast-tests-portal` (`t3j`, `impl-fast`, cerrado con `hc kill`)
- [x] **Bloques 7 y 8 — Auditoría cruzada independiente (`verificar-producto` por AGY / Gemini)** + remediación de bloqueantes (`fast-fix-fotos` `t3k` y `fast-fix-cal-cls` `t3m`, ambos cerrados con `hc kill`) + re-verificación completa
- [ ] **Punto de Aprobación 3** — Aprobación expresa del usuario para integrar localmente en `main`, promover memoria en `docs/memory/` y cerrar worktree (`wt-task close portal-unbj-v2`)

## Inventario de archivos del portal v2 (Bloques 0–8)
- **Configuración y scripts:** `package.json`, `package-lock.json` (`typescript 5.9.3`, `@astrojs/check 0.9.6`, scripts `typecheck`, `test`, `dev:demo`), `public/robots.txt`
- **Contratos, lógica, datos y recursos:** `src/contracts/portal.ts`, `src/lib/{portal-logic.ts,portal-data.ts,portal-assets.ts}`, `src/data/portal/{prod.ts,demo.ts}`, `src/assets/portal/*`
- **Sistema de diseño y marcas:** `src/styles/{tokens.css,base.css,motion.css}`, `src/layouts/BaseLayout.astro`, `src/components/brand/{UnLatirLogo,LealtadACristo,MonogramaLR}.astro`, `src/components/ui/{Icons.tsx,icons-LICENSE.txt}`
- **Navegación y pie:** `src/components/layout/{SiteHeader.astro,SiteHeaderNav.tsx,header.css,navigation.ts,SiteFooter.astro}`
- **Inicio (Bloque 2):** `src/pages/index.astro`, `src/components/home/{Hero,Notice,Agenda,About,Congress,Campaigns,Community}.astro`, `src/components/home/{Platforms.tsx,platforms.css}`
- **Conócenos y federaciones (Bloque 3):** `src/pages/conocenos.astro`, `src/components/conocenos/{Directorio.tsx,Mapa.tsx,entidades.ts,directorio.css}`
- **Calendario (Bloque 4):** `src/pages/calendario.astro`, `src/components/calendario/{Calendar.tsx,Interactive.tsx,Month.tsx,Events.tsx,Dialog.tsx,calendar-utils.ts,ics.ts,calendar.css}`
- **Campañas, devocionales, 404 y SEO (Bloques 5–6):** `src/pages/campanas/{index.astro,[slug].astro}`, `src/pages/404.astro`, `src/pages/sitemap.xml.ts`, `src/components/campanas/{Devocionales.tsx,PortalPage.astro,embed-utils.ts,fechas.ts,devocionales.css}`
- **Continuidad galería histórica:** `src/pages/fotos/[dia].astro` (`lang="es-MX"`, skip-link `#contenido`, `canonical` con barra final, retorno a `/#galeria`, 881 fotos R2 preservadas en `src/data/photos.json`)
- **Pruebas:** `tests/portal/{portal.test.ts,features.test.ts,build-smoke.test.ts,node-test.d.ts}`

## Evidencias de verificación cruzada (Bloque 8 · 2026-12-22 · Auditor: AGY / Gemini)

### 1. Compilación, tipos y pruebas automatizadas
- `npm run typecheck` (`astro check`): **56 archivos · 0 errores, 0 advertencias, 0 hints**.
- `npm run astro -- build`: **11 páginas + `sitemap.xml` compiladas en 4.62 s**, 27 imágenes `.webp` optimizadas en `dist/_astro/`, **0 assets demo** emitidos en producción.
- `npm test` (`node --test tests/**/*.test.ts`): **28/28 aprobadas** en 462 ms (contratos `astro/zod`, separación demo/prod, `.ics` con zona IANA y `DTEND` exclusivo, URL/semanas lunes–domingo, embeds Spotify/YouTube sin autoplay, 32 entidades, guarda de 881 fotos R2, accesibilidad estructural sin JS y cero fugas demo/staging en TODOS los HTML y XML de `dist/`).

### 2. Verificación funcional, visual y responsive en Chromium real (Playwright)
- **Responsive (`320, 360, 375, 390, 430, 768, 834, 1024, 1280, 1440, 1920 px`) + zoom 200 % (`640 px`):** **0 desbordamientos horizontales** y **0 errores de consola** en las 9 rutas (`/`, `/conocenos/`, `/calendario/` mes y lista, `/campanas/`, `/campanas/eterno-2026/`, `/campanas/oracion-y-ayuno-2026/`, `/404.html`, `/fotos/lunes/`).
- **Flujo E2E Conócenos:** mapa SVG de 32 entidades normalizadas (`37` trazados totales con pines/controles), búsqueda sin acentos (`norte` → FJBNC), estado vacío (`Sin coincidencias` + `Borrar búsqueda`), alternancia bidireccional `Ver listado por estado` ↔ `Ver mapa`.
- **Flujo E2E Calendario:** cambio Mes ↔ Lista persistido en URL, diálogo de filtros (`Federaciones` + `Presencial` → `Ver 1 actividad`), restauración de 2 chips tras recarga completa, apertura de detalle de actividad regional, descarga real de `saltillo.ics` + aviso explícito «Abre el archivo .ics en tu calendario y confirma que quieres agregar la actividad.», Escape, diferenciación `Sin resultados con estos filtros` vs `Sin actividades este mes`.
- **Flujo E2E Campañas / Eterno:** episodio inicial 20 en `open.spotify.com/embed/episode/...`, cambio a episodio 19 desmontando el medio anterior y cargando `youtube-nocookie.com/embed/...` sin `autoplay=1`, actualización conjunta de fila `Seleccionado` y enlace visible `Abrir en YouTube`.
- **Sin JavaScript (producción):** todas las rutas entregan `lang="es-MX"`, `h1=1`, `main=1`, enlace de salto `#contenido`, contenido útil y enlaces funcionales (incluidos `/calendario/` en lista, `/campanas/eterno-2026/` enlaces a proveedores y `/404.html`).

### 3. Métricas de laboratorio en producción (`npm run preview` sobre `dist/`, Chromium 1440×900)
*Nota: mediciones de laboratorio en `127.0.0.1`, no Core Web Vitals de campo.*

| Ruta | LCP | CLS | DOM Complete | Transfer | Zoom 200 % overflow | Canonical |
|---|---:|---:|---:|---:|---|---|
| `/` | 520 ms | 0.0390 | 642 ms | 657 KB | No | `https://unbj.cnbm.mx/` |
| `/conocenos/` | 240 ms | 0.0003 | 384 ms | 236 KB | No | `https://unbj.cnbm.mx/conocenos/` |
| `/calendario/` | 220 ms | 0.0001 | 362 ms | 57 KB | No | `https://unbj.cnbm.mx/calendario/` |
| `/campanas/` | 260 ms | 0.0008 | 385 ms | 143 KB | No | `https://unbj.cnbm.mx/campanas/` |
| `/campanas/eterno-2026/` | 280 ms | 0.0060 | 1256 ms | 389 KB | No | `https://unbj.cnbm.mx/campanas/eterno-2026/` |
| `/campanas/oracion-y-ayuno-2026/` | 288 ms | 0.0005 | 523 ms | 57 KB | No | `https://unbj.cnbm.mx/campanas/oracion-y-ayuno-2026/` |
| `/404.html` | 200 ms | 0.0009 | 346 ms | 74 KB | No | `https://unbj.cnbm.mx/404/` |

## Hallazgos de auditoría cruzada (`verificar-producto`)

### Bloqueantes detectados y resueltos antes de Punto 3
1. **Accesibilidad en plantilla heredada `/fotos/[dia].astro`:** conservaba `lang="es"`, carecía de skip-link `#contenido` y de barra final en `canonical`. Corregido por `fast-fix-fotos` (`t3k`) y re-verificado con 28/28 pruebas en verde.
2. **Salto de diseño (`CLS = 0.2535`) en `/calendario/` al hidratar:** `Calendar.tsx` reemplazaba el SSR corto por un estado de carga y luego por la rejilla mensual desplazando el pie. Corregido por `fast-fix-cal-cls` (`t3m`) reservando altura estable; re-medido en producción en **`CLS = 0.0001`**.
3. **Bloqueantes ya cerrados en Bloque 2:** caché Vite `jsxDEV` en `dev:demo`, acotado de `import.meta.glob` en `portal-assets.ts` para excluir assets demo de `dist/_astro/`, y colapso de `.menu-lion` en menú tablet (834 px).

### Menores / pruebas no ejecutadas (declaradas con transparencia)
- **Lighthouse CLI (`>=90 / >=95 / >=95 / >=95`):** **Pendiente** — `lighthouse` no está instalado en el entorno y se respetó la restricción de `handoff.md` de no instalar herramientas adicionales. Se sustituyó parcialmente con mediciones reales de laboratorio en Chromium (LCP 200–520 ms, CLS ≤ 0.039, 0 errores, zoom 200 %, sin JS).
- **Lector de pantalla humano (VoiceOver / NVDA) y reproducción externa real en Spotify/YouTube con cookies/bloqueadores de terceros:** **Pendientes de validación manual en dispositivo real** antes de publicar.
- **Pipeline completo `npm run build` (con `scripts/sync-photos.js` contra R2):** **No ejecutado en el worktree** para evitar sobrescribir `src/data/photos.json` (881 fotos preservadas) sin credenciales R2 activas.
- **Preexistente:** 22 vulnerabilidades reportadas por `npm ci` en el lockfile heredado (no introducidas por esta iniciativa).
- **Fuentes sustitutas activas:** `DM Sans`, `Newsreader Italic` y `Bodoni Moda` mientras no existan licencias web de Satoshi / Self Modern Italic / Erstoria.

## Pendientes editoriales antes de publicar (bloquean lanzamiento público, no integración local)
- Confirmación de cifra `43` federaciones y sellos (`fed-naranja.png`, `fed-tinta.png`, `fed.png`), más directorio oficial, siglas, territorios, logotipos y redes.
- Textos oficiales de presentación, misión y visión, y agenda anual completa 2027.
- URL productiva de Campus Virtual (la recibida es staging), perfil definitivo de Facebook, enlaces de publicaciones de redes y vigencia/paquetes de CONAJEBA 2027.
- Portada oficial de Eterno (`eterno.jpg` corresponde al episodio 20) y catálogo confirmado de enero (Oración y Ayuno).
- Derechos/licencias de fotografías de Galería UNBJ, fuentes de marca y cartografía (`mexicoHigh.json`).

## Métricas y aprendizaje
- **Preview autorizado en Vercel (2026-12-22):**
  - Entorno / proyecto: `raulcanuldev-6567s-projects/unbj-portal-preview` (Opción B con fixtures de demostración, paquete estático aislado).
  - URL verificada en vivo: `https://unbj-portal-preview.vercel.app` (deployment `8CTc2M646dqZAPmDmpgHNgYE2AHG`).
  - Protecciones comprobadas: cabecera `X-Robots-Tag: noindex, nofollow`, `<meta name="robots" content="noindex, nofollow">`, `robots.txt` (`Disallow: /`) y `sitemap.xml` omitido.
  - Rutas validadas en Chromium contra la URL en vivo: `/` (200), `/conocenos/` (200, mapa interactivo con 37 trazados), `/calendario/?vista=mes&mes=2027-07` (200), `/campanas/` (200), `/campanas/eterno-2026/` (200), `/campanas/oracion-y-ayuno-2026/` (200), `/fotos/lunes/` (200), ruta inexistente (404 personalizada). 0 errores de consola, 0 imágenes rotas, 0 desbordamientos.
  - Integridad local: worktree restaurado y `npm test` confirmado en **28/28**; `main`, Hostinger y Cloudflare R2 sin cambios.
- **Rondas de retrabajo y causa:** 0 rondas por brief/diseño; 3 correcciones acotadas por código/auditoría (`.menu-lion` tablet, `fotos/[dia].astro` a11y, `/calendario/` CLS), todas cerradas en <45 s cada una.
- **Candidatos a promover a `docs/memory/` tras aprobación de integración (3–5 líneas máx.):**
  - Contratos locales validados con `astro/zod` en `src/contracts/portal.ts` y separación estricta `prod.ts` / `demo.ts` (Vite excluye `demo.ts` y `import.meta.glob` excluye assets demo de `dist/`).
  - En worktrees locales usar `npm run astro -- build` para compilar sin ejecutar `scripts/sync-photos.js` (que sobrescribe `src/data/photos.json` vacío sin credenciales R2).
  - Referenciar `PRODUCT.md` y `docs/portal-unbj/v2/README.md` como fuentes vivas en `docs/memory/context.md`.
