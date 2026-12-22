import type { APIRoute } from 'astro'
import { getPortalData } from '../lib/portal-data'

export const prerender = true

export const GET: APIRoute = async () => {
  const { campanas } = await getPortalData()
  const paths = [
    '/', '/conocenos/', '/calendario/', '/campanas/',
    ...campanas.map(({ slug }) => `/campanas/${slug}/`),
    ...['lunes', 'martes', 'miercoles', 'jueves'].map(dia => `/fotos/${dia}/`),
  ]
  const urls = paths.map(path => `  <url><loc>https://unbj.cnbm.mx${path}</loc></url>`)
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
