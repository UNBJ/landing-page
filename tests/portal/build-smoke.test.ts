import { test } from 'node:test'
import assert from 'node:assert/strict'

// node-test.d.ts solo declara las firmas básicas y el proyecto no instala @types/node.
const fsModule: string = 'node:fs'
const { existsSync, readFileSync, readdirSync }: {
  readdirSync(path: URL, options: { recursive: true }): string[]
  existsSync(path: URL): boolean
  readFileSync(path: URL, encoding: 'utf8'): string
} = await import(fsModule)
const prueba: (nombre: string, ejecutar: (t: { skip(motivo: string): void }) => void) => void =
  test as unknown as typeof prueba
const verificar = assert.ok as (valor: boolean, mensaje: string) => void

const archivo = (ruta: string) => new URL('../../' + ruta, import.meta.url)

test('el catálogo conserva al menos 800 fotos distintas de R2', () => {
  const catalogo: Record<string, { url: string }[]> = JSON.parse(
    readFileSync(archivo('src/data/photos.json'), 'utf8'),
  )
  const fotos = new Set(Object.values(catalogo).flat()
    .map(foto => foto.url)
    .filter(url => /^https:\/\/pub-52e33ca2d40c45a89ac41912f69e7bdb\.r2\.dev\/[^?#]+\.(?:jpe?g|png|webp)$/i.test(url)))
  verificar(fotos.size >= 800, `Solo hay ${fotos.size} fotos R2 en photos.json. Revisa sync-photos.js antes de publicar.`)
})

const rutas = [
  '/', '/conocenos/', '/calendario/', '/campanas/', '/campanas/eterno-2026/',
  '/campanas/oracion-y-ayuno-2026/', '/fotos/lunes/', '/fotos/martes/', '/fotos/miercoles/', '/fotos/jueves/',
]
const leer = (ruta: string) => readFileSync(archivo('dist' + ruta), 'utf8')

function compilado(nombre: string, comprobar: () => void) {
  prueba(nombre, t => {
    if (!existsSync(archivo('dist/'))) return t.skip('Ejecuta npm run astro -- build para generar dist/')
    comprobar()
  })
}

function cuerpoEstatico(html: string) {
  const estatico = html.replace(/<!--[\s\S]*?-->|<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
  return estatico.split(/<body\b[^>]*>/i)[1] ?? ''
}

for (const ruta of [...rutas, '/404.html']) {
  compilado(ruta + ' tiene idioma, salto al contenido y estructura única sin JavaScript', () => {
    const html = leer(ruta.endsWith('/') ? ruta + 'index.html' : ruta)
    const cuerpo = cuerpoEstatico(html)
    verificar(/<html\b[^>]*\slang=["']es-MX["']/.test(html), 'Falta lang="es-MX"')
    verificar(/<a\s[^>]*?\bhref=["']#contenido["']/.test(cuerpo), 'Falta el salto a #contenido')
    verificar(/<[a-z][^>]*\sid=["']contenido["']/.test(cuerpo), 'Falta #contenido')
    assert.equal(cuerpo.match(/<main(?=[\s>])/gi)?.length, 1)
    assert.equal(cuerpo.match(/<h1(?=[\s>])/gi)?.length, 1)
  })
}

compilado('robots anuncia el sitemap con las diez URLs canónicas de producción', () => {
  verificar(/^Sitemap: https:\/\/unbj\.cnbm\.mx\/sitemap\.xml\s*$/mi.test(leer('/robots.txt')), 'Falta Sitemap en robots.txt')
  const xml = leer('/sitemap.xml')
  assert.doesNotMatch(xml, /404|staging/i)
  const urls = Array.from(xml.matchAll(/<loc>([^<]*)<\/loc>/g), m => m[1].trim())
  assert.deepEqual(urls.sort(), rutas.map(ruta => 'https://unbj.cnbm.mx' + ruta).sort())
})

compilado('ningún HTML o XML publicado contiene datos provisionales', () => {
  for (const ruta of readdirSync(archivo('dist/'), { recursive: true })) {
    if (!/\.(html|xml)$/i.test(ruta)) continue
    const contenido = leer('/' + ruta).toLowerCase()
    for (const fuga of ['campus-unbj-staging', 'taller de liderazgo juvenil', 'saltillo', 'fjbnc', 'unbj-page-assets']) {
      verificar(!contenido.includes(fuga), `Dato provisional en ${ruta}: ${fuga}`)
    }
  }
})

compilado('Conócenos presenta a la directiva y no publica misión ni visión sin confirmar', () => {
  const cuerpo = cuerpoEstatico(leer('/conocenos/index.html'))
  for (const texto of ['Sofía Miranda', 'Pastor Mizraim y Karen Baltazar', 'Jonathan Moncada', 'Evangelismo y misiones']) {
    verificar(cuerpo.includes(texto), `Falta «${texto}» en la directiva`)
  }
  verificar(!/>(Misión|Visión)</.test(cuerpo), 'Misión y visión siguen siendo propuestas')
})

compilado('las campañas listan todos sus devocionales sin JavaScript', () => {
  for (const [slug, total] of [['eterno-2026', 18], ['oracion-y-ayuno-2026', 20]] as const) {
    const cuerpo = cuerpoEstatico(leer(`/campanas/${slug}/index.html`))
    assert.equal(cuerpo.match(/class="fila /g)?.length, total)
  }
})

compilado('Calendario muestra la próxima actividad y su registro sin JavaScript', () => {
  const cuerpo = cuerpoEstatico(leer('/calendario/index.html'))
  for (const texto of ['Próxima actividad', 'CONAJEBA 2027', '26 al 30 de julio de 2027', 'https://conajeba2027.com/', 'conajeba-2027.ics']) {
    verificar(cuerpo.includes(texto), `Falta «${texto}» en el calendario`)
  }
})

compilado('la portada v2 de producción conserva el contenido sin JavaScript', () => {
  const html = leer('/index.html')
  const cuerpo = cuerpoEstatico(html)
  const texto = cuerpo.replace(/<[^>]+>|&nbsp;/gi, ' ').replace(/\s+/g, ' ')
  for (const id of ['contenido', 'congreso', 'plataformas', 'galeria', 'union']) {
    verificar(new RegExp(`<[a-z][^>]*\\sid=["']${id}["']`).test(cuerpo), `Falta #${id} sin JS`)
  }
  verificar(/<a\s[^>]*?\bhref=["']https:\/\/(?:www\.)?whatsapp\.com\/channel\/[^"']+["']/.test(cuerpo),
    'Falta el enlace al canal oficial de WhatsApp')
  for (const frase of ['Juan 17:21', '26 al 30 de julio de 2027', 'Torreón, Coahuila']) {
    verificar(texto.includes(frase), `Falta «${frase}» en la portada`)
  }

  verificar(/43\s+federaciones\./.test(texto) && cuerpo.includes('fed-naranja'), 'Faltan la cifra o el sello de las 43 federaciones')

  for (const id of ['actividades', 'comunidad']) {
    verificar(!cuerpo.includes(`id="${id}"`), `#${id} ya no va en Inicio: tiene su propia pestaña`)
  }
  verificar(/<a\s[^>]*?\bhref=["']https:\/\/conajeba2027\.com\/["']/.test(cuerpo), 'Falta el enlace para inscribirse')

  const completo = html.toLowerCase()
  for (const fuga of [
    'campus-unbj-staging.vercel.app', 'Taller de liderazgo juvenil', 'Congreso de jóvenes',
    'Saltillo', 'FJBNC', 'unbj-page-assets',
  ]) {
    verificar(!completo.includes(fuga.toLowerCase()), `Dato provisional en dist/index.html: ${fuga}`)
  }
})
