import type { Episodio } from '../../contracts/portal'

export function spotifyEmbedUrl(enlace: string) {
  if (!URL.canParse(enlace)) return null
  const url = new URL(enlace)
  const id = /^\/episode\/(\w+)\/?$/.exec(url.pathname)?.[1]
  if (url.origin !== 'https://open.spotify.com' || !id) return null
  return 'https://open.spotify.com/embed/episode/' + id
}

export function youtubeEmbedUrl(enlace: string) {
  if (!URL.canParse(enlace)) return null
  const url = new URL(enlace)
  const id = url.searchParams.get('v')
  if (!/^https:\/\/(www\.)?youtube\.com$/.test(url.origin) || url.pathname !== '/watch' ||
      !id || !/^[\w-]+$/.test(id)) return null
  return 'https://www.youtube-nocookie.com/embed/' + id
}

export function embedUrl(medio: Episodio['medio']) {
  return medio.proveedor === 'Spotify' ? spotifyEmbedUrl(medio.enlace) : youtubeEmbedUrl(medio.enlace)
}
