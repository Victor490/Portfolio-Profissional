import { ScrollLitText } from '@/components/motion/ScrollLitText'
import { cn } from '@/lib/cn'

type Props = {
  quiet: string
  loud: string
  className?: string
}

/**
 * Duas frases com o mesmo contraste do nome no hero: a primeira leve e estreita
 * (o que não é), a segunda pesada e larga (o que é). Com o scroll, a frase acende
 * palavra por palavra (ScrollLitText). Estado final do CSS: tudo aceso.
 */
export function Manifesto({ quiet, loud, className }: Props) {
  return (
    <div data-manifesto className={cn('grid-page', className)}>
      <ScrollLitText
        className="col-span-4 text-statement md:col-span-7 md:col-start-2 lg:col-span-10 lg:col-start-3"
        segments={[
          { text: quiet, className: 'manifesto-line manifesto-quiet' },
          { text: loud, className: 'manifesto-line manifesto-loud' },
        ]}
      />
    </div>
  )
}
