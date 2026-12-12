import type { RefObject } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'

/**
 * Capítulo 05: o nome da empresa é exposto como o nome no hero (máscara + largura que
 * se inverte), a frase acende, e as linhas dos serviços se desenham da esquerda.
 */
export function useEmpreendedorismoMotion(ref: RefObject<HTMLElement | null>) {
  useDeferredGsap(
    ref,
    ({ gsap }, el) => {
      const q = gsap.utils.selector(el)
      gsap
        .timeline({
          defaults: { ease: 'expo.out' },
          scrollTrigger: { trigger: q('.business-name')[0], start: 'top 80%', once: true },
        })
        .from(
          q('[data-business-first]'),
          { clipPath: 'inset(-12% 100% -12% 0)', '--wdth': 62, duration: 1.3 },
          0,
        )
        .from(
          q('[data-business-rest]'),
          { clipPath: 'inset(-12% 100% -12% 0)', '--wdth': 125, duration: 1.3 },
          0.18,
        )
        .from(q('[data-business-statement]'), { opacity: 0, duration: 1 }, 0.6)

      gsap.from(q('[data-service-line]'), {
        scaleX: 0,
        duration: 1.1,
        stagger: 0.06,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('[data-service]')[0], start: 'top 85%', once: true },
      })
    },
    { lazy: true },
  )
}
