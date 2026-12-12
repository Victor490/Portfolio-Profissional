import { useRef, type CSSProperties } from 'react'
import type { Chapter } from '@/types/content'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'
import './chapter-opening.css'

type Props = {
  chapter: Chapter
  /** id do h2, para o aria-labelledby da seção */
  titleId: string
}

/**
 * Abertura de capítulo: a passagem entre cenas.
 *
 * Uma linha fina atravessa a página (a luz tungstênio corre por ela e se apaga),
 * o número aparece e o título é exposto por máscara enquanto se alarga (62 → final).
 * O estado final é o do CSS: sem JS ou com movimento reduzido, tudo já está visível.
 */
export function ChapterOpening({ chapter, titleId }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useDeferredGsap(
    ref,
    ({ gsap }, el) => {
      const q = gsap.utils.selector(el)
      gsap
        .timeline({
          defaults: { ease: 'expo.out' },
          scrollTrigger: { trigger: el, start: 'top 78%', once: true },
        })
        .from(q('[data-opening-line]'), { scaleX: 0, duration: 1.4 }, 0)
        .fromTo(
          q('[data-opening-light]'),
          { xPercent: -100, opacity: 1 },
          { xPercent: 900, opacity: 0, duration: 1.6, ease: 'power2.inOut' },
          0,
        )
        .from(q('[data-opening-number]'), { opacity: 0, duration: 0.8 }, 0.25)
        .from(
          q('[data-opening-title]'),
          { clipPath: 'inset(-20% 100% -20% 0%)', '--wdth': 62, duration: 1.2 },
          0.3,
        )
    },
    { lazy: true },
  )

  return (
    <div ref={ref}>
      <div className="relative mx-margin h-px overflow-hidden">
        <div data-opening-line className="absolute inset-0 origin-left bg-line" />
        <div
          data-opening-light
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[12%] bg-tungsten opacity-0"
        />
      </div>

      <div className="mt-8 grid-page items-baseline md:mt-12">
        <p
          data-opening-number
          className="col-span-4 mb-3 text-caption text-silver md:col-span-2 md:mb-0"
        >
          {chapter.number}
        </p>
        <div className="@container col-span-4 md:col-span-6 lg:col-span-10">
          <h2
            id={titleId}
            data-opening-title
            className="chapter-title font-extrabold"
            style={{ '--chars': chapter.title.length } as CSSProperties}
          >
            {chapter.title}
          </h2>
        </div>
      </div>
    </div>
  )
}
