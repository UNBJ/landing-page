import { Icon } from '../ui/Icons'
import { count, format, includesDay, weeks, type EventItem } from './calendar-utils'
import type { ReactNode } from 'react'

type Props = {
  items: EventItem[], day: string, select: (day: string) => void, open: (item: EventItem) => void
  rows: (items: EventItem[]) => ReactNode
}

export default function Month({ items, day, select, open, rows }: Props) {
  const month = day.slice(0,7)
  const selected = items.filter(a => includesDay(a,day))
  return <>
    <div className="cal-grid">
      <div className="cal-weekdays" aria-hidden="true">
        {['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'].map((name,i) =>
          <span key={name}><span>{name}</span><b>{'LMXJVSD'[i]}</b></span>)}
      </div>
      {weeks(month).map(week => {
        const lanes: number[] = []
        const bands = items.flatMap(a => {
          const days = week.filter(d => d.startsWith(month) && includesDay(a,d))
          if (!days.length) return []
          const start = week.indexOf(days[0]) + 1
          const end = start + days.length
          let lane = lanes.findIndex(n => n <= start)
          if (lane < 0) lane = lanes.length
          lanes[lane] = end
          return <button key={a.id} className="cal-band" aria-haspopup="dialog"
            data-multi={a.first !== a.last} data-active={days.includes(day)}
            style={{gridColumn: start + ' / ' + end, gridRow: lane + 2}}
            onClick={() => open(a)}>{a.titulo}{days.length > 2 && ' · ' + a.ubicacion}</button>
        })
        return <div key={week[0]} className="cal-week" style={{gridTemplateRows: 'minmax(36px,1fr) ' + 'auto '.repeat(lanes.length)}}>
          {week.map((d,i) => {
            const style = { gridColumn: i+1, gridRow: '1 / -1' }
            if (!d.startsWith(month)) return <span key={d} style={style}/>
            const active = d === day
            const n = items.filter(a => includesDay(a,d)).length
            return <button key={d} className="cal-day" style={style} aria-pressed={active}
              aria-label={format(d,{dateStyle:'full'}) + ', ' + count(n) + (active ? ', seleccionado' : '')}
              onClick={() => select(d)}>
              {Number(d.slice(-2))}
              {active && <Icon name="check" size={16}/>}
              {n > 0 && <i aria-hidden="true"/>}
            </button>
          })}
          {bands}
        </div>
      })}
    </div>
    <div className="cal-summary">{count(items.length)} en {format(day,{month:'long'})}
      <span>Selección: {format(day,{weekday:'long', day:'numeric'})}</span></div>
    {items.length > 0 && <section className="cal-mobile">
      <h3>{format(day,{weekday:'long',day:'numeric',month:'long'}).replace(',','')}</h3>
      {selected.length ? rows(selected) : <p>Sin actividades este día.</p>}
    </section>}
  </>
}
