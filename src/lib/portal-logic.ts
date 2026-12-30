import type { Actividad, Campana, Convocatoria, Episodio, Federacion, Vigencia } from '../contracts/portal.ts'

export function vigente(periodo: Vigencia, ahora: Date) {
  return Date.parse(periodo.inicio) <= ahora.getTime() && ahora.getTime() < Date.parse(periodo.fin)
}

export function ordenEditorial<T extends { orden: number, vigencia?: Vigencia }>(items: readonly T[], ahora: Date) {
  return items.filter(i => !i.vigencia || vigente(i.vigencia, ahora)).sort((a, b) => a.orden - b.orden)
}

interface Filtros {
  categorias?: Actividad['categoria'][]
  modalidad?: Actividad['modalidad']
  periodo?: Vigencia
}

export function filtrarActividades(items: readonly Actividad[], ahora: Date, filtros: Filtros = {}) {
  const { categorias, modalidad, periodo } = filtros
  return items.filter(a =>
    a.visible && (!a.vigencia || vigente(a.vigencia, ahora)) &&
    (!categorias?.length || categorias.includes(a.categoria)) &&
    (!modalidad || modalidad === a.modalidad) &&
    (!periodo || (Date.parse(a.inicio) < Date.parse(periodo.fin) && Date.parse(a.fin) > Date.parse(periodo.inicio)))
  ).sort((a, b) => Date.parse(a.inicio) - Date.parse(b.inicio))
}

export function proximasActividades(items: readonly Actividad[], ahora: Date) {
  return filtrarActividades(items, ahora).filter(a => Date.parse(a.fin) > ahora.getTime()).slice(0, 3)
}

export function registroAbierto(items: readonly Convocatoria[], ahora: Date) {
  return items.find(c => c.actividadId === 'conajeba-2027' && vigente(c.vigencia, ahora))
}

export function campanaActiva(items: readonly Campana[], ahora: Date) {
  return items.find(c => c.vigencia && vigente(c.vigencia, ahora))
}

export function ultimoEpisodio(items: readonly Episodio[], fechaLocal: string) {
  return items.filter(e => e.fecha <= fechaLocal)
    .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.numero - a.numero)[0]
}

function normalizar(s: string) {
  return s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
}

export function filtrarFederaciones(items: readonly Federacion[], consulta = '', entidad?: string) {
  const busqueda = normalizar(consulta)
  return items.filter(f => (!entidad || f.entidades.includes(entidad)) &&
    [f.nombre, f.siglas, f.territorio, ...f.entidades].some(s => normalizar(s).includes(busqueda)))
}
