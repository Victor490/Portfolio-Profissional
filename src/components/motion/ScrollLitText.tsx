import { useRef } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'
import { cn } from '@/lib/cn'

type Segment = { text: string; className?: string }

type Props = {
  /** Trechos da frase, cada um com o próprio estilo (ex.: leve × pesado) */
  segments: Segment[]
  className?: string
  /** Opacidade das palavras ainda apagadas */
  dim?: number
}

/**
 * Frase que acende palavra por palavra conforme o scroll (SplitText + scrub).
 *
 * O CSS declara tudo aceso; o GSAP parte de `dim` só quando carrega, e só sem
 * movimento reduzido. As palavras continuam texto real (sem aria-label sintético):
 * o leitor de tela lê a frase normalmente.
 */
export function ScrollLitText({ segments, className, dim = 0.15 }: Props) {
  const ref = useRef<HTMLParagraphElement>(null)

  useDeferredGsap(
    ref,
    ({ gsap, SplitText }, el) => {
      if (!SplitText) return
      const split = SplitText.create(el.querySelectorAll('[data-lit-segment]'), {
        type: 'words',
        tag: 'span',
        aria: 'none',
      })
      gsap.fromTo(
        split.words,
        { opacity: dim },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 42%', scrub: 0.5 },
        },
      )
      return () => split.revert()
    },
    { lazy: true, splitText: true },
  )

  return (
    <p ref={ref} className={className}>
      {segments.map((s, i) => (
        <span key={i} data-lit-segment className={cn('block', s.className)}>
          {s.text}
          {i < segments.length - 1 && ' '}
        </span>
      ))}
    </p>
  )
}
