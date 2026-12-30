import { z } from 'astro/zod'

const texto = z.string().trim().min(1)
const id = texto.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
const enlace = z.url({ protocol: /^https$/ })
const instante = z.iso.datetime({ offset: true })
const imagen = texto.regex(/^(?:[\w-]+\/)*[\w.-]+\.(?:png|jpe?g|svg|webp|avif)$/i)
const zona = texto.refine(value => {
  try {
    new Intl.DateTimeFormat('es-MX', { timeZone: value })
    return !/^[+-]/.test(value)
  } catch { return false }
}, 'Zona IANA inválida')

// Intervalos semiabiertos. El fin de un día completo es la medianoche siguiente.
const intervalo = { inicio: instante, fin: instante }
const cronologico = ({ inicio, fin }: { inicio: string, fin: string }) =>
  Date.parse(inicio) < Date.parse(fin)
export const Vigencia = z.strictObject(intervalo).refine(cronologico, 'Vigencia invertida o vacía')
export type Vigencia = z.infer<typeof Vigencia>

export const Destino = z.discriminatedUnion('tipo', [
  z.strictObject({ tipo: z.literal('ficha') }),
  z.strictObject({ tipo: z.literal('campana'), slug: id }),
  z.strictObject({ tipo: z.literal('curso'), enlace }),
  z.strictObject({ tipo: z.literal('inscripcion'), enlace }),
  z.strictObject({ tipo: z.literal('transmision'), enlace }),
])
export const Actividad = z.strictObject({
  id, titulo: texto, ...intervalo, zona, diaCompleto: z.boolean(),
  modalidad: z.enum(['Presencial', 'En línea']),
  categoria: z.enum(['Evento nacional', 'Campaña', 'Congreso nacional', 'Capacitación', 'Federaciones', 'Fecha especial']),
  ubicacion: texto, imagen: imagen.optional(), visible: z.boolean(),
  vigencia: Vigencia.optional(), destino: Destino,
}).refine(cronologico, 'El fin debe ser posterior al inicio')
  .refine(a => !a.diaCompleto || !zona.safeParse(a.zona).success || [a.inicio, a.fin].every(fecha =>
    new Date(fecha).toLocaleTimeString('en-GB', { timeZone: a.zona }) === '00:00:00'
  ), 'Se requieren medianoches locales')
export type Actividad = z.infer<typeof Actividad>

export const RedSocial = z.strictObject({
  nombre: z.enum(['Instagram', 'Facebook', 'Spotify', 'YouTube', 'WhatsApp']), enlace,
})
export type RedSocial = z.infer<typeof RedSocial>

export const Federacion = z.strictObject({
  id, nombre: texto, siglas: texto, territorio: texto, entidades: z.array(id).min(1),
  logo: imagen.optional(), redes: z.array(RedSocial),
})
export type Federacion = z.infer<typeof Federacion>

export const Episodio = z.strictObject({
  numero: z.int().positive(), titulo: texto, autor: texto, fecha: z.iso.date(),
  enlaces: z.strictObject({
    youtube: enlace.regex(/^https:\/\/(?:www\.)?youtube\.com\/watch\?v=[\w-]+/).optional(),
    spotify: enlace.regex(/^https:\/\/open\.spotify\.com\/episode\/[\w]+/).optional(),
  }).refine(e => e.youtube || e.spotify, 'Falta el enlace del episodio'),
})
export type Episodio = z.infer<typeof Episodio>

function unicos<T>(lista: T[], clave: (item: T) => string | number) {
  return new Set(lista.map(clave)).size === lista.length
}
export const Campana = z.strictObject({
  slug: id, nombre: texto, serie: texto, descripcion: texto, mes: texto.regex(/^\d{4}-(0[1-9]|1[0-2])$/),
  unidad: z.enum(['Episodio', 'Día']), imagen: imagen.optional(), vigencia: Vigencia.optional(),
  episodios: z.array(Episodio),
}).refine(c => unicos(c.episodios, e => e.numero), 'Episodio duplicado')
export type Campana = z.infer<typeof Campana>

const editorial = { id, orden: z.int().nonnegative(), imagen, alt: z.string(), vigencia: Vigencia.optional() }
export const Plataforma = z.strictObject({
  ...editorial, nombre: texto, descripcion: texto, movil: imagen, enlace, accion: texto,
})
export type Plataforma = z.infer<typeof Plataforma>
export const PublicacionComunidad = z.strictObject({
  ...editorial, enlace: enlace.optional(), movil: imagen.optional(), ordenMovil: z.int().nonnegative().optional(),
})
export type PublicacionComunidad = z.infer<typeof PublicacionComunidad>
export const Paquete = z.strictObject({ nombre: texto, precio: z.number().positive(), incluye: texto })
export type Paquete = z.infer<typeof Paquete>
export const Convocatoria = z.strictObject({
  id, actividadId: id, accion: texto, enlace, vigencia: Vigencia,
  paquetes: z.array(Paquete).optional(), condiciones: texto.optional(),
})
export type Convocatoria = z.infer<typeof Convocatoria>
export const Institucion = z.strictObject({
  nombre: texto, lema: texto, cita: texto, referencia: texto,
  mision: texto.optional(), vision: texto.optional(), totalFederaciones: z.int().positive().optional(),
  // x: centro de cada persona, y: parte alta de su cabeza, en % de la foto.
  directiva: z.strictObject({ imagen, integrantes: z.array(z.strictObject({
    nombre: texto, cargo: texto, x: z.number().min(0).max(100), y: z.number().min(0).max(100), pareja: z.boolean().optional(),
  })).min(1) }).optional(),
  sellos: z.strictObject({ naranja: imagen, tinta: imagen, inverso: imagen }).optional(),
})
export type Institucion = z.infer<typeof Institucion>

function coleccion<T extends z.ZodType<{ id: string }>>(schema: T) {
  return z.array(schema).refine(items => unicos(items, item => item.id), 'ID duplicado')
}
export const Portal = z.strictObject({
  institucion: Institucion, actividades: coleccion(Actividad), federaciones: coleccion(Federacion),
  campanas: z.array(Campana).refine(items => unicos(items, c => c.slug), 'Slug duplicado'),
  plataformas: coleccion(Plataforma), publicaciones: coleccion(PublicacionComunidad),
  redes: z.array(RedSocial).refine(items => unicos(items, r => r.nombre), 'Red duplicada'),
  convocatorias: coleccion(Convocatoria),
}).refine(p => p.actividades.every(({ destino }) =>
  destino.tipo !== 'campana' || p.campanas.some(c => c.slug === destino.slug)
), 'Campaña inexistente').refine(p => p.convocatorias.every(aviso =>
  p.actividades.some(a => a.id === aviso.actividadId)
), 'Actividad inexistente')
export type Portal = z.infer<typeof Portal>
