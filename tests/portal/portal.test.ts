import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Actividad, Episodio, Federacion, Portal } from '../../src/contracts/portal.ts'
import { medios } from '../../src/components/campanas/embed-utils.ts'
import { demo, fechaEterno } from '../../src/data/portal/demo.ts'
import { prod } from '../../src/data/portal/prod.ts'
import {
  campanaActiva, filtrarActividades, filtrarFederaciones, ordenEditorial,
  proximasActividades, registroAbierto, ultimoEpisodio, vigente,
} from '../../src/lib/portal-logic.ts'

const ahora = new Date('2027-07-01T00:00:00Z')
const [curso, regional, congreso] = demo.actividades

test('producción excluye fixtures y enlaces provisionales', () => {
  assert.doesNotMatch(JSON.stringify(prod), /staging|2027-07-(10|17)|Saltillo|facebook\.com\/share/)
  assert.equal(prod.institucion.totalFederaciones, 43)
  assert.equal(prod.plataformas.some(p => p.id === 'conajeba'), false)
  assert.equal(campanaActiva(prod.campanas, new Date(fechaEterno)), undefined)
  assert.equal(prod.campanas[0].serie, 'Eterno')
})

test('vigencia incluye inicio y excluye fin', () => {
  const { vigencia } = demo.convocatorias[0]
  assert.ok(vigente(vigencia, new Date(vigencia.inicio)))
  assert.ok(!vigente(vigencia, new Date(vigencia.fin)))
  assert.deepEqual(ordenEditorial([{ orden: 1, vigencia }, { orden: 0 }], new Date(vigencia.fin)), [{ orden: 0 }])
})

test('el registro a CONAJEBA se anuncia con sus paquetes hasta el cierre', () => {
  const abierto = registroAbierto(prod.convocatorias, new Date('2027-05-30T23:00:00-06:00'))
  assert.deepEqual(abierto?.paquetes?.map(p => p.precio), [1777.72, 4386.67])
  assert.equal(registroAbierto(prod.convocatorias, new Date('2027-05-31T00:00:00-06:00')), undefined)
})

test('ordena sin mutar y acepta eventos en curso hasta el fin exclusivo', () => {
  const lista = [congreso, regional, curso, { ...curso, visible: false }, { ...curso, vigencia: congreso }]
  assert.deepEqual(proximasActividades(lista, ahora), [curso, regional, congreso])
  assert.equal(lista[0], congreso)
  assert.deepEqual(proximasActividades(lista, new Date('2027-07-30T21:00Z')), [congreso])
  assert.deepEqual(proximasActividades(lista, new Date(congreso.fin)), [])
  assert.equal(proximasActividades([...demo.actividades, { ...curso, id: 'otro' }], ahora).length, 3)
})

test('combina categoría y modalidad y cuenta una sola vez los eventos de varios días', () => {
  assert.deepEqual(filtrarActividades(demo.actividades, ahora, {
    categorias: ['Federaciones'], modalidad: 'Presencial',
  }), [regional])
  assert.deepEqual(filtrarActividades(demo.actividades, ahora, {
    periodo: { inicio: '2027-07-27T06:00Z', fin: '2027-07-28T06:00Z' },
  }), [congreso])
})

test('valida zona, intervalos, destinos y referencias', () => {
  for (const cambio of [
    { zona: 'Zona/Falsa' }, { fin: congreso.inicio }, { fin: '2027-07-32T00:00:00Z' },
    { destino: { tipo: 'curso' } }, { destino: { tipo: 'transmision', enlace: 'javascript:void(0)' } },
  ]) assert.equal(Actividad.safeParse({ ...congreso, ...cambio }).success, false)
  for (const actividades of [[curso, curso], [], [{ ...congreso, destino: { tipo: 'campana', slug: 'sin-serie' } }]]) {
    assert.equal(Portal.safeParse({ ...demo, actividades }).success, false)
  }
})

test('directorio sin datos privados, búsqueda por entidad, acentos y siglas', () => {
  const [f] = demo.federaciones
  assert.equal(Federacion.safeParse({ ...f, telefono: 'privado' }).success, false)
  const lista = [f, { ...f, id: 'otra' }]
  assert.deepEqual(filtrarFederaciones(lista, '  jovenes ', 'coahuila'), lista)
  assert.deepEqual(filtrarFederaciones(lista, 'fjbNC'), lista)
  assert.deepEqual(filtrarFederaciones(lista, '', 'yucatan'), [])
})

test('la campaña histórica solo se destaca en su intervalo y no adelanta episodios', () => {
  const activa = campanaActiva(demo.campanas, new Date(fechaEterno))
  assert.ok(activa)
  assert.equal(ultimoEpisodio(activa.episodios, '2026-10-29')?.numero, 19)
  assert.equal(ultimoEpisodio(activa.episodios, '2026-10-31')?.numero, 20)
  assert.equal(ultimoEpisodio(activa.episodios, '2026-10-01'), undefined)
  assert.equal(campanaActiva(demo.campanas, ahora), undefined)
})

test('las campañas publican su catálogo completo dentro de su mes', () => {
  const [eterno, enero] = prod.campanas
  assert.deepEqual(eterno.episodios.map(e => e.numero), [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20])
  assert.deepEqual(enero.episodios.map(e => e.numero), [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21])
  for (const c of prod.campanas) {
    const enlaces = c.episodios.flatMap(e => medios(e).map(m => m.enlace))
    assert.equal(new Set(enlaces).size, enlaces.length)
    assert.ok(c.episodios.every((e, i, l) => e.fecha.startsWith(c.mes) && (!i || l[i - 1].fecha < e.fecha)))
  }
})

test('un episodio admite video, audio o ambos, con el video primero', () => {
  const [ep] = prod.campanas[0].episodios
  const { youtube, spotify } = ep.enlaces
  assert.deepEqual(medios(ep).map(m => m.formato), ['Video', 'Audio'])
  assert.deepEqual(medios({ enlaces: { spotify } }).map(m => m.proveedor), ['Spotify'])
  assert.ok(Episodio.safeParse({ ...ep, enlaces: { youtube } }).success)
  for (const enlaces of [{}, { youtube: spotify }, { spotify: youtube }]) {
    assert.equal(Episodio.safeParse({ ...ep, enlaces }).success, false)
  }
})
