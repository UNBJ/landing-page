import { useEffect, useMemo, useState } from 'react'
import { filtrarActividades } from '../../lib/portal-logic'
import { Icon } from '../ui/Icons'
import type { Props } from './Calendar'
import { Detail, Rows } from './Events'
import { Dialog, FilterForm } from './Dialog'
import Month from './Month'
import {
  categories, count, dated, filterEvents, format, includesDay, localDate, query, readSelection, shiftMonth,
  type EventItem, type Filters, type Selection,
} from './calendar-utils'

export default function Interactive({ items, stamp }: Props) {
  const events = useMemo(() => filtrarActividades(items,new Date()).map(dated), [items])
  const read = () => readSelection(new URLSearchParams(location.search), events,
    localDate(new Date(),'America/Mexico_City'))
  const [state, setState] = useState(read)
  const [group, setGroup] = useState<keyof Filters>()
  const { dia, vista, cat, mod, evento } = state
  const month = dia.slice(0,7)
  const monthly = events.filter(a => a.first.slice(0,7) <= month && a.last.slice(0,7) >= month)
  const results = filterEvents(monthly,state)
  const detail = events.find(a => a.id === evento)
  const filtered = !!(cat.length || mod)
  const noMatch = monthly.length > 0 && !results.length

  useEffect(() => {
    function restore() {
      setGroup(undefined)
      setState(read())
    }
    history.replaceState(history.state,'',query(state) + location.hash)
    window.addEventListener('popstate',restore)
    return () => window.removeEventListener('popstate',restore)
  }, [events])

  function change(patch: Partial<Selection>) {
    const next = { ...state, ...patch }
    if (query(next) !== query(state)) {
      history.pushState({ calendarDetail: !!next.evento },'',query(next))
      setState(next)
    }
    setGroup(undefined)
  }
  function closeDetail() {
    if (history.state?.calendarDetail) history.back()
    else {
      const next = {...state,evento:undefined}
      history.replaceState(null,'',query(next))
      setState(next)
    }
  }
  function open(a: EventItem) {
    change({evento:a.id, dia: includesDay(a,dia) ? dia : a.first.startsWith(month) ? a.first : month + '-01'})
  }
  function apply(filters: Filters) {
    const matches = filterEvents(monthly,filters)
    const first = matches[0]?.first
    change({...filters, mod:filters.mod, dia: first && !matches.some(a => includesDay(a,dia))
      ? first.startsWith(month) ? first : month + '-01' : dia})
  }
  const move = (delta: number) => change({dia:shiftMonth(dia,delta)})
  return <>
    <div className="cal-heading">
      <h1>Calendario</h1>
      <div className="cal-switch" role="group" aria-label="Vista">
        <button aria-pressed={vista === 'mes'} onClick={() => change({vista:'mes'})}><Icon name="calendar"/> Mes</button>
        <button aria-pressed={vista === 'lista'} onClick={() => change({vista:'lista'})}>
          <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M1 4h2m3 0h13M1 10h2m3 0h13M1 16h2m3 0h13"/></svg> Lista
        </button>
      </div>
    </div>
    <div className="cal-fields">
      <button className="field" aria-haspopup="dialog" onClick={() => setGroup('cat')}>Categoría <Icon name="chevron-down"/></button>
      <button className="field" aria-haspopup="dialog" onClick={() => setGroup('mod')}>Modalidad <Icon name="chevron-down"/></button>
    </div>
    <div className="cal-month">
      <h2>{format(dia,{month:'long'})} {dia.slice(0,4)}</h2>
      <button disabled={month === '1000-01'} aria-label="Mes anterior" onClick={() => move(-1)}><Icon name="chevron-left"/></button>
      <button disabled={month === '9999-12'} aria-label="Mes siguiente" onClick={() => move(1)}><Icon name="chevron-right"/></button>
    </div>
    <div className="sr-only" role="status" aria-atomic="true">
      {format(dia,{month:'long',year:'numeric'})}, {count(results.length)}.
      {vista === 'mes' && format(dia,{dateStyle:'full'}) + ', ' + count(results.filter(a => includesDay(a,dia)).length)}
    </div>
    {filtered && <div className="cal-chips">
      {cat.map(c => <button key={c} aria-label={'Quitar ' + categories[c]} onClick={() => apply({cat:cat.filter(k => k !== c),mod})}>
        {categories[c]} <Icon name="x" size={16}/></button>)}
      {mod && <button aria-label={'Quitar ' + mod} onClick={() => apply({cat})}>{mod} <Icon name="x" size={16}/></button>}
      <span>{count(results.length)}</span>
    </div>}
    {vista === 'mes' && !noMatch && <Month day={dia} items={results} select={dia => change({dia})} open={open}/>}
    {!results.length ? <section className="cal-empty">
      <Icon name={noMatch ? 'search' : 'calendar'} size={30}/>
      <h3>{noMatch ? 'Sin resultados con estos filtros' : 'Sin actividades este mes'}</h3>
      <p>{noMatch ? 'Prueba con otra categoría o modalidad, o consulta todas las actividades del mes.'
        : 'Todavía no hay actividades programadas. Consulta la agenda del mes siguiente.'}</p>
      {noMatch ? <button className="btn btn--dark" onClick={() => apply({cat:[]})}>Quitar filtros <Icon name="x"/></button>
        : <button className="btn btn--dark" disabled={month === '9999-12'} onClick={() => move(1)}>Ver el siguiente mes <Icon name="chevron-right"/></button>}
    </section> : vista === 'lista' && <>
      <Rows items={results} open={open}/>
      <p className="cal-total" data-filtered={filtered}>{count(results.length)}</p>
    </>}
    {group && <Dialog title="Filtrar actividades" group={group} close={() => setGroup(undefined)}>
      <FilterForm filters={state} items={monthly} apply={apply}/>
    </Dialog>}
    {detail && <Dialog title={detail.categoria === 'Federaciones' ? 'Actividad regional' : detail.categoria} close={closeDetail}>
      <Detail a={detail} stamp={stamp} close={closeDetail}/>
    </Dialog>}
  </>
}
