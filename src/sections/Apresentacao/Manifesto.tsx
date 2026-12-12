import { cn } from '@/lib/cn'

type Props = {
  quiet: string
  loud: string
  className?: string
}

/**
 * Duas frases com o mesmo contraste do nome no hero: a primeira leve e estreita
 * (o que não é), a segunda pesada e larga (o que é). Com o scroll, a luz passa
 * de uma para a outra. Estado final do CSS: primeira em prata, segunda em papel.
 */
export function Manifesto({ quiet, loud, className }: Props) {
  return (
    <div data-manifesto className={cn('grid-page', className)}>
      <p className="col-span-4 text-statement md:col-span-7 md:col-start-2 lg:col-span-10 lg:col-start-3">
        <span data-manifesto-line className="manifesto-line manifesto-quiet">
          {quiet}
        </span>{' '}
        <span data-manifesto-line className="manifesto-line manifesto-loud">
          {loud}
        </span>
      </p>
    </div>
  )
}
