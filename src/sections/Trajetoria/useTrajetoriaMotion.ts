import type { RefObject } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'

/**
 * Movimento do capítulo 03 (preparado só perto da tela: `lazy`):
 * - Empresa de cada cena exposta por máscara enquanto se alarga (62 → 112).
 * - Desafio revelado por máscara.
 * - Celular: o período da cena abre por máscara.
 * - Encerramento: "construído." se constrói com o scroll (62 → 125).
 * A troca de período na coluna fixa é CSS (não depende deste hook).
 */
export function useTrajetoriaMotion(ref: RefObject<HTMLElement | null>) {
  useDeferredGsap(
    ref,
    ({ gsap }, el) => {
      const q = gsap.utils.selector(el)
      // O período da cena só existe abaixo de 64rem (no desktop ele está na coluna fixa)
      const compact = window.matchMedia('(width < 64rem)').matches

      for (const scene of q('[data-scene]')) {
        const company = scene.querySelector('[data-scene-company]')
        const challenge = scene.querySelector('[data-scene-challenge]')
        const period = scene.querySelector('[data-scene-period]')
        const tl = gsap.timeline({
          defaults: { ease: 'expo.out' },
          scrollTrigger: { trigger: scene, start: 'top 75%', once: true },
        })
        if (period && compact) {
          tl.from(period, { clipPath: 'inset(-12% 100% -12% 0)', duration: 1.2 }, 0)
        }
        if (company) {
          tl.from(
            company,
            { clipPath: 'inset(-20% 100% -25% 0)', '--wdth': 62, duration: 1.2 },
            0.1,
          )
        }
        if (challenge) {
          tl.from(challenge, { clipPath: 'inset(-20% 100% -25% 0)', duration: 1.4 }, 0.45)
        }
      }

      const build = q('[data-closing-build]')[0]
      if (build) {
        gsap.fromTo(
          build,
          { '--wdth': 62 },
          {
            '--wdth': 125,
            ease: 'none',
            scrollTrigger: {
              trigger: q('[data-closing]')[0],
              start: 'top 85%',
              end: 'bottom 45%',
              scrub: 0.8,
            },
          },
        )
      }
    },
    { lazy: true },
  )
}
