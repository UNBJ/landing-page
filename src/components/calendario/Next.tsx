import { Icon } from '../ui/Icons'
import { dateRange, format, hours, type EventItem } from './calendar-utils'
import { destination, type Aviso } from './Events'

type Props = { a: EventItem, now: Date, aviso?: Aviso, open?: (a: EventItem) => void, goToMonth?: () => void }

export default function Next({ a, now, aviso, open, goToMonth }: Props) {
  const { href, label } = destination(a, now, aviso)
  return <section className="cal-next">
    <h2>{Date.parse(a.inicio) <= now.getTime() ? 'Actividad en curso' : 'Próxima actividad'}</h2>
    <article>
      {a.imagen && <img src={a.imagen} alt="" width="986" height="554"/>}
      <div>
        <p className="cal-kind">{a.categoria}</p>
        <h3>{a.titulo}</h3>
        <p className="cal-when">{dateRange(a)}{!a.diaCompleto && ', ' + hours(a)}<br/>{a.ubicacion}</p>
        <div className="cal-next-actions">
          {label ? <a className="btn" href={href}>{label} <Icon name={href.startsWith('/') ? 'arrow-right' : 'arrow-up-right'}/></a>
            : open && <button className="btn" aria-haspopup="dialog" onClick={() => open(a)}>Ver detalles <Icon name="arrow-right"/></button>}
          {goToMonth && <button className="btn btn--dark" onClick={goToMonth}>Ir a {format(a.first,{month:'long'})} <Icon name="arrow-right"/></button>}
        </div>
      </div>
    </article>
  </section>
}

export function NoUpcoming({ canal }: { canal?: string }) {
  return <section className="cal-empty">
    <Icon name="calendar" size={30}/>
    <h2>Estamos preparando la próxima agenda</h2>
    <p>Por ahora no hay actividades programadas.{canal && ' Únete al canal de WhatsApp y te avisaremos cuando publiquemos la siguiente.'}</p>
    {canal && <a className="btn btn--dark" href={canal}>Unirme al canal <Icon name="whatsapp"/></a>}
  </section>
}
