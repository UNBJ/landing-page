import { useEffect, useState } from 'react'
import type { Plataforma } from '../../contracts/portal'
import { Icon } from '../ui/Icons'
import './platforms.css'

export default function Platforms({ items }: { items: Plataforma[] }) {
  const [active, setActive] = useState((items.find(p => p.id === 'galeria') ?? items[0]).id)
  const [ready, setReady] = useState(false)
  const [changed, setChanged] = useState(false)
  const solo = items.length === 1
  useEffect(() => {
    function alias() {
      if (location.hash === '#galeria' && items.some(p => p.id === 'galeria')) setActive('galeria')
    }
    setReady(true)
    alias()
    window.addEventListener('hashchange', alias)
    return () => window.removeEventListener('hashchange', alias)
  }, [items])

  return <section id="plataformas" data-motion="plataformas" data-active={active}>
    <span id="galeria"/>
    <div className="container">
      <h2 className="section-title">Plataformas UNBJ</h2>
      <div className="accordion">
        {items.map(p => {
          const selected = p.id === active
          const panel = 'panel-' + p.id
          return <div className="platform" key={p.id}>
            {solo ? <h3 id={'toggle-'+p.id}>{p.nombre}</h3> : <h3><button id={'toggle-'+p.id} disabled={!ready} data-selected={selected} aria-expanded={ready ? selected : undefined} aria-controls={panel}
              onClick={e => {
                e.currentTarget.focus({preventScroll:true})
                if (selected) return
                setActive(p.id)
                setChanged(true)
                const button = e.currentTarget
                requestAnimationFrame(() => {
                  if (button.getBoundingClientRect().top < 100) button.scrollIntoView({block:'start'})
                })
              }}>
              {p.nombre}<Icon name={selected ? 'minus' : 'plus'} size={24}/>
            </button></h3>}
            <div id={panel} role="region" aria-labelledby={'toggle-'+p.id} data-motion="plataforma"
              className={changed && selected ? 'activated' : ''}>
              <p>{p.descripcion}</p>
              <a href={p.enlace} className="btn">{p.accion} <Icon name="arrow-up-right"/></a>
              <div className="devices">
                <div className="web"><img src={p.imagen} alt={p.alt} loading="lazy" width="1320" height="840"/></div>
                <img className="phone" src={p.movil} alt="" loading="lazy" width="390" height="844"/>
              </div>
            </div>
          </div>
        })}
      </div>
    </div>
  </section>
}
