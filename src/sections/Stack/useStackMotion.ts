import type { RefObject } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'

/**
 * Capítulo 05, por área, quando ela entra na tela: o fio se estende e as tecnologias
 * sobem em sequência curta (≤ 60 ms entre elas). Só transform e opacity.
 */
export function useStackMotion(ref: RefObject<HTMLElement | null>) {
  useDeferredGsap(
    ref,
    ({ gsap }, el) => {
      for (const row of gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-stack-row]'))) {
        const rule = row.querySelector('[data-stack-rule]')
        const items = row.querySelectorAll('[data-stack-item]')
        const tl = gsap.timeline({
          defaults: { ease: 'expo.out' },
          scrollTrigger: { trigger: row, start: 'top 88%', once: true },
        })
        if (rule) tl.from(rule, { scaleX: 0, duration: 1.2 }, 0)
        if (items.length) {
          tl.from(items, { yPercent: 40, opacity: 0, duration: 0.9, stagger: 0.05 }, 0.1)
        }
      }
    },
    { lazy: true },
  )
}
