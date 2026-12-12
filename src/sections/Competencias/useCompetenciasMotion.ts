import type { RefObject } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'

/**
 * Capítulo 06: os blocos do bento acendem em sequência (cortina abrindo de cima,
 * 60 ms entre os blocos que entram juntos na tela, via ScrollTrigger.batch).
 */
export function useCompetenciasMotion(ref: RefObject<HTMLElement | null>) {
  useDeferredGsap(
    ref,
    ({ gsap, ScrollTrigger }, el) => {
      const tiles = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-tile]'))
      const hidden = 'inset(0% 0% 100% 0% round 2px)'
      // Só esconde blocos que ainda estão abaixo da tela (os já visíveis ficam como estão)
      const below = tiles.filter((t) => t.getBoundingClientRect().top > window.innerHeight * 0.88)
      gsap.set(below, { clipPath: hidden })
      ScrollTrigger.batch(below, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            clipPath: 'inset(0% 0% 0% 0% round 2px)',
            duration: 1.2,
            stagger: 0.06,
            ease: 'expo.out',
            clearProps: 'clipPath',
          }),
      })
    },
    { lazy: true },
  )
}
