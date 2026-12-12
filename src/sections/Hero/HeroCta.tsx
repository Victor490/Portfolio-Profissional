import { cn } from '@/lib/cn'
import { scrollToId } from '@/lib/scroll'

type Props = { label: string; target: string; className?: string }

/**
 * Ação principal da primeira tela: leva ao contato. O único botão preenchido do
 * site usa o acento tungstênio (o resto da página o usa só em fios e marcadores).
 */
export function HeroCta({ label, target, className }: Props) {
  return (
    <a
      href={`#${target}`}
      onClick={(event) => {
        event.preventDefault()
        scrollToId(target)
      }}
      className={cn('hero-cta', className)}
    >
      {label}
    </a>
  )
}
