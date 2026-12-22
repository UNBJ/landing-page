import { useEffect, useState } from 'react'
import type { Actividad } from '../../contracts/portal'
import { dated } from './calendar-utils'
import { Detail, Rows } from './Events'

export type Props = { items: Actividad[], stamp: string }

export default function Calendar(props: Props) {
  const [module, setModule] = useState<typeof import('./Interactive')>()
  const [status, setStatus] = useState<'static' | 'loading' | 'error'>('static')
  useEffect(() => {
    setStatus('loading')
    import('./Interactive').then(setModule).catch(() => setStatus('error'))
  }, [])
  if (module) return <module.default {...props}/>
  const items = props.items.map(dated)
  return <>
    <h1>Calendario</h1>
    <span role="status" className="sr-only">{status === 'loading' && 'Cargando actividades…'}</span>
    {status === 'error' && <section role="alert" className="cal-empty">
      <h2>No pudimos cargar la agenda</h2><p>Revisa tu conexión e intenta de nuevo.</p>
      <button className="btn btn--dark" onClick={() => location.reload()}>Reintentar</button>
    </section>}
    <Rows items={items}/>
    {!items.length && <p>Sin actividades programadas.</p>}
    {items.filter(a => a.destino.tipo === 'ficha').map(a => <Detail key={a.id} a={a} stamp={props.stamp}/>)}
  </>
}
