# UNBJ México · Portal web

Sitio de la Unión Nacional Bautista de Jóvenes: https://unbj.cnbm.mx/

Astro estático con islas React y TypeScript. Requiere Node 22.12 o superior.

```bash
npm ci
npm run dev        # http://localhost:4321
npx astro build    # genera dist/
npm test           # después de compilar
```

> `npm run build` sincroniza antes las fotos de Cloudflare R2. Sin credenciales en `.env`, vacía `src/data/photos.json`.

- [Estado, comandos y mapa del repositorio](docs/memory/context.md)
- [Arquitectura](docs/memory/architecture.md)
- [Producto](PRODUCT.md) y [marca](unbj-page.marca.md)
- [Reglas para agentes](AGENTS.md)
