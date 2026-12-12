import { useRef } from 'react'
import type { CodeShowcase } from '@/types/content'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/cn'
import { CodeBlock } from './CodeBlock'
import './code.css'

type Props = {
  showcase: CodeShowcase
  className?: string
}

const MORPH_QUERY = '(min-width: 64rem) and (prefers-reduced-motion: no-preference)'

/**
 * O legado vira código moderno conforme a rolagem.
 *
 * Desktop: a janela fica fixa (`position: sticky` dentro de uma trilha alta; a
 * rolagem continua nativa) enquanto uma linha de varredura desce e cada linha
 * COBOL dá lugar à linha Java equivalente (scrub, só opacity/transform).
 * Celular, tablet e movimento reduzido: as duas versões, uma depois da outra, sem fixar.
 *
 * Estado final do CSS no modo fixo: o Java visível. Sem GSAP, o leitor vê o resultado.
 */
export function CobolToJava({ showcase, className }: Props) {
  const ref = useRef<HTMLElement>(null)
  const morph = useMediaQuery(MORPH_QUERY)
  const { from, to, caption } = showcase

  useDeferredGsap(
    ref,
    ({ gsap }, el) => {
      if (!window.matchMedia(MORPH_QUERY).matches) return
      const q = gsap.utils.selector(el)
      const fromLines = q('[data-pane="from"] .code-line')
      const toLines = q('[data-pane="to"] .code-line')
      const steps = Math.max(fromLines.length, toLines.length)

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top 18%', end: 'bottom 92%', scrub: 0.6 },
      })
      tl.fromTo(q('[data-scan]'), { yPercent: 0, opacity: 1 }, { yPercent: 100, duration: 1 }, 0)
        .fromTo(q('[data-label-from]'), { opacity: 1 }, { opacity: 0.35, duration: 1 }, 0)
        .fromTo(q('[data-label-to]'), { opacity: 0.35 }, { opacity: 1, duration: 1 }, 0)
      for (let i = 0; i < steps; i++) {
        // A troca acontece quando a varredura passa pela linha
        const at = (i + 0.7) / steps
        const out = fromLines[i]
        const into = toLines[i]
        if (out) tl.fromTo(out, { opacity: 1, x: 0 }, { opacity: 0, x: -12, duration: 0.1 }, at)
        if (into) tl.fromTo(into, { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: 0.12 }, at)
      }
      tl.to(q('[data-scan]'), { opacity: 0, duration: 0.08 }, 1).to({}, { duration: 0.15 })
    },
    { lazy: true, deps: [morph] },
  )

  if (!morph) {
    return (
      <figure className={cn('code-stack flex flex-col gap-4', className)}>
        <div className="code-window">
          <p className="code-bar">{from.language}</p>
          <CodeBlock sample={from} label={`Antes, em ${from.language}`} />
        </div>
        <div className="code-window">
          <p className="code-bar">{to.language}</p>
          <CodeBlock sample={to} label={`Depois, em ${to.language}`} />
        </div>
        <figcaption className="text-caption text-silver">{caption}</figcaption>
      </figure>
    )
  }

  return (
    <figure ref={ref} data-code-morph className={cn('code-morph relative', className)}>
      <div className="code-morph-sticky sticky flex flex-col gap-4">
        <div className="code-window">
          <p className="code-bar">
            <span data-label-from>{from.language}</span>
            <span aria-hidden="true" className="text-line">
              /
            </span>
            <span data-label-to>{to.language}</span>
          </p>
          <div className="code-stage relative grid overflow-x-auto">
            <CodeBlock sample={from} pane="from" label={`Antes, em ${from.language}`} />
            <CodeBlock sample={to} pane="to" label={`Depois, em ${to.language}`} />
            <span data-scan aria-hidden="true" className="code-scan" />
          </div>
        </div>
        <figcaption className="text-caption text-silver">{caption}</figcaption>
      </div>
    </figure>
  )
}
