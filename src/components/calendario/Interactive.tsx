import { useEffect, useMemo, useState } from 'react'
import { filtrarActividades } from '../../lib/portal-logic'
import { Icon } from '../ui/Icons'
import type { Props } from './Calendar'
import { Detail, Rows } from './Events'
import Next, { NoUpcoming } from './Next'
import { Dialog, FilterForm } from './Dialog'
import Month from './Month'
import {
  categories, count, dated, filterEvents, format, includesDay, localDate, query, readSelection, shiftMonth,
  type EventItem, type Filters, type Selection,
} from './calendar-utils'

const views = [['proxima','Próxima','calendar-clock'],['mes','Mes','calendar-days'],['lista','Lista','list']] as const

export default function Interactive({ items, avisos, canal }: Props) {
  const now = useMemo(() => new Date(), [items])
  const events = useMemo(() => filtrarActividades(items,now).map(dated), [items])
  const upcoming = events.filter(a => Date.parse(a.fin) > now.getTime())
  const aviso = (a: EventItem) => avisos.find(c => c.actividadId === a.id)
  const read = () => readSelection(new URLSearchParams(location.search), events,
    localDate(new Date(),'America/Mexico_City'))
  const [state, setState] = useState(read)
  const [group, setGroup] = useState<keyof Filters>()
  const { dia, vista, cat, mod, evento } = state
  const month = dia.slice(0,7)
  const monthly = events.filter(a => a.first.slice(0,7) <= month && a.last.slice(0,7) >= month)
  const base = vista === 'proxima' ? upcoming : monthly
  const results = filterEvents(base,state)
  const next = vista === 'proxima' ? results[0] : undefined
  const detail = events.find(a => a.id === evento)
  const filtered = !!(cat.length || mod)
  const noMatch = base.length > 0 && !results.length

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
    change({evento:a.id, dia: includesDay(a,dia) ? dia : vista === 'proxima' || a.first.startsWith(month) ? a.first : month + '-01'})
  }
  function apply(filters: Filters) {
    const matches = filterEvents(base,filters)
    const first = matches[0]?.first
    change({...filters, mod:filters.mod, dia: first && !matches.some(a => includesDay(a,dia))
      ? vista === 'proxima' || first.startsWith(month) ? first : month + '-01' : dia})
  }
  const rows = (list: EventItem[]) => <Rows items={list} now={now} avisos={avisos} open={open}/>
  const move = (delta: number) => change({dia:shiftMonth(dia,delta)})
  return <>
    <div className="cal-heading">
      <h1>Calendario</h1>
      <div className="cal-switch" role="group" aria-label="Vista">
        {views.map(([key,label,icon]) => <button key={key} aria-pressed={vista === key} onClick={() => change({vista:key})}>
          <Icon name={icon}/> {label}</button>)}
      </div>
    </div>
    <div className="cal-fields">
      <button className="field" aria-haspopup="dialog" onClick={() => setGroup('cat')}>Categoría <Icon name="chevron-down"/></button>
      <button className="field" aria-haspopup="dialog" onClick={() => setGroup('mod')}>Modalidad <Icon name="chevron-down"/></button>
    </div>
    {vista !== 'proxima' && <div className="cal-month">
      <h2>{format(dia,{month:'long'})} {dia.slice(0,4)}</h2>
      <button disabled={month === '1000-01'} aria-label="Mes anterior" onClick={() => move(-1)}><Icon name="chevron-left"/></button>
      <button disabled={month === '9999-12'} aria-label="Mes siguiente" onClick={() => move(1)}><Icon name="chevron-right"/></button>
    </div>}
    <div className="sr-only" role="status" aria-atomic="true">
      {vista === 'proxima' ? next ? 'Próxima actividad: ' + next.titulo : 'Sin próximas actividades'
        : format(dia,{month:'long',year:'numeric'}) + ', ' + count(results.length)}.
      {vista === 'mes' && format(dia,{dateStyle:'full'}) + ', ' + count(results.filter(a => includesDay(a,dia)).length)}
    </div>
    {filtered && <div className="cal-chips">
      {cat.map(c => <button key={c} aria-label={'Quitar ' + categories[c]} onClick={() => apply({cat:cat.filter(k => k !== c),mod})}>
        {categories[c]} <Icon name="x" size={16}/></button>)}
      {mod && <button aria-label={'Quitar ' + mod} onClick={() => apply({cat})}>{mod} <Icon name="x" size={16}/></button>}
      {vista !== 'proxima' && <span>{count(results.length)}</span>}
    </div>}
    {next ? <Next a={next} now={now} aviso={aviso(next)} open={open} goToMonth={() => change({vista:'mes',dia:next.first})}/>
      : !results.length && !noMatch && !upcoming.length ? <NoUpcoming canal={canal}/>
      : !results.length ? <section className="cal-empty">
      <Icon name={noMatch ? 'search' : 'calendar'} size={30}/>
      <h3>{noMatch ? 'Sin resultados con estos filtros' : 'Sin actividades este mes'}</h3>
      <p>{noMatch ? 'Prueba con otra categoría o modalidad, o quita los filtros para ver todas las actividades.'
        : 'Todavía no hay actividades programadas en ' + format(dia,{month:'long'}) + '.'}</p>
      {noMatch ? <button className="btn btn--dark" onClick={() => apply({cat:[]})}>Quitar filtros <Icon name="x"/></button>
        : <button className="btn btn--dark" onClick={() => change({vista:'proxima',cat:[],mod:undefined})}>Ver próxima actividad <Icon name="arrow-right"/></button>}
    </section> : vista === 'lista' && <>
      {rows(results)}
      <p className="cal-total" data-filtered={filtered}>{count(results.length)}</p>
    </>}
    {vista === 'mes' && !noMatch && <Month day={dia} items={results} select={dia => change({dia})} open={open} rows={rows}/>}
    {group && <Dialog title="Filtrar actividades" group={group} close={() => setGroup(undefined)}>
      <FilterForm filters={state} items={base} next={vista === 'proxima'} apply={apply}/>
    </Dialog>}
    {detail && <Dialog title={detail.categoria === 'Federaciones' ? 'Actividad regional' : detail.categoria} close={closeDetail}>
      <Detail a={detail} now={now} aviso={aviso(detail)} close={closeDetail}/>
    </Dialog>}
  </>
}
