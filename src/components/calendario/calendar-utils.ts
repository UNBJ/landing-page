import type { Actividad } from '../../contracts/portal.ts'

export const categories = {
  'Evento nacional': 'Eventos nacionales',
  'Campaña': 'Campañas y devocionales',
  'Congreso nacional': 'Congresos y plenarias',
  'Capacitación': 'Capacitaciones y cursos',
  Federaciones: 'Federaciones',
  'Fecha especial': 'Fechas especiales',
} satisfies Record<Actividad['categoria'], string>
export const keys = Object.keys(categories) as Actividad['categoria'][]
export type Filters = { cat: Actividad['categoria'][], mod?: Actividad['modalidad'] }
export type Selection = Filters & { vista: 'mes' | 'lista', dia: string, evento?: string }

export function localDate(date: Date, timeZone: string) {
  return date.toLocaleDateString('sv-SE', { timeZone })
}

export function dated(a: Actividad) {
  return { ...a, first: localDate(new Date(a.inicio), a.zona),
    last: localDate(new Date(Date.parse(a.fin) - 1), a.zona) }
}
export type EventItem = ReturnType<typeof dated>

export function format(day: string, options: Intl.DateTimeFormatOptions) {
  return new Date(day).toLocaleDateString('es-MX', { ...options, timeZone: 'UTC' })
}
export const count = (n: number) => n + (n === 1 ? ' actividad' : ' actividades')
export const includesDay = (a: EventItem, day: string) => a.first <= day && day <= a.last

export function shiftMonth(day: string, delta: number) {
  const date = new Date(day)
  const n = date.getUTCDate()
  date.setUTCMonth(date.getUTCMonth() + delta + 1, 0)
  date.setUTCDate(Math.min(n, date.getUTCDate()))
  return date.toISOString().slice(0,10)
}

export function weeks(month: string) {
  const date = new Date(month + '-01')
  date.setUTCDate(1 - (date.getUTCDay() + 6) % 7)
  const result: string[][] = []
  do {
    result.push(Array.from({length: 7}, () => {
      const day = date.toISOString().slice(0,10)
      date.setUTCDate(date.getUTCDate() + 1)
      return day
    }))
  } while (date.toISOString().startsWith(month))
  return result
}

export function filterEvents(items: EventItem[], { cat, mod }: Filters) {
  return items.filter(a => (!cat.length || cat.includes(a.categoria)) && (!mod || a.modalidad === mod))
}

export function readSelection(params: URLSearchParams, items: EventItem[], today: string): Selection {
  const event = items.find(a => a.id === (params.get('evento') || params.get('actividad')))
  const raw = params.get('dia') || ''
  const day = /^[1-9]\d{3}-\d\d-\d\d$/.test(raw) && Number.isFinite(Date.parse(raw)) &&
    new Date(raw).toISOString().startsWith(raw) ? raw : ''
  const month = params.get('mes') || ''
  const fallback = items.find(a => a.last >= today)?.first || today
  let dia = day || (fallback > today ? fallback : today)
  if (/^[1-9]\d{3}-(0[1-9]|1[012])$/.test(month) && !dia.startsWith(month)) dia = month + '-01'
  if (event && !includesDay(event,dia)) dia = event.first
  const values = params.getAll('cat').flatMap(s => s.split(','))
  const mod = params.get('mod')
  return { dia, evento: event?.id, vista: params.get('vista') === 'lista' ? 'lista' : 'mes',
    cat: keys.filter(k => values.includes(k)), mod: mod === 'Presencial' || mod === 'En línea' ? mod : undefined }
}

export function query({ vista, dia, cat, mod, evento }: Selection) {
  const params = new URLSearchParams({ vista, mes: dia.slice(0,7), dia })
  if (cat.length) params.set('cat', cat.join(','))
  if (mod) params.set('mod', mod)
  if (evento) params.set('evento', evento)
  return '?' + params
}
