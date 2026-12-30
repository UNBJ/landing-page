import { useEffect, useRef, useState } from 'react'
import type { Campana, Episodio } from '../../contracts/portal'
import { Icon } from '../ui/Icons'
import { embedUrl, medios, type Medio } from './embed-utils'
import './devocionales.css'

function Reproductor({ medio, titulo }: { medio: Medio, titulo: string }) {
  const src = embedUrl(medio)
  const video = medio.formato === 'Video'
  const [estado, cambiar] = useState<'inicial' | 'cargando' | 'listo' | 'error'>('inicial')
  const marco = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!src || !marco.current) return
    if (!('IntersectionObserver' in window)) {
      cambiar('cargando')
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      cambiar('cargando')
    }, { rootMargin: '300px' })
    observer.observe(marco.current)
    return () => observer.disconnect()
  }, [src])

  useEffect(() => {
    if (estado !== 'cargando' || !src) return
    const origin = new URL(src).origin
    const timer = window.setTimeout(() => cambiar('error'), 15000)
    function blocked(event: SecurityPolicyViolationEvent) {
      if (event.effectiveDirective === 'frame-src' && event.blockedURI.startsWith(origin)) cambiar('error')
    }
    document.addEventListener('securitypolicyviolation', blocked)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('securitypolicyviolation', blocked)
    }
  }, [estado, src])

  const fallback = !src || estado === 'error' || estado === 'inicial'
  return <div ref={marco} className={'medio ' + (video ? 'video' : 'audio')}>
    {fallback ? <div className="recuperacion" data-estado={src ? estado : "error"} role="status">
      <strong>{video ? 'No se pudo cargar el video' : 'El audio no está disponible'}</strong>
      <p>{video ? 'Abre el devocional en el canal de la UNBJ.' : 'Puedes escuchar el episodio directamente en Spotify.'}</p>
      <a className="btn btn--dark" href={medio.enlace}>Abrir en {medio.proveedor} <Icon name="arrow-up-right"/></a>
    </div> : <>
      {estado === 'cargando' && <span role="status">Cargando reproductor…</span>}
      <iframe src={src} loading="lazy" title={medio.proveedor + ' · ' + titulo}
        allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen
        onLoad={() => cambiar('listo')} onError={() => cambiar('error')}/>
      {/* Un iframe de otro origen puede emitir load incluso si se bloqueó. */}
      <button className="ayuda" onClick={() => cambiar('error')}>¿No carga el reproductor?</button>
    </>}
  </div>
}

interface Props { episodios: Episodio[], unidad: Campana['unidad'], inicial: number }

export default function Devocionales({ episodios, unidad, inicial }: Props) {
  const [numero, seleccionar] = useState(inicial)
  const [formato, preferir] = useState<Medio['formato']>('Video')
  const [limite, mostrar] = useState(episodios.length)
  const [interactivo, activar] = useState(false)
  const panel = useRef<HTMLElement>(null)
  const actual = episodios.find(e => e.numero === numero)!
  const opciones = medios(actual)
  const medio = opciones.find(m => m.formato === formato) ?? opciones[0]
  useEffect(() => {
    activar(true)
    mostrar(5)
  }, [])
  return <div className="devocionales">
    <section className="dark" id="reproductor" ref={panel} tabIndex={-1} aria-labelledby="titulo-episodio">
      <div className="container panel">
        <div aria-live="polite" aria-atomic="true">
          <strong>{unidad} {actual.numero}　/　{medio.formato} · {medio.proveedor}</strong>
          <h2 id="titulo-episodio">{actual.titulo}</h2>
          <p>{actual.autor}</p>
          <a className="btn btn--light" href={medio.enlace}>Abrir en {medio.proveedor} <Icon name="arrow-up-right"/></a>
        </div>
        <div className="escena">
          {opciones.length > 1 && <div className="formatos" role="group" aria-label="Formato">
            {opciones.map(m => <a key={m.formato} href={m.enlace} aria-current={m === medio ? 'true' : undefined}
              onClick={event => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
                event.preventDefault()
                preferir(m.formato)
              }}>
              <Icon name={m.proveedor === 'Spotify' ? 'spotify' : 'youtube'}/>{m.formato === 'Audio' ? 'Escuchar audio' : 'Ver video'}
            </a>)}
          </div>}
          <Reproductor key={medio.enlace} medio={medio} titulo={actual.titulo}/>
        </div>
      </div>
    </section>
    <section className="container lista">
      <h2 className="section-title">Devocionales</h2>
      <ol>
        {episodios.slice(0,limite).map(e => {
          const elegido = e.numero === numero
          const formatos = medios(e)
          return <li key={e.numero}>
            <a className="fila action-row" href={formatos[0].enlace} aria-current={elegido ? 'true' : undefined}
              aria-controls={interactivo ? 'reproductor' : undefined}
              onClick={event => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
                event.preventDefault()
                seleccionar(e.numero)
                panel.current?.focus({ preventScroll:true })
                panel.current?.scrollIntoView({ block:'start' })
              }}>
              <b>{e.numero}</b>
              <span className="datos"><strong>{e.titulo}</strong>{e.autor}</span>
              <span className="opciones">
                <span>{formatos.map(m => <Icon key={m.formato} name={m.proveedor === 'Spotify' ? 'spotify' : 'youtube'}/>)}
                  {formatos.length > 1 ? 'Video y audio' : formatos[0].formato + ' · ' + formatos[0].proveedor}</span>
                <span><Icon name={elegido ? 'check' : 'arrow-up-right'}/>{elegido ? 'Seleccionado' : formatos.length > 1 ? 'Abrir' : formatos[0].formato === 'Audio' ? 'Escuchar' : 'Ver video'}</span>
              </span>
            </a>
          </li>
        })}
      </ol>
      {limite < episodios.length && <button className="btn btn--light" onClick={() => mostrar(limite + 5)}>
        Ver más devocionales <Icon name="plus"/>
      </button>}
    </section>
  </div>
}
