import { useEffect, useState } from 'react'
import type { Actividad } from '../../contracts/portal'
import { dated } from './calendar-utils'
import { Detail, Rows, type Aviso } from './Events'
import Next, { NoUpcoming } from './Next'

export type Props = { items: Actividad[], avisos: Aviso[], canal?: string, stamp: string }

export default function Calendar(props: Props) {
  const [module, setModule] = useState<typeof import('./Interactive')>()
  const [status, setStatus] = useState<'static' | 'loading' | 'error'>('static')
  useEffect(() => {
    setStatus('loading')
    import('./Interactive').then(setModule).catch(() => setStatus('error'))
  }, [])
  if (module) return <module.default {...props}/>
  const { avisos } = props
  const now = new Date(props.stamp)
  const aviso = (id: string) => avisos.find(c => c.actividadId === id)
  const items = props.items.map(dated)
  const next = items.find(a => Date.parse(a.fin) > now.getTime())
  const agenda = <>
    <Rows items={items} now={now} avisos={avisos}/>
    {items.filter(a => a.destino.tipo === 'ficha').map(a => <Detail key={a.id} a={a} now={now} aviso={aviso(a.id)}/>)}
  </>
  return <>
    <div className="cal-heading"><h1>Calendario</h1>{status !== 'error' && <div className="cal-switch cal-reserve"/>}</div>
    <span role="status" className="sr-only">{status === 'loading' && 'Cargando actividades…'}</span>
    {status === 'error' ? <section role="alert" className="cal-empty">
      <h2>No pudimos cargar la agenda</h2><p>Revisa tu conexión e intenta de nuevo.</p>
      <button className="btn btn--dark" onClick={() => location.reload()}>Reintentar</button>
    </section> : <div className="cal-fields cal-reserve"/>}
    {next ? <Next a={next} now={now} aviso={aviso(next.id)}/> : <NoUpcoming canal={props.canal}/>}
    {status === 'error' ? agenda : <noscript>{agenda}</noscript>}
  </>
}
