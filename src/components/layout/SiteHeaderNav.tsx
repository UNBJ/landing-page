import { useEffect, useRef, useState } from 'react'
import type { Convocatoria, Portal } from '../../contracts/portal'
import { vigente } from '../../lib/portal-logic'
import { Icon } from '../ui/Icons'
import { channel, sections, socialIcon } from './navigation'

interface Props extends Pick<Portal, 'redes' | 'plataformas'> {
  logo: string
  sello?: string
  leon: string
  path: string
  registro?: Pick<Convocatoria, 'enlace' | 'vigencia'>
}

export default function SiteHeaderNav({ redes, plataformas, logo, sello, leon, path, registro }: Props) {
  const [mobile, setMobile] = useState(false)
  const [expanded, expand] = useState(false)
  const [abierto, setAbierto] = useState(!!registro)
  const menu = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const whatsapp = channel(redes)

  useEffect(() => setAbierto(!!registro && vigente(registro.vigencia, new Date())), [registro])
  useEffect(() => {
    const wide = matchMedia('(min-width:1200px)')
    function reset() {
      menu.current?.close()
      expand(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && !mobile && expanded) {
        expand(false)
        toggle.current?.focus()
      }
      if (mobile && e.key === 'Tab') {
        const links = Array.from(menu.current!.querySelectorAll<HTMLElement>('a,button')).filter(x => x.offsetWidth)
        const first = links[0], last = links[links.length - 1]
        if (document.activeElement === (e.shiftKey ? first : last)) {
          e.preventDefault()
          ;(e.shiftKey ? last : first).focus()
        }
      }
    }
    function outside(e: Event) {
      if (!mobile && !menu.current?.contains(e.target as Node)) expand(false)
    }
    wide.addEventListener('change', reset)
    document.addEventListener('keydown', escape)
    document.addEventListener('focusin', outside)
    document.addEventListener('pointerdown', outside)
    return () => {
      wide.removeEventListener('change', reset)
      document.removeEventListener('keydown', escape)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('pointerdown', outside)
    }
  }, [mobile, expanded])

  function open() {
    setMobile(true)
    menu.current!.showModal()
    menu.current!.querySelector('button')?.focus()
  }
  const brand = <a href="/" className="wordmark"><img src={logo} width="38" height="40" alt="" />UNBJ</a>
  return <div className="container topbar">
    {brand}
    <dialog ref={menu} id="site-menu" aria-label="Menú principal" data-motion="menu"
      role={mobile ? 'dialog' : 'presentation'}
      onClose={() => { setMobile(false); expand(false); trigger.current?.focus() }}
      onClick={e => { if ((e.target as Element).closest('a')) { menu.current?.close(); expand(false) } }}>
      <div className="menu-top">{brand}<button aria-label="Cerrar menú" onClick={() => menu.current?.close()}><Icon name="x" size={32}/></button></div>
      <nav aria-label="Principal">
        {sections.map(([label, url]) => {
          const current = path.startsWith(url)
          return <a key={url} href={url} aria-current={current ? 'page' : undefined}>
            {label}{current && <Icon name="check" size={26}/>}<Icon name="arrow-right" size={25}/>
          </a>
        })}
        <button ref={toggle} aria-controls="platform-links" aria-expanded={expanded} onClick={() => expand(!expanded)}>
          Plataformas <Icon name={expanded ? "minus" : "plus"} size={25}/><Icon name="chevron-down" size={17}/>
        </button>
        <div id="platform-links" data-motion="menu" data-expanded={expanded}>
          {plataformas.map(p => <a key={p.id} href={p.enlace}>
            <img src={p.imagen} alt="" width="397" height="253" loading="lazy"/>
            <strong>{p.nombre}{p.id === 'campus' && ' UNBJ'}<Icon name="arrow-up-right" size={24}/></strong>
            <span>{p.descripcion}</span>
          </a>)}
        </div>
      </nav>
      <div className="menu-bottom">
        <a className="btn btn--dark" href={whatsapp.enlace}>Canal de WhatsApp <Icon name="whatsapp"/></a>
        <div>{redes.filter(r => r !== whatsapp).map(r => <a href={r.enlace} key={r.nombre} className="touch" aria-label={r.nombre}><Icon name={socialIcon[r.nombre]} size={28}/></a>)}</div>
        {sello && <img src={sello} width="84" height="116" alt=""/>}
        <img className="menu-lion" src={leon} width="84" height="110" alt=""/>
      </div>
    </dialog>
    {registro && abierto ? <a href={registro.enlace} className="btn top-channel top-registro">Inscribirme<span className="sr-only"> a CONAJEBA 2027</span><Icon name="arrow-up-right"/></a>
      : <a href={whatsapp.enlace} aria-label="Canal de WhatsApp" className="btn btn--dark top-channel"><span>WhatsApp</span><Icon name="arrow-up-right"/><Icon name="whatsapp"/></a>}
    <button ref={trigger} className="menu-trigger" aria-label="Abrir menú" aria-expanded={mobile} aria-controls="site-menu" onClick={open}><Icon name="menu" size={30}/></button>
    <a href="#secciones" className="touch fallback" aria-label="Menú"><Icon name="menu"/></a>
  </div>
}
