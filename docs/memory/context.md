# Contexto — unbj-page

Portal público de la Unión Nacional Bautista de Jóvenes (https://unbj.cnbm.mx/). Producto en [PRODUCT.md](../../PRODUCT.md).

## Estado (2026-12-28)

- `main`: landing de CONAJEBA 2026 «Como el Alba».
- `task/portal-unbj-v2`: portal permanente «Un Latir por el Reino», bloques 0–8 terminados y subidos a GitHub. **Falta la aprobación para integrar en `main`** y publicar.
- Al integrar se retiran de Inicio el programa, el croquis y los grupos devocionales de 2026. `/fotos/[dia]/` se conserva.
- Rediseño v3 (página 07 del `.pen`) por partes: Inicio, encabezado, Conócenos y Calendario listos en local; faltan la ficha de CONAJEBA y redirigir `/fotos/` a la galería. `campus.unbj.app` está confirmado; la plataforma sigue en desarrollo y su imagen es una vista previa. Pendientes de contenido: federaciones, misión y visión (solo en `demo.ts`) y revisar nombres y cargos de la directiva.
- Pendientes editoriales y pruebas manuales: [03-estado.md](../tasks/portal-unbj-v2/03-estado.md).

## Stack y comandos

npm · Node ≥ 22.12 · Astro 6 estático · islas React 19 · TypeScript estricto · pruebas con `node:test`. Diseño en Pencil (`unbj-page.pen`).

| Comando | Uso |
|---|---|
| `npm ci` | Instalar según el lockfile. |
| `npm run dev` / `npm run dev:demo` | Servidor local con datos de producción / de ejemplo. |
| `npm run typecheck` | `astro check`. |
| `npx astro build` | Compilar a `dist/` con las fotos ya guardadas. |
| `npm test` | Pruebas. Requiere un `dist/` recién compilado. |
| `npm run build` | Sincroniza R2 y compila. **Solo con credenciales de R2.** |

## Mapa

- `src/pages/`: `/`, `/conocenos/`, `/calendario/`, `/campanas/`, `/campanas/[slug]/`, `/fotos/[dia]/`, 404 y sitemap.
- `src/components/`: `home`, `conocenos`, `calendario`, `campanas`, `layout`, `brand`, `ui`. `GalleryGrid` y `Lightbox` son de `/fotos/`.
- `src/contracts/portal.ts`, `src/lib/`, `src/data/portal/`: contratos, lógica y contenido.
- `src/assets/portal/`: imágenes del sitio. `unbj-page-assets/`: imágenes que usa el `.pen`; mantener junto a él.
- `src/data/schedule.json` y `devotional-groups.json`: datos de 2026, sin uso en esta rama; `main` sí los usa. Conservar hasta integrar el portal. El croquis del campus (`public/croquis-campus.*`) ya se eliminó de esta rama. Los grupos de WhatsApp de `devotional-groups.json` ya no están vigentes: no reutilizar los enlaces.
- `images/`: lona con los logos de las federaciones, referencia para el directorio.
- `pendiente-revision/`: diseños de 2026 [por revisar para eliminar](../../pendiente-revision/README.md).

## Despliegue

Manual: subir **todo** el contenido de `dist/`, incluida `_astro/`, al `public_html` de `unbj.cnbm.mx` en Hostinger.
