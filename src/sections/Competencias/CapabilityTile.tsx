import { useState, type PointerEvent } from 'react'
import type { CapabilityArea } from '@/types/content'
import { cn } from '@/lib/cn'

type Props = {
  area: CapabilityArea
  featured?: boolean
  className?: string
}

/**
 * Uma área do bento. Competências com `usedIn` são botões: selecionar troca a linha
 * de rodapé ("Na prática") pelos lugares onde a competência aparece. Funciona com
 * toque, mouse e teclado; nada depende de hover.
 */
export function CapabilityTile({ area, featured = false, className }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const current = area.items.find((item) => item.name === selected)
  const footerId = `cap-${area.id}-pratica`

  // Luz que segue o ponteiro (só com mouse; escreve CSS vars, sem re-render)
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <article
      data-tile
      aria-labelledby={`cap-${area.id}`}
      onPointerMove={onPointerMove}
      className={cn(
        'bento-tile relative flex min-h-[18rem] flex-col overflow-hidden rounded-[2px] bg-graphite p-6 md:p-8 lg:p-10',
        className,
      )}
    >
      <h3 id={`cap-${area.id}`} className="text-title font-bold text-paper">
        {area.title}
      </h3>

      <ul
        className={cn(
          'mt-8 flex flex-wrap items-baseline gap-x-5 gap-y-3',
          featured ? 'text-statement font-semibold' : 'text-lead',
        )}
      >
        {area.items.map((item) =>
          item.usedIn && item.usedIn.length > 0 ? (
            <li key={item.name}>
              <button
                type="button"
                aria-pressed={selected === item.name}
                aria-describedby={footerId}
                onClick={() => setSelected((s) => (s === item.name ? null : item.name))}
                className="cap-item cursor-pointer text-left text-paper"
              >
                {item.name}
              </button>
            </li>
          ) : (
            <li key={item.name} className="text-paper/70">
              {item.name}
            </li>
          ),
        )}
      </ul>

      <p
        id={footerId}
        aria-live="polite"
        className="mt-auto max-w-[44ch] pt-10 text-body text-silver"
      >
        {current?.usedIn ? (
          <>
            <span className="text-paper">{current.name}</span> na prática:{' '}
            <span className="text-paper">{current.usedIn.join(', ')}</span>.
          </>
        ) : (
          area.practice
        )}
      </p>
    </article>
  )
}
