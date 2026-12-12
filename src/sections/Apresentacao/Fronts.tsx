import type { Front } from '@/types/content'
import { cn } from '@/lib/cn'

type Props = {
  fronts: Front[]
  className?: string
}

/* Escada: cada frente começa mais à direita, a partir do tablet. */
const STEP = [
  'md:col-start-1 lg:col-start-1',
  'md:col-start-3 lg:col-start-4',
  'md:col-start-5 lg:col-start-7',
]

/**
 * As três frentes de atuação. Não são cards nem colunas iguais: descem em diagonal
 * pelo grid, e cada palavra é exposta por máscara enquanto se alarga, como o nome no hero.
 */
export function Fronts({ fronts, className }: Props) {
  return (
    <div className={cn('grid-page gap-y-16 md:gap-y-24', className)}>
      {fronts.map((front, i) => (
        <div
          key={front.title}
          data-front
          className={cn('col-span-4 md:col-end-[-1]', STEP[i % STEP.length])}
        >
          <h3 data-front-word className="front-word text-display font-extrabold text-paper">
            {front.title}
          </h3>
          <p
            data-front-text
            className="mt-4 ml-[25%] max-w-[32ch] text-body text-silver md:mt-6 md:ml-0"
          >
            {front.text}
          </p>
        </div>
      ))}
    </div>
  )
}
