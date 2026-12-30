import { useState } from 'react'
import type { Convocatoria } from '../../contracts/portal'
import { vigente } from '../../lib/portal-logic'
import { Icon } from '../ui/Icons'
import { format, hours, type EventItem } from './calendar-utils'
import { generateICS } from './ics'

export type Aviso = Convocatoria

export function destination({ destino: d, id, titulo }: EventItem, now: Date, aviso?: Aviso) {
  if (aviso) return { href: aviso.enlace, label: !vigente(aviso.vigencia, now) ? 'Ver ' + titulo
    : aviso.paquetes ? 'Ver paquetes e inscribirme' : aviso.accion }
  if (d.tipo === 'ficha') return { href: '#ficha-' + id }
  if (d.tipo === 'campana') return { href: '/campanas/' + d.slug + '/', label: 'Ver campaña' }
  return { href: d.enlace, label: { curso: 'Ver curso', inscripcion: 'Inscripciones', transmision: 'Ver transmisión' }[d.tipo] }
}

export function Rows({ items, now, avisos, open }: {
  items: EventItem[], now: Date, avisos: Aviso[], open?: (a: EventItem) => void
}) {
  const month = (day: string) => format(day, { month: 'short' }).slice(0,3)
  return <div className="cal-rows">{items.map(a => {
    const { href } = destination(a, now, avisos.find(c => c.actividadId === a.id))
    const range = a.first !== a.last
    const content = <>
      <span className="cal-date" data-range={range}>
        <span>{Number(a.first.slice(-2))}{range && '–' + Number(a.last.slice(-2))}</span>
        {month(a.first)}{month(a.first) !== month(a.last) && '–' + month(a.last)}
        {!open && ' ' + a.first.slice(0,4)}
      </span>
      <strong>{a.titulo}</strong>
      <span className="cal-place"><Icon name={a.modalidad === 'Presencial' ? 'map-pin' : 'video'} size={16}/>
        {a.modalidad === 'Presencial' ? a.ubicacion : a.modalidad}</span>
      <span className="cal-category">{a.categoria}</span>
      <span className="cal-disc"><Icon name={/^[#/]/.test(href) ? 'arrow-right' : 'arrow-up-right'} className="arrow"/></span>
    </>
    return open ? <button key={a.id} className="action-row" aria-haspopup="dialog" onClick={() => open(a)}>{content}</button>
      : <a key={a.id} className="action-row" href={href}>{content}</a>
  })}</div>
}

export function Detail({ a, now, aviso, close }: { a: EventItem, now: Date, aviso?: Aviso, close?: () => void }) {
  const [download, setDownload] = useState(false)
  const { href, label } = destination(a, now, aviso)
  const date = (day: string) => format(day, { dateStyle: 'full' })
  const file = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(generateICS(a, now))
  return <article className="cal-detail" id={'ficha-' + a.id} tabIndex={-1}>
    {close && a.imagen && <img src={a.imagen} alt="" width="493" height="181"/>}
    <h3>{a.titulo}</h3>
    <p><Icon name="calendar"/><span>{date(a.first)}{a.first !== a.last && ' al ' + date(a.last)}</span></p>
    <p><Icon name="clock"/>{a.diaCompleto ? 'Todo el día' : hours(a) + ' · hora local (' + a.zona + ')'}</p>
    <p><Icon name="map-pin"/>{a.ubicacion}{a.modalidad !== a.ubicacion && ' · ' + a.modalidad}</p>
    <div className="cal-actions">
      {label && <a className="btn btn--dark" href={href}>{label}<Icon name={href.startsWith('/') ? 'arrow-right' : 'arrow-up-right'}/></a>}
      <a className="btn" href={file} download={a.id + '.ics'} onClick={() => setDownload(true)}>Agregar a mi calendario <Icon name="calendar"/></a>
    </div>
    <div role="status">{(download || !close) && <p>Abre el archivo .ics en tu calendario y confirma que quieres agregar la actividad.</p>}</div>
    {download && close && <button className="btn btn--dark" onClick={close}>Volver al calendario <Icon name="arrow-right"/></button>}
  </article>
}
