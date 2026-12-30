# Arquitectura — unbj-page

- **Límites:** sitio estático sin backend, CMS, cuentas ni base de datos. Astro genera el HTML; React solo en islas con `client:load`: menú, plataformas, directorio, calendario, devocionales y galería. El contenido esencial debe funcionar sin JavaScript.
- **Flujo de datos:** `data/portal/{prod,demo}.ts` → validación con `astro/zod` en `contracts/portal.ts` → `getPortalData()` → páginas. La compilación falla si hay IDs repetidos, referencias rotas o fechas inválidas. Los tipos se infieren de los esquemas.
- **Campañas:** un archivo por campaña en `data/portal/campanas/`, reunidos en su `index.ts`; `prod.ts` los importa y valida. Cada episodio lleva enlace de YouTube, de Spotify o ambos (`enlaces`); la interfaz muestra primero el video. Para una campaña nueva: crear el archivo y añadirlo al índice.
- **Producción y demo:** `demo.ts` solo se carga en desarrollo con `PUBLIC_UNBJ_DEMO=1`. Las pruebas revisan que `dist/` no contenga datos provisionales.
- **Fechas:** ISO con desfase y zona IANA; el fin es exclusivo (en días completos, la medianoche siguiente).
- **Imágenes:** para usar una nueva en producción hay que añadirla al `import.meta.glob` de `lib/portal-assets.ts`; si no, el build falla.
- **Fotos:** `scripts/sync-photos.js` lista el bucket R2 y reescribe `data/photos.json`. Lista hasta 1,000 objetos por día, sin paginar. Las URLs son públicas.
- **Secretos:** solo en `.env` (ver `.env.example`), nunca en el repositorio ni en los expedientes.
