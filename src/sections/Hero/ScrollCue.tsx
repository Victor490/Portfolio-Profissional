import { cn } from '@/lib/cn'
import { scrollToId } from '@/lib/scroll'

type Props = {
  targetId: string
  className?: string
}

/**
 * Indicador de rolagem: uma linha fina onde um ponto de luz desce em loop.
 * É também um atalho real para o próximo capítulo (alvo de toque ≥ 44 px).
 */
export function ScrollCue({ targetId, className }: Props) {
  return (
    <a
      href={`#${targetId}`}
      data-scroll-cue
      onClick={(event) => {
        event.preventDefault()
        scrollToId(targetId)
      }}
      className={cn(
        'group inline-flex min-h-11 min-w-11 items-center justify-center gap-3 text-caption text-silver transition-colors duration-(--dur-micro) hover:text-paper md:justify-start',
        className,
      )}
    >
      <span aria-hidden="true" className="relative block h-10 w-px overflow-hidden bg-line">
        <span className="scroll-cue-light absolute inset-x-0 top-0 block h-3 bg-tungsten" />
      </span>
      <span className="max-md:sr-only">Role para continuar</span>
    </a>
  )
}
