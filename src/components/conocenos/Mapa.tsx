import { useEffect, useState } from 'react'
import { Icon } from '../ui/Icons'
import { estados } from './entidades'

async function geometria(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('Mapa no disponible')
  const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml')
  // Solo importar geometría. El original incluye estilos de selección.
  return estados.map(estado => {
    const d = svg.getElementById(estado.nombre)?.getAttribute('d')
    if (!d) throw new Error('Entidad ausente')
    return { ...estado, d }
  })
}

interface Props {
  url: string
  seleccion: string
  elegir: (id: string) => void
}

export default function Mapa({ url, seleccion, elegir }: Props) {
  const [intento, reintentar] = useState(0)
  const [rutas, cargar] = useState<Awaited<ReturnType<typeof geometria>> | 'error'>()
  useEffect(() => {
    const controller = new AbortController()
    geometria(url, controller.signal).then(cargar).catch(() => {
      if (!controller.signal.aborted) cargar('error')
    })
    return () => controller.abort()
  }, [url, intento])

  const activo = rutas && rutas !== 'error' && rutas.find(e => e.id === seleccion)
  return <div className="geografia" aria-busy={!rutas}>
    {!rutas ? <p role="status">Cargando directorio…</p> : rutas === 'error' ?
      <div role="alert">
        <h3>Directorio no disponible</h3>
        <p>No pudimos cargar el mapa. Puedes consultar el listado por estado.</p>
        <button className="btn" onClick={() => { cargar(undefined); reintentar(intento + 1) }}>Reintentar</button>
      </div> :
      <svg className="mexico" viewBox="0 -5 918 560" role="group" aria-label="Elige un estado de México">
        {rutas.map(({nombre,id,d}, index) =>
          <path key={id} id={'mapa-' + id} d={d} role="button" aria-label={nombre} aria-pressed={seleccion === id}
            tabIndex={seleccion === id || (!seleccion && !index) ? 0 : -1}
            fill={seleccion === id ? '#DA8842' : '#ECC69F'}
            stroke={seleccion === id ? '#1C1C1C' : '#85502C'}
            strokeWidth={seleccion === id ? 6 : 2} strokeLinejoin="round"
            onClick={() => elegir(id)}
            onKeyDown={event => {
              const key = event.key
              if (key === 'Enter' || key === ' ') {
                event.preventDefault()
                elegir(id)
              } else if (['ArrowDown','ArrowRight','ArrowLeft','ArrowUp'].includes(key)) {
                event.preventDefault()
                const paso = key === 'ArrowDown' || key === 'ArrowRight' ? 1 : -1
                const siguiente = (index + paso + rutas.length) % rutas.length
                event.currentTarget.ownerSVGElement?.querySelectorAll('path')[siguiente].focus()
                elegir(rutas[siguiente].id)
              }
            }}>
            <title>{nombre}</title>
          </path>)}
        {activo && <use href={'#mapa-' + activo.id} aria-hidden="true" pointerEvents="none"/>}
      </svg>}
    {activo && <div className="marca" aria-hidden="true" style={{
      left: (activo.x / 560 * 60 + (100 - 918 / 560 * 60) / 2) + '%',
      top: (activo.y + 5) / 560 * 100 + '%',
    }}>
      <span style={{ [activo.x > 459 ? 'right' : 'left']: '10px', [activo.y > 410 ? 'bottom' : 'top']: '8px' }}>
        <Icon name="check" size={16}/>{activo.nombre}
      </span>
    </div>}
  </div>
}
