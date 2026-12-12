import type { RefObject } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'

/**
 * Movimento do capítulo 02 (nada sobe de baixo para cima):
 * - Manifesto: cada frase exposta por máscara; depois a luz migra com o scroll
 *   (a primeira frase se apaga para prata, a segunda acende para papel).
 * - Foto: cortina abrindo de cima, mídia assentando (1.12 → 1), exposição e
 *   parallax interno lento; a luz tungstênio sobe enquanto a foto chega ao centro.
 * - Ficha: as linhas finas se desenham da esquerda.
 * - Frentes: palavra exposta enquanto se alarga (62 → final); o ponto tungstênio
 *   marca a frente que está no centro da tela.
 */
export function useApresentacaoMotion(ref: RefObject<HTMLElement | null>) {
  useDeferredGsap(
    ref,
    ({ gsap, ScrollTrigger }, el) => {
      const q = gsap.utils.selector(el)
      const root = getComputedStyle(document.documentElement)
      const paper = root.getPropertyValue('--color-paper').trim()
      const silver = root.getPropertyValue('--color-silver').trim()

      // Manifesto
      const manifesto = q('[data-manifesto]')[0]
      const [quiet, loud] = q('[data-manifesto-line]')
      if (manifesto && quiet && loud) {
        gsap.from([quiet, loud], {
          clipPath: 'inset(-15% 100% -20% 0)',
          duration: 1.3,
          stagger: 0.22,
          ease: 'expo.out',
          scrollTrigger: { trigger: manifesto, start: 'top 78%', once: true },
        })
        gsap
          .timeline({
            scrollTrigger: { trigger: manifesto, start: 'top 80%', end: 'center 45%', scrub: 0.6 },
          })
          .fromTo(quiet, { color: paper }, { color: silver, ease: 'none' }, 0)
          .fromTo(loud, { color: silver }, { color: paper, ease: 'none' }, 0.15)
      }

      // Foto
      const frame = q('[data-photo-frame]')[0]
      if (frame) {
        const enter = { trigger: frame, start: 'top 82%', once: true }
        gsap.from(frame, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 1.6,
          ease: 'expo.out',
          scrollTrigger: enter,
        })
        gsap.from(q('[data-photo-parallax] > *'), {
          scale: 1.12,
          duration: 2.4,
          ease: 'power3.out',
          scrollTrigger: enter,
        })
        gsap.fromTo(
          q('[data-photo-exposure]'),
          { opacity: 1 },
          { opacity: 0, duration: 1.8, ease: 'power2.out', scrollTrigger: enter },
        )
        gsap.fromTo(
          q('[data-photo-parallax]'),
          { yPercent: 5 },
          {
            yPercent: -5,
            ease: 'none',
            scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
        gsap.from(q('[data-photo-light]'), {
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top 75%', end: 'center center', scrub: 0.6 },
        })
      }

      // Ficha
      const facts = q('[data-fact]')
      if (facts.length) {
        gsap.from(q('[data-fact-line]'), {
          scaleX: 0,
          duration: 1.1,
          stagger: 0.06,
          ease: 'expo.out',
          scrollTrigger: { trigger: facts[0], start: 'top 85%', once: true },
        })
        gsap.from(q('[data-fact] > dt, [data-fact] > dd, [data-presentation-intro]'), {
          opacity: 0,
          duration: 0.9,
          stagger: 0.04,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: q('[data-presentation-intro]')[0],
            start: 'top 85%',
            once: true,
          },
        })
      }

      // Frentes
      for (const front of q('[data-front]')) {
        const word = front.querySelector('[data-front-word]')
        const text = front.querySelector('[data-front-text]')
        gsap
          .timeline({
            defaults: { ease: 'expo.out' },
            scrollTrigger: { trigger: front, start: 'top 80%', once: true },
          })
          .from(word, { clipPath: 'inset(-20% 100% -25% 0)', '--wdth': 62, duration: 1.3 }, 0)
          .from(text, { opacity: 0, duration: 0.9, ease: 'power2.out' }, 0.35)
        if (word) {
          ScrollTrigger.create({
            trigger: front,
            start: 'top 55%',
            end: 'bottom 45%',
            toggleClass: { targets: word, className: 'is-lit' },
          })
        }
      }
    },
    { lazy: true },
  )
}
