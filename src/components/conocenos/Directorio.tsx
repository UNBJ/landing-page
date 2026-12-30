import { useEffect, useRef, useState } from 'react'
import type { Federacion } from '../../contracts/portal'
import { filtrarFederaciones } from '../../lib/portal-logic'
import { socialIcon } from '../layout/navigation'
import { Icon } from '../ui/Icons'
import { estados } from './entidades'
import Mapa from './Mapa'
import './directorio.css'

function Ficha({ item }: { item: Federacion }) {
  const { nombre, siglas, territorio, logo, redes } = item
  return <article className="ficha">
    <div className="identidad">
      {logo ? <img alt="" width="54" height="54" loading="lazy" src={logo}/> :
        <span aria-hidden="true">{item.id.slice(0,2).toUpperCase()}</span>}
      <div><strong>{siglas}</strong><p>{territorio}</p></div>
    </div>
    <div className="nombre">
      <h3>{nombre}</h3>
      {redes.length > 0 && <div>{redes.map(red =>
        <a key={red.enlace} href={red.enlace} className="touch" aria-label={red.nombre + ' de ' + nombre}>
          <Icon name={socialIcon[red.nombre]} size={24}/>
        </a>)}</div>}
    </div>
  </article>
}

interface Props {
  mapa: string
  inicial?: string
  federaciones: Federacion[]
  contacto?: string
}

export default function Directorio({ mapa, inicial = '', federaciones, contacto }: Props) {
  const [listo, activar] = useState(false)
  const [lista, alternar] = useState(false)
  const [seleccion, elegir] = useState(inicial)
  const [consulta, buscar] = useState('')
  const campo = useRef<HTMLInputElement>(null)
  useEffect(() => activar(true), [])

  // Los identificadores de estados compuestos usan guiones.
  const termino = consulta.trim()
  const filtradas = filtrarFederaciones(federaciones, termino)
  if (/\s/.test(termino)) {
    const porEstado = filtrarFederaciones(federaciones, termino.replace(/\s+/g, '-'))
    filtradas.push(...porEstado.filter(f => !filtradas.includes(f)))
  }
  const resultados = filtrarFederaciones(filtradas, '', seleccion)
  const grupos = estados.map(e => ({ ...e, items: filtrarFederaciones(filtradas, '', e.id) }))
    .filter(e => !consulta.trim() || e.items.length || e.id === seleccion)
  const total = resultados.length + (resultados.length === 1 ? ' resultado' : ' resultados')
  const estado = estados.find(e => e.id === seleccion)?.nombre
  const vacio = <div className="aviso">
    <h3>{estado ?? 'Directorio en preparación'}</h3>
    <p role="status">{estado ? 'Aún no publicamos las federaciones de este estado.' : 'Aún no publicamos las federaciones.'}
      {contacto && ' Escríbenos por Instagram y dinos en qué estado vives.'}</p>
    {contacto && <a className="btn btn--dark" href={contacto}>Escribir por Instagram <Icon name="arrow-up-right"/></a>}
  </div>
  const sinResultados = <div className="aviso">
    <h3>Sin coincidencias</h3>
    <button className="btn" onClick={() => {
      if (!federaciones.some(f => f.entidades.includes(seleccion))) elegir('')
      buscar('')
      campo.current?.focus()
    }}>Borrar búsqueda</button>
  </div>

  return <div className={'directorio' + (lista || !listo ? ' listado' : '')}>
    <p className="instruccion">{lista || !listo ? 'Elige un estado para consultar sus federaciones.' :
      'Elige un estado en el mapa o busca por nombre y siglas.'}</p>
    <div className="explorador">
      {listo && <div className="vista">
        {!lista && <Mapa url={mapa} seleccion={seleccion} elegir={elegir}/>}
        <button className="cambiar" onClick={() => alternar(!lista)}>
          <Icon name={lista ? 'map-pin' : 'arrow-right'}/>{lista ? 'Ver mapa' : 'Ver listado por estado'}
        </button>
      </div>}
      {listo && <div className="controles">
        <label>
          <Icon name="search"/>
          <input type="search" ref={campo} className="field" value={consulta}
            aria-label="Buscar estado o federación por nombre, siglas o territorio"
            placeholder={lista ? 'Buscar estado o federación' : 'Buscar por nombre o siglas'}
            onChange={event => buscar(event.target.value)}/>
        </label>
        {!lista && <label>
          <select className="field" aria-label="Estado" value={seleccion} onChange={event => elegir(event.target.value)}>
            <option value="">Todos los estados</option>
            {estados.map(e => <option key={e.id} value={e.id}>{e.nombre}</option>)}
          </select>
          <Icon name="chevron-down"/>
        </label>}
        {federaciones.length > 0 && <p role="status" className={lista ? 'sr-only' : 'cantidad'}>
          {total}
        </p>}
      </div>}
      <div className="resultados">
        {!federaciones.length ? vacio : lista || !listo ? <>
          {!grupos.length && sinResultados}
          {grupos.map(e => <details key={e.id} open={seleccion === e.id}>
            <summary className="action-row" onClick={event => {
              event.preventDefault()
              elegir(seleccion === e.id ? '' : e.id)
            }}>
              {e.nombre}<Icon name="minus"/><Icon name="plus"/>
            </summary>
            {e.items.length ? e.items.map(f => <Ficha key={f.id} item={f}/>) :
              consulta.trim() ? sinResultados : <p className="aviso">Aún no hay federaciones publicadas en este estado.</p>}
          </details>)}
        </> : resultados.length ? resultados.map(f => <Ficha key={f.id} item={f}/>) : sinResultados}
      </div>
    </div>
  </div>
}
