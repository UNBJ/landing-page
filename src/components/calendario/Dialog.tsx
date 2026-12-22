import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../ui/Icons'
import { categories, count, filterEvents, keys, type EventItem, type Filters } from './calendar-utils'

type Group = keyof Filters
export function Dialog({ title, close, children, group }: {
  title: string, close: () => void, children: ReactNode, group?: Group
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!
    const previous = document.activeElement
    el.showModal()
    if (group) el.querySelector<HTMLElement>('[name="' + group + '"]')?.focus()
    return () => {
      el.close()
      if (previous instanceof HTMLElement && previous !== document.body && previous.isConnected) previous.focus()
      else document.querySelector<HTMLElement>('.cal-switch [aria-pressed=true]')?.focus()
    }
  }, [group])
  return <dialog className="cal-dialog" ref={ref} aria-labelledby="cal-title"
    onCancel={e => { e.preventDefault(); close() }}
    onKeyDown={e => {
      if (e.key !== 'Tab') return
      const nodes = ref.current!.querySelectorAll<HTMLElement>('button,input,select,a[href]')
      const first = nodes[0], last = nodes[nodes.length-1]
      if (e.shiftKey && e.target === first || !e.shiftKey && e.target === last) {
        e.preventDefault()
        const target = e.shiftKey ? last : first
        target.focus()
      }
    }}>
    <div className="cal-dialog-title"><h2 id="cal-title">{title}</h2>
      <button aria-label="Cerrar" onClick={close}><Icon name="x" size={24}/></button>
    </div>
    {children}
  </dialog>
}

export function FilterForm({ filters, items, apply }: {
  filters: Filters, items: EventItem[], apply: (value: Filters) => void
}) {
  const [draft,setDraft] = useState<Filters>({cat: filters.cat, mod: filters.mod})
  const {cat,mod} = draft
  return <form onSubmit={e => { e.preventDefault(); apply(draft) }}>
    <fieldset><legend>Categoría</legend>
      {keys.map(key => <label key={key}>
        <input type="checkbox" name="cat" checked={cat.includes(key)} onChange={e =>
          setDraft({mod, cat: e.target.checked ? [...cat,key] : cat.filter(k => k !== key)})}/>
        <Icon name="check"/>{categories[key]}
      </label>)}
    </fieldset>
    <label className="cal-mode">Modalidad
      <select className="field" name="mod" value={mod || ''} onChange={e =>
        setDraft({cat, mod: (e.target.value || undefined) as Filters['mod']})}>
        <option value="">Todas</option><option>Presencial</option><option>En línea</option>
      </select>
    </label>
    <div className="cal-actions">
      <button className="btn" type="submit"><span aria-live="polite">Ver {count(filterEvents(items,draft).length)}</span><Icon name="arrow-right"/></button>
      <button type="button" onClick={() => setDraft({cat:[]})}>Limpiar</button>
    </div>
  </form>
}
