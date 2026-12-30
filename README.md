# UNBJ México · Portal web

Portal público de la Unión Nacional Bautista de Jóvenes: actividades, campañas y devocionales, directiva, plataformas y galería de CONAJEBA.

**Sitio:** https://unbj.cnbm.mx/

> El portal «Un Latir por el Reino» todavía no está publicado: `main` conserva la landing de CONAJEBA 2026 y este README describe la rama de trabajo del portal. Ver el [estado del proyecto](docs/memory/context.md).

## Contenido

- [Inicio rápido](#inicio-rápido)
- [Comandos](#comandos)
- [Arquitectura](#arquitectura)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Páginas](#páginas)
- [Actualizar el contenido](#actualizar-el-contenido)
- [Fotos y variables de entorno](#fotos-y-variables-de-entorno)
- [Pruebas](#pruebas)
- [Despliegue](#despliegue)
- [Problemas frecuentes](#problemas-frecuentes)
- [Documentación](#documentación)

## Inicio rápido

Requiere Node 22.12 o superior y npm.

```bash
git clone https://github.com/UNBJ/landing-page.git
cd landing-page
npm ci
npm run dev
```

Abre http://localhost:4321. No hacen falta credenciales para desarrollar.

## Comandos

| Comando | Uso |
|---|---|
| `npm run dev` | Servidor local con el contenido de producción. |
| `npm run dev:demo` | Servidor local con datos de ejemplo. |
| `npm run typecheck` | Revisa los tipos. |
| `npx astro build` | Compila el sitio en `dist/` con las fotos ya guardadas. |
| `npm test` | Ejecuta las pruebas. Requiere compilar antes. |
| `npm run preview` | Muestra en local lo compilado en `dist/`. |
| `npm run sync-photos` | Actualiza el catálogo de fotos desde Cloudflare R2. |
| `npm run build` | Sincroniza las fotos y compila. |

> [!WARNING]
> No ejecutes `npm run build` ni `npm run sync-photos` sin credenciales de R2: vacían `src/data/photos.json`. Para compilar usa `npx astro build`. Si ya pasó, recupéralo con `git checkout -- src/data/photos.json`.

## Arquitectura

Es un sitio estático: no tiene servidor propio, base de datos, CMS ni cuentas de usuario. Astro genera el HTML al compilar y React solo se usa en las partes interactivas: menú, plataformas, directorio, calendario, devocionales y galería.

```mermaid
flowchart LR
  subgraph Contenido
    camp["data/portal/campanas/"] --> prod["data/portal/prod.ts"]
    prod --> demo["data/portal/demo.ts<br/>solo desarrollo"]
    r2[("Cloudflare R2")] -- sync-photos --> fotos["data/photos.json"]
  end
  contrato{{"contracts/portal.ts<br/>valida con Zod"}}
  prod --> contrato
  demo --> contrato
  contrato --> datos["lib/portal-data.ts"]
  datos --> paginas["pages/ + components/"]
  fotos --> paginas
  paginas -- astro build --> dist["dist/"]
  dist -- subida manual --> host["Hostinger"]
```

- **Contenido validado:** los textos, fechas y enlaces viven en archivos TypeScript. La compilación falla si falta un dato obligatorio, se repite un identificador o una fecha es inválida.
- **Producción y ejemplos separados:** `prod.ts` solo lleva contenido confirmado. `demo.ts` nunca se publica y las pruebas lo comprueban.
- **Funciona sin JavaScript:** el contenido esencial está en el HTML.
- **Servicios externos:** los reproductores de YouTube y Spotify se incrustan en las campañas; Campus Virtual, Galería UNBJ y el registro a CONAJEBA son sitios aparte que el portal enlaza.

**Tecnologías:** Astro 6, React 19, TypeScript estricto, Zod (incluido en Astro), CSS propio, `node:test` y Pencil para el diseño.

Más detalle en [arquitectura](docs/memory/architecture.md) y [decisiones](docs/memory/decisions.md).

## Estructura del repositorio

```text
.
├── src/
│   ├── pages/              Rutas del sitio
│   ├── layouts/            Plantilla base: metadatos y estilos
│   ├── components/
│   │   ├── home/           Inicio
│   │   ├── conocenos/      Directiva, directorio y mapa
│   │   ├── calendario/     Vistas, filtros y archivo .ics
│   │   ├── campanas/       Devocionales y reproductor
│   │   ├── layout/         Encabezado, menú y pie
│   │   ├── brand/          Logotipos
│   │   └── ui/             Iconos
│   ├── contracts/          Esquemas y tipos del contenido
│   ├── data/
│   │   ├── portal/         Contenido del portal
│   │   │   ├── prod.ts         Contenido publicado
│   │   │   ├── demo.ts         Datos de ejemplo
│   │   │   └── campanas/       Un archivo por campaña
│   │   └── photos.json     Catálogo de fotos (generado)
│   ├── lib/                Carga de datos, reglas de fechas e imágenes
│   ├── assets/portal/      Imágenes que optimiza Astro
│   └── styles/             Colores, estilos base y movimiento
├── tests/portal/           Pruebas de datos, lógica y sitio compilado
├── scripts/                Sincronización de fotos con R2
├── public/                 Archivos que se copian sin cambios
├── docs/                   Memoria del proyecto, diseño y tareas
├── unbj-page.pen           Diseño en Pencil (usa unbj-page-assets/)
└── pendiente-revision/     Diseños de 2026 por revisar para eliminar
```

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Portada, CONAJEBA, plataformas y quiénes somos. |
| `/conocenos/` | Directiva y directorio de federaciones. |
| `/calendario/` | Próxima actividad, mes y lista, con filtros. |
| `/campanas/` | Archivo de campañas por año. |
| `/campanas/[slug]/` | Devocionales de una campaña, en video o audio. |
| `/fotos/[dia]/` | Fotos de CONAJEBA 2026: `lunes`, `martes`, `miercoles` y `jueves`. |

También se generan `404.html` y `sitemap.xml`.

## Actualizar el contenido

Publica solo información confirmada. Después de cualquier cambio hay que comprobar, compilar y volver a subir el sitio: no se actualiza solo.

| Qué cambiar | Dónde |
|---|---|
| Actividades, convocatorias, directiva, federaciones, plataformas y redes | `src/data/portal/prod.ts` |
| Campañas y devocionales | `src/data/portal/campanas/` |
| Enlaces del menú | `src/components/layout/navigation.ts` |
| Colores y tipografía | `src/styles/tokens.css` |

### Agregar un devocional

Añádelo a `episodios` en el archivo de su campaña. Puede llevar enlace de YouTube, de Spotify o ambos; si tiene los dos, se muestra primero el video.

```ts
{
  numero: 1, titulo: 'Título', autor: 'Nombre', fecha: '2027-10-01',
  enlaces: {
    youtube: 'https://www.youtube.com/watch?v=ID',
    spotify: 'https://open.spotify.com/episode/ID',
  },
},
```

### Agregar una campaña

1. Copia un archivo de `src/data/portal/campanas/` y cambia sus datos. `unidad` define si se lee «Episodio 1» o «Día 1».
2. Impórtala y añádela a la lista de `campanas/index.ts`. La página se crea sola en `/campanas/<slug>/`.
3. Agrega la ruta nueva a `rutas` en `tests/portal/build-smoke.test.ts` y actualiza el número de URLs en el nombre de la prueba del sitemap.

### Agregar una imagen

1. Guárdala en `src/assets/portal/`.
2. Añade su nombre a la lista de `src/lib/portal-assets.ts`. Sin este paso se ve en desarrollo, pero la compilación falla.

## Fotos y variables de entorno

Las fotos de `/fotos/` están en Cloudflare R2 y su catálogo se guarda en `src/data/photos.json`. Solo necesitas credenciales para actualizarlo: copia `.env.example` como `.env` y complétalo.

| Variable | Descripción |
|---|---|
| `R2_ACCESS_KEY_ID` | Identificador de la clave de acceso. |
| `R2_SECRET_ACCESS_KEY` | Clave secreta. |
| `R2_ENDPOINT` | Dirección de la cuenta de R2, sin barra final. |
| `R2_BUCKET_NAME` | Nombre del bucket. Por defecto, `unbj-photos`. |
| `R2_PUBLIC_URL` | Dirección pública de las fotos. |

Nunca subas `.env` al repositorio. `.env.demo` sí se versiona: solo activa los datos de ejemplo.

## Pruebas

Antes de dar por terminado un cambio, en este orden:

```bash
npm run typecheck
npx astro build
npm test
```

Las pruebas revisan los datos, las fechas, los enlaces de los reproductores y el sitio compilado: estructura accesible, sitemap y que no se publiquen datos de ejemplo.

## Despliegue

Es manual y requiere autorización:

1. Ejecuta las comprobaciones anteriores.
2. Sube **todo** el contenido de `dist/`, incluida la carpeta `_astro/`, al `public_html` de `unbj.cnbm.mx` en Hostinger.
3. Revisa en el sitio publicado que carguen los estilos, las fotos y los reproductores.

## Problemas frecuentes

| Problema | Solución |
|---|---|
| Las pruebas fallan con `ENOENT` en `dist/` | Compila antes con `npx astro build`. |
| `Falta la imagen del portal …` al compilar | Añade la imagen a `src/lib/portal-assets.ts`. |
| `/fotos/` aparece vacío | Recupera `photos.json` con `git checkout -- src/data/photos.json`. |
| `typecheck` se queda esperando o pide instalar un paquete | Ejecuta `npm ci`. |
| Un cambio en un archivo JSON no aparece | Reinicia el servidor local. |
| El sitio publicado se ve sin estilos | Falta subir la carpeta `_astro/`. |

## Documentación

| Documento | Contenido |
|---|---|
| [Producto](PRODUCT.md) | Audiencia, alcance y decisiones de producto. |
| [Contexto](docs/memory/context.md) | Estado actual del proyecto. |
| [Arquitectura](docs/memory/architecture.md) | Datos, contratos, imágenes y compilación. |
| [Decisiones](docs/memory/decisions.md) y [aprendizajes](docs/memory/learnings.md) | Por qué se hizo así y errores conocidos. |
| [Marca](unbj-page.marca.md) y [guía de diseño](docs/portal-unbj/v2/README.md) | Identidad, textos e interfaz. |
| [Pendientes](docs/tasks/portal-unbj-v2/03-estado.md) | Contenido y pruebas que faltan antes de publicar. |
| [Cambios de diciembre de 2026](docs/cambios-2026-12-29.md) | Detalle de lo modificado el 28 y 29 de diciembre. |
| [Reglas para agentes](AGENTS.md) | Obligatorias para cualquier agente de IA. |

## Colaborar

Trabaja en una rama y abre un pull request hacia `main`. Integrar, publicar o cambiar servicios externos requiere autorización.
