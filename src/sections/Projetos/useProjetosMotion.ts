import type { RefObject } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'

/**
 * Capítulo 04: cada capa abre como uma cortina (de cima para baixo) e o título é
 * exposto por máscara; nas linhas do índice, o fio se estende antes do título.
 * No desktop, a imagem desliza alguns pixels dentro da capa.
 */
export function useProjetosMotion(ref: RefObject<HTMLElement | null>) {
  useDeferredGsap(
    ref,
    ({ gsap }, el) => {
      const desktop = window.matchMedia('(width >= 64rem) and (pointer: fine)').matches
      for (const item of gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-project]'))) {
        const cover = item.querySelector('[data-cover]')
        const media = item.querySelector('[data-cover-media]')
        const title = item.querySelector('[data-project-title]')
        const rule = item.querySelector('[data-project-rule]')
        const tl = gsap.timeline({
          defaults: { ease: 'expo.out' },
          scrollTrigger: { trigger: item, start: 'top 85%', once: true },
        })
        if (cover) tl.from(cover, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.4 }, 0)
        if (rule) tl.from(rule, { scaleX: 0, duration: 1.2 }, 0)
        if (title) tl.from(title, { clipPath: 'inset(-20% 100% -25% 0)', duration: 1.2 }, 0.2)

        if (desktop && media) {
          gsap.fromTo(
            media,
            { yPercent: 4 },
            {
              yPercent: -4,
              ease: 'none',
              immediateRender: false,
              scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        }
      }
    },
    { lazy: true },
  )
}
