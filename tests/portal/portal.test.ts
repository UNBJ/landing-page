import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Actividad, Federacion, Portal } from '../../src/contracts/portal.ts'
import { demo, fechaEterno } from '../../src/data/portal/demo.ts'
import { prod } from '../../src/data/portal/prod.ts'
import {
  campanaActiva, filtrarActividades, filtrarFederaciones, ordenEditorial,
  proximasActividades, ultimoEpisodio, vigente,
} from '../../src/lib/portal-logic.ts'

const ahora = new Date('2027-07-01T00:00:00Z')
const [curso, encuentro, congreso] = demo.actividades

test('producción excluye fixtures, enlaces provisionales y sellos', () => {
  assert.doesNotMatch(JSON.stringify(prod), /staging|2027-07-(10|17)|fed[.-]|:43\b|Saltillo|facebook\.com\/share/)
  assert.equal(prod.convocatorias.length, 0)
  assert.equal(campanaActiva(prod.campanas, new Date(fechaEterno)), undefined)
  assert.equal(prod.campanas[0].serie, 'Eterno')
})

test('vigencia incluye inicio y excluye fin', () => {
  const { vigencia } = demo.convocatorias[0]
  assert.ok(vigente(vigencia, new Date(vigencia.inicio)))
  assert.ok(!vigente(vigencia, new Date(vigencia.fin)))
  assert.deepEqual(ordenEditorial([{ orden: 1, vigencia }, { orden: 0 }], new Date(vigencia.fin)), [{ orden: 0 }])
})

test('ordena sin mutar y acepta eventos en curso hasta el fin exclusivo', () => {
  const lista = [congreso, encuentro, curso, { ...curso, visible: false }, { ...curso, vigencia: congreso }]
  assert.deepEqual(proximasActividades(lista, ahora), [curso, encuentro, congreso])
  assert.equal(lista[0], congreso)
  assert.deepEqual(proximasActividades(lista, new Date('2027-07-30T21:00Z')), [congreso])
  assert.deepEqual(proximasActividades(lista, new Date(congreso.fin)), [])
  assert.equal(proximasActividades([...demo.actividades, { ...curso, id: 'otro' }], ahora).length, 3)
})

test('combina categoría y modalidad y cuenta una sola vez los eventos de varios días', () => {
  assert.deepEqual(filtrarActividades(demo.actividades, ahora, {
    categorias: ['Federaciones'], modalidad: 'Presencial',
  }), [encuentro])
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
