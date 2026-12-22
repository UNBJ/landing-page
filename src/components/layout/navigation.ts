import type { RedSocial } from '../../contracts/portal'
export const sections = [
  ['Conócenos', '/conocenos/'], ['Calendario', '/calendario/'], ['Campañas', '/campanas/'],
] as const

export const socialIcon = {
  WhatsApp: 'whatsapp', YouTube: 'youtube', Facebook: 'facebook', Spotify: 'spotify', Instagram: 'instagram',
} as const

export function channel(redes: RedSocial[]) {
  return redes.find(red => red.nombre === 'WhatsApp')!
}
