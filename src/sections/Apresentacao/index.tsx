import { useRef } from 'react'
import { site } from '@/content/site'
import { ChapterOpening } from '@/components/layout/ChapterOpening'
import { FactList } from './FactList'
import { Fronts } from './Fronts'
import { Manifesto } from './Manifesto'
import { PresentationPhoto } from './PresentationPhoto'
import { useApresentacaoMotion } from './useApresentacaoMotion'
import './apresentacao.css'

/**
 * Capítulo 02 — Apresentação.
 *
 * Três camadas, nesta ordem de leitura:
 *   1. Manifesto: o contraste do nome (leve/estreito × pesado/largo) aplicado a uma ideia.
 *   2. Ficha: segunda foto + texto curto + fatos (lista de definição, sem cards).
 *   3. Frentes: Engenharia, Automação e Negócio descendo em escada pelo grid.
 */
export function Apresentacao() {
  const ref = useRef<HTMLElement>(null)
  const chapter = site.chapters.find((c) => c.id === 'sobre')
  const { presentation } = site
  useApresentacaoMotion(ref)

  if (!chapter) return null
  const titleId = `${chapter.id}-titulo`

  return (
    <section
      ref={ref}
      id={chapter.id}
      data-chapter
      aria-labelledby={titleId}
      className="relative pt-chapter pb-chapter outline-none"
    >
      <ChapterOpening chapter={chapter} titleId={titleId} />

      <Manifesto
        quiet={presentation.manifesto.quiet}
        loud={presentation.manifesto.loud}
        className="mt-[clamp(2.5rem,7svh,5rem)]"
      />

      <div className="mt-chapter grid-page gap-y-12">
        <PresentationPhoto
          portrait={presentation.portrait}
          className="col-span-3 col-start-2 md:col-span-4 md:col-start-1 lg:col-span-5"
        />
        <div className="col-span-4 flex flex-col gap-10 self-end md:col-start-5 md:col-end-[-1] md:pl-[8%] lg:col-start-7 lg:pl-0">
          <p data-presentation-intro className="max-w-[30ch] text-lead text-paper">
            {presentation.intro}
          </p>
          <FactList facts={presentation.facts} />
        </div>
      </div>

      <Fronts fronts={presentation.fronts} className="mt-chapter" />
    </section>
  )
}
