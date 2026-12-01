import { useId, useState, type ReactNode } from 'react'
import { Icon } from './Icon'

export type AccordionItem = {
  id: string
  title: string
  content: ReactNode
}

export function Accordion({ items, allowMultiple = false }: { items: AccordionItem[]; allowMultiple?: boolean }) {
  const [open, setOpen] = useState<Set<string>>(new Set())
  const baseId = useId()

  const toggle = (id: string) => {
    setOpen((prev) => {
      const next = new Set(allowMultiple ? prev : [])
      if (prev.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = open.has(item.id)
        const panelId = `${baseId}-panel-${item.id}`
        const headerId = `${baseId}-header-${item.id}`
        return (
          <div key={item.id} className={`accordion-item glass ${isOpen ? 'is-open' : ''}`}>
            <h3 className="accordion-heading">
              <button
                type="button"
                id={headerId}
                className="accordion-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                <span>{item.title}</span>
                <Icon name="chevron-down" size={18} decorative className="accordion-chevron" />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              className="accordion-panel"
              hidden={!isOpen}
            >
              <div className="accordion-body">{item.content}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
