import type { RefObject } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'

/**
 * Capítulo 06: os blocos do bento acendem como cortinas abrindo de cima.
 * Blocos da mesma linha entram com 60 ms de diferença.
 */
export function useCompetenciasMotion(ref: RefObject<HTMLElement | null>) {
  useDeferredGsap(
    ref,
    ({ gsap }, el) => {
      const tiles = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-tile]'))
      tiles.forEach((tile, i) => {
        gsap.from(tile, {
          clipPath: 'inset(0% 0% 100% 0% round 0.5rem)',
          duration: 1.2,
          delay: (i % 2) * 0.06,
          ease: 'expo.out',
          scrollTrigger: { trigger: tile, start: 'top 88%', once: true },
        })
      })
    },
    { lazy: true },
  )
}
