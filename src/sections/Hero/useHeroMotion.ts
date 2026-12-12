import type { RefObject } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'

/**
 * Resposta do hero ao scroll e ao ponteiro (GSAP carregado sob demanda).
 *
 * - Scroll (todas as telas): a cena "apaga" — o retrato desce devagar e escurece
 *   junto com o texto (camadas de opacidade, não `filter`, para manter 60 fps) e o indicador some.
 * - Desktop com ponteiro preciso: o nome converge — "Victor" condensa (125 → 92) e
 *   "Gabriel" expande (62 → 92) até virarem um bloco só; o retrato segue o ponteiro
 *   alguns pixels, e a luz se move no sentido oposto.
 */
export function useHeroMotion(scope: RefObject<HTMLElement | null>): void {
  useDeferredGsap(scope, ({ gsap }, el) => {
    const q = gsap.utils.selector(el)
    const mm = gsap.matchMedia()

    // A abertura em CSS termina em ~1,6 s; o scroll só assume depois disso
    // para não disputar as mesmas propriedades.
    const exit = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      },
    })
    exit
      .to(q('[data-portrait-parallax]'), { yPercent: 9 }, 0)
      .to(q('[data-portrait-dimmer]'), { opacity: 0.78 }, 0)
      .to(q('[data-scroll-cue]'), { opacity: 0, duration: 0.15 }, 0)

    // A cena inteira apaga: o texto acompanha a foto e some até a metade da saída,
    // antes de passar por baixo do header
    gsap.to(q('[data-hero-content]'), {
      opacity: 0,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: '55% top', scrub: 0.4 },
    })

    mm.add('(min-width: 48rem) and (pointer: fine)', () => {
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom 35%', scrub: 0.8 },
        })
        // A frase sai de cena antes de o sobrenome se alargar até ela
        .to(q('[data-hero-statement]'), { opacity: 0, duration: 0.12 }, 0)
        .to(q('[data-name-first]'), { '--wdth': 92 }, 0)
        .to(q('[data-name-last]'), { '--wdth': 92 }, 0)

      // Ponteiro: deslocamento sutil, com inércia
      const media = q('[data-portrait-parallax]')[0]
      const lightEl = q('[data-portrait-light]')[0]
      if (!media || !lightEl) return
      const mx = gsap.quickTo(media, 'x', { duration: 1.2, ease: 'power3.out' })
      const my = gsap.quickTo(media, 'y', { duration: 1.2, ease: 'power3.out' })
      const lx = gsap.quickTo(lightEl, 'x', { duration: 1.6, ease: 'power3.out' })
      const onMove = (event: PointerEvent) => {
        const nx = event.clientX / window.innerWidth - 0.5
        const ny = event.clientY / window.innerHeight - 0.5
        mx(nx * -14)
        my(ny * -10)
        lx(nx * 24)
      }
      window.addEventListener('pointermove', onMove, { passive: true })
      return () => window.removeEventListener('pointermove', onMove)
    })

    return () => mm.revert()
  })
}
