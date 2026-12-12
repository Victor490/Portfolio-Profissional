import type { RefObject } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'

/**
 * Movimento do capítulo 03 (preparado só perto da tela: `lazy`):
 * - Empresa de cada cena exposta por máscara enquanto se alarga (62 → 112).
 * - Desafio revelado por máscara.
 * - Celular: o período da cena abre por máscara.
 * - Grafo de commits (desktop): a linha vertical é desenhada pelo scroll (scaleY, scrub).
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

      // Grafo de commits (desktop): a linha é desenhada pelo scroll, da primeira
      // cena à última. Sem isto, ela preenche por etapa (CSS).
      const line = q('[data-commit-line]')[0]
      const scenes = q('[data-scene]')
      if (line && !compact && scenes.length > 1) {
        line.setAttribute('data-scrubbed', '')
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: scenes[0],
              endTrigger: scenes[scenes.length - 1],
              start: 'center center',
              end: 'center center',
              scrub: 0.4,
            },
          },
        )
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
