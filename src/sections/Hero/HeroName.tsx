import { cn } from '@/lib/cn'

type Props = {
  first: string
  last: string
  className?: string
}

/**
 * A assinatura tipográfica: o primeiro nome em peso 900 e largura máxima (125%),
 * o sobrenome em peso 300 e largura mínima (62%), no mesmo corpo.
 *
 * O corpo é calculado a partir da largura do contêiner externo (unidades `cqw`)
 * para que "Victor" ocupe exatamente a largura disponível em qualquer tela.
 * (O contêiner precisa ser um ancestral: um elemento não consulta a si mesmo.)
 * A largura (`--wdth`) é uma propriedade CSS registrada: a abertura a anima em CSS
 * e, depois, o GSAP a controla pelo scroll.
 */
export function HeroName({ first, last, className }: Props) {
  return (
    <div className={cn('@container w-full', className)}>
      <h1 className="hero-name select-none" translate="no">
        <span data-name-first className="hero-name-word hero-name-first block">
          {first}
        </span>
        <span className="sr-only"> </span>
        <span data-name-last className="hero-name-word hero-name-last block">
          {last}
        </span>
      </h1>
    </div>
  )
}
