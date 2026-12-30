import { getImage } from 'astro:assets'
import type { Plataforma } from '../contracts/portal'

// Evitar que Astro emita los originales de demostración en el sitio estático.
type ImageModule = { default: ImageMetadata }
const assets = import.meta.glob<ImageModule>([
  '../assets/portal/{45,279m,34m,186,187,53m,campana,federaciones,web0,web1}.jpg',
  '../assets/portal/{corazon,directiva,fed,fed-naranja,fed-tinta,leon-naranja,logo-unbj,logo-unbj-white}.png',
  '../assets/portal/v2/{movil0,movil1}.jpg',
])

export async function asset(name: string) {
  const path = '../assets/portal/' + name
  if (import.meta.env.DEV && !assets[path] && /^(?:v2\/)?[\w-]+\.(jpg|png)$/.test(name)) {
    const file: ImageModule = await import(/* @vite-ignore */ path)
    return file.default
  }
  const load = assets[path]
  if (!load) throw new Error('Falta la imagen del portal ' + name)
  return (await load()).default
}

export async function optimized(name: string, width: number) {
  return (await getImage({ src: await asset(name), width, format: 'webp' })).src
}

export async function screenshots(items: Plataforma[]) {
  return Promise.all(items.map(async item => ({
    ...item, imagen: await optimized(item.imagen, 1320), movil: await optimized(item.movil, 390),
  })))
}
