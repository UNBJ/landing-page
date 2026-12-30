import { test } from 'node:test'
import assert from 'node:assert/strict'
import { demo } from '../../src/data/portal/demo.ts'
import { generateICS } from '../../src/components/calendario/ics.ts'
import { dated, dateRange, filterEvents, includesDay, query, readSelection, weeks } from '../../src/components/calendario/calendar-utils.ts'
import { spotifyEmbedUrl, youtubeEmbedUrl } from '../../src/components/campanas/embed-utils.ts'
import { estados } from '../../src/components/conocenos/entidades.ts'

const stamp = new Date('2027-01-01T00:00:00Z')
const actividad = {
  ...demo.actividades[2], zona: 'America/Mexico_City', diaCompleto: true,
  inicio: '2027-07-26T00:00:00-06:00', fin: '2027-07-27T00:00:00-06:00',
}
const evento = dated({ ...actividad, fin: '2027-07-31T00:00:00-06:00' })

test('ICS conserva la zona IANA y termina el día completo en la fecha siguiente exclusiva', () => {
  const lines = generateICS(actividad, stamp).split('\r\n')
  assert.ok(lines.includes('X-WR-TIMEZONE:America/Mexico_City'))
  assert.ok(lines.includes('DTSTART;VALUE=DATE:20270726'))
  assert.ok(lines.includes('DTEND;VALUE=DATE:20270727'))
})

test('ICS convierte el horario local a UTC y escapa título y ubicación', () => {
  const lines = generateICS({
    ...actividad, diaCompleto: false,
    inicio: '2027-07-26T17:30:00-06:00', fin: '2027-07-26T19:00:00-06:00',
    titulo: 'Fe, amor; paz\r\nSesión', ubicacion: 'Sala A\\B, México',
  }, stamp).split('\r\n')
  assert.ok(lines.includes('DTSTART:20270726T233000Z'))
  assert.ok(lines.includes('DTEND:20270727T010000Z'))
  assert.ok(lines.includes('SUMMARY:Fe\\, amor\\; paz\\nSesión'))
  assert.ok(lines.includes('LOCATION:Sala A\\\\B\\, México'))
})

test('la URL conserva vista, fecha, filtros y evento al serializar y volver a leer', () => {
  const parse = (url: string) => readSelection(new URLSearchParams(url), [evento], '2027-07-01')
  const selection = parse('?vista=lista&dia=2027-07-28&cat=Campaña&cat=Congreso+nacional&mod=Presencial&evento=' + evento.id)
  assert.deepEqual(selection, { vista: 'lista', dia: '2027-07-28', cat: ['Campaña', 'Congreso nacional'],
    mod: 'Presencial', evento: evento.id })
  const url = query(selection)
  assert.equal(new URLSearchParams(url).get('mes'), '2027-07')
  assert.deepEqual(parse(url), selection)
  assert.equal(parse('?mes=2027-02&dia=2027-02-30').dia, '2027-02-01')
})

test('abre en la próxima actividad y respeta los enlaces con fecha', () => {
  const leer = (url: string) => readSelection(new URLSearchParams(url), [evento], '2027-01-01')
  assert.equal(leer('').vista, 'proxima')
  assert.equal(leer('').dia, '2027-07-26')
  assert.equal(query(leer('')), '?vista=proxima')
  assert.equal(leer('?mes=2027-02').vista, 'mes')
  assert.equal(leer('?vista=lista').vista, 'lista')
  assert.equal(leer('?vista=proxima&mes=2027-02').vista, 'proxima')
})

test('las fechas se leen completas en uno o varios días', () => {
  assert.equal(dateRange(evento), '26 al 30 de julio de 2027')
  assert.equal(dateRange({ ...evento, last: '2027-07-26' }), '26 de julio de 2027')
  assert.equal(dateRange({ ...evento, last: '2027-08-02' }), '26 de julio al 2 de agosto de 2027')
})

test('julio se muestra en semanas completas de lunes a domingo y el congreso cuenta una vez', () => {
  const rows = weeks('2027-07')
  assert.equal(rows.length, 5)
  for (const row of rows) {
    assert.equal(row.length, 7)
    assert.equal(new Date(row[0]).getUTCDay(), 1)
    assert.equal(new Date(row[6]).getUTCDay(), 0)
  }
  const items = filterEvents([evento], { cat: [evento.categoria] })
  assert.deepEqual(items, [evento])
  assert.deepEqual(rows.flat().filter(day => includesDay(items[0], day)),
    ['2027-07-26', '2027-07-27', '2027-07-28', '2027-07-29', '2027-07-30'])
})

test('Spotify y YouTube generan embeds oficiales sin reproducción automática', () => {
  assert.equal(spotifyEmbedUrl('https://open.spotify.com/episode/ABC123?autoplay=1'),
    'https://open.spotify.com/embed/episode/ABC123')
  assert.equal(youtubeEmbedUrl('https://www.youtube.com/watch?v=abc-X_12345&autoplay=1'),
    'https://www.youtube-nocookie.com/embed/abc-X_12345')
  for (const url of ['inválida', 'https://example.org/episode/abc', 'https://youtube.com.example.org/watch?v=abc']) {
    assert.equal(spotifyEmbedUrl(url), null)
    assert.equal(youtubeEmbedUrl(url), null)
  }
})

test('las 32 entidades tienen claves únicas y etiquetas legibles', () => {
  assert.equal(estados.length, 32)
  assert.equal(new Set(estados.map(e => e.id)).size, 32)
  for (const { nombre, id } of estados) {
    assert.ok(/^\p{Lu}\p{L}*( \p{L}+)*$/u.test(nombre))
    assert.ok(/^[a-z]+(-[a-z]+)*$/.test(id))
    assert.equal(id, nombre.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replaceAll(' ', '-'))
  }
})
