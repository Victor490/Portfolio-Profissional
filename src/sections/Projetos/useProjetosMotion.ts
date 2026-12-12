import type { RefObject } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'

/**
 * Capítulo 04, por projeto, quando ele entra na tela:
 * - capa abre como cortina; nas linhas do índice, o fio se estende;
 * - o número roda como odômetro (00 → 03);
 * - o título sobe linha por linha dentro de uma máscara (SplitText `mask: 'lines'`),
 *   e o split é desfeito no fim: o hover volta a alargar o título sem quebrar linhas;
 * - as tecnologias são "digitadas", uma depois da outra.
 * No desktop, a imagem da capa desliza alguns pixels dentro dela (scrub).
 */
export function useProjetosMotion(ref: RefObject<HTMLElement | null>) {
  useDeferredGsap(
    ref,
    ({ gsap, SplitText }, el) => {
      if (!SplitText) return
      const desktop = window.matchMedia('(width >= 64rem) and (pointer: fine)').matches
      const splits: { revert: () => void }[] = []

      for (const item of gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-project]'))) {
        const cover = item.querySelector('[data-cover]')
        const media = item.querySelector('[data-cover-media]')
        const title = item.querySelector<HTMLElement>('[data-project-title]')
        const rule = item.querySelector('[data-project-rule]')
        const strips = item.querySelectorAll('[data-odo-strip]')
        const tags = item.querySelectorAll('[data-stack-tag]')

        const tl = gsap.timeline({
          defaults: { ease: 'expo.out' },
          scrollTrigger: { trigger: item, start: 'top 85%', once: true },
        })
        if (cover) tl.from(cover, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.4 }, 0)
        if (rule) tl.from(rule, { scaleX: 0, duration: 1.2 }, 0)
        if (strips.length) tl.from(strips, { y: 0, duration: 1.3, stagger: 0.12 }, 0.1)

        if (title) {
          const split = SplitText.create(title, { type: 'lines', mask: 'lines', aria: 'auto' })
          splits.push(split)
          tl.from(
            split.lines,
            { yPercent: 110, duration: 1.1, stagger: 0.08, onComplete: () => split.revert() },
            0.15,
          )
        }

        // Tecnologias "digitadas": a etiqueta aparece e as letras entram uma a uma
        // (22 ms cada); a próxima etiqueta começa quando a anterior termina
        let at = 0.45
        for (const tag of tags) {
          const typed = SplitText.create(tag, { type: 'chars', aria: 'none' })
          splits.push(typed)
          tl.from(tag, { opacity: 0, duration: 0.15, ease: 'power1.out' }, at)
          tl.from(
            typed.chars,
            {
              opacity: 0,
              duration: 0.01,
              stagger: 0.022,
              ease: 'none',
              onComplete: () => typed.revert(),
            },
            at,
          )
          at += typed.chars.length * 0.022 + 0.06
        }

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

      return () => splits.forEach((s) => s.revert())
    },
    { lazy: true, splitText: true },
  )
}
