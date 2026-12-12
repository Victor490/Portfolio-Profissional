import { cn } from '@/lib/cn'

type Props = {
  items: string[]
  className?: string
}

/**
 * Tecnologias de um projeto como etiquetas em mono. O GSAP as "digita" em
 * sequência ao entrar na tela (`[data-stack-tag]`, ver useProjetosMotion).
 */
export function StackTags({ items, className }: Props) {
  if (items.length === 0) return null
  return (
    <ul aria-label="Tecnologias" className={cn('flex flex-wrap gap-2', className)}>
      {items.map((item) => (
        <li key={item} data-stack-tag className="stack-tag">
          {item}
        </li>
      ))}
    </ul>
  )
}
