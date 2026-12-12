import { useRef } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/cn'
import './tech-shift.css'

type Props = {
  /** Tecnologia de origem (ex.: 'COBOL') */
  from: string
  /** Tecnologia de destino (ex.: 'Java') */
  to: string
  className?: string
}

const SWEEP_QUERY = '(min-width: 64rem) and (prefers-reduced-motion: no-preference)'

/**
 * A modernização como tipografia, no mesmo contraste do nome no hero:
 * o legado leve e estreito (300/62, prata) e o novo pesado e largo (900/125, papel).
 *
 * Desktop: o palco fica parado (`position: sticky` numa trilha alta; rolagem nativa)
 * enquanto uma luz tungstênio atravessa a palavra e a converte (scrub): a antiga é
 * apagada atrás da luz e a nova é revelada por ela, alargando-se.
 * Celular, tablet e movimento reduzido: as duas palavras empilhadas, sem fixar.
 *
 * Decorativo (`aria-hidden`): o desafio, logo acima, já diz o mesmo em texto.
 */
export function TechShift({ from, to, className }: Props) {
  const ref = useRef<HTMLElement>(null)
  const sweep = useMediaQuery(SWEEP_QUERY)

  useDeferredGsap(
    ref,
    ({ gsap }, el) => {
      const q = gsap.utils.selector(el)
      if (!window.matchMedia(SWEEP_QUERY).matches) {
        // Sem fixar: o novo nome é exposto uma vez, ao entrar na tela
        gsap.from(q('[data-shift-to]'), {
          clipPath: 'inset(-20% 100% -20% 0)',
          '--wdth': 62,
          duration: 1.3,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        })
        return
      }
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: el, start: 'top 20%', end: 'bottom 85%', scrub: 0.6 },
        })
        .fromTo(q('[data-shift-beam]'), { xPercent: 0, opacity: 1 }, { xPercent: 100 }, 0)
        .fromTo(
          q('[data-shift-from]'),
          { clipPath: 'inset(-20% -4% -20% 0%)' },
          { clipPath: 'inset(-20% -4% -20% 100%)' },
          0,
        )
        .fromTo(
          q('[data-shift-to]'),
          { clipPath: 'inset(-20% 100% -20% 0%)', '--wdth': 62 },
          { clipPath: 'inset(-20% -4% -20% 0%)', '--wdth': 125 },
          0,
        )
        .to(q('[data-shift-beam]'), { opacity: 0, duration: 0.1 })
        .to({}, { duration: 0.15 })
    },
    { lazy: true, deps: [sweep] },
  )

  return (
    <figure
      ref={ref}
      aria-hidden="true"
      className={cn('tech-shift @container relative', sweep && 'tech-shift-sweep', className)}
    >
      <div className={cn(sweep && 'tech-shift-sticky sticky')}>
        <div className={cn('relative', sweep ? 'grid' : 'flex flex-col')}>
          <span data-shift-from className="shift-word shift-from" translate="no">
            {from}
          </span>
          <span data-shift-to className="shift-word shift-to" translate="no">
            {to}
          </span>
          {sweep && (
            <span data-shift-beam className="shift-beam">
              <span />
            </span>
          )}
        </div>
      </div>
    </figure>
  )
}
