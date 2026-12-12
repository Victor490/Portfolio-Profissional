import { useRef } from 'react'
import { site } from '@/content/site'
import { ChapterOpening } from '@/components/layout/ChapterOpening'
import { TechMarquee } from '@/components/motion/TechMarquee'
import { cn } from '@/lib/cn'
import { CapabilityTile } from './CapabilityTile'
import { useCompetenciasMotion } from './useCompetenciasMotion'
import './competencias.css'

/* Composição do bento no desktop (12 colunas). A primeira área ocupa duas linhas. */
const LAYOUT = [
  'lg:col-span-7 lg:row-span-2',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
]

/* Toda a stack, sem repetição: primeiro as áreas técnicas, depois o que aparece na
   trajetória e nos projetos. Derivada do conteúdo, nada escrito à mão aqui. */
const TECH_AREAS = new Set(['engenharia', 'dados', 'automacao'])
const STACK = Array.from(
  new Map(
    [
      ...site.capabilities
        .filter((a) => TECH_AREAS.has(a.id))
        .flatMap((a) => a.items.map((i) => i.name)),
      ...site.trajectory.experiences.flatMap((e) => e.technologies),
      ...site.projects.flatMap((p) => p.stack),
    ].map((name) => [name.toLowerCase(), name] as const),
  ).values(),
)

/**
 * Capítulo 06 — Competências. Bento por área (não por linguagem), sem níveis nem
 * porcentagens. Tocar numa competência mostra onde ela aparece de fato.
 */
export function Competencias() {
  const ref = useRef<HTMLElement>(null)
  const chapter = site.chapters[5]
  useCompetenciasMotion(ref)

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

      <div className="mt-10 grid-page md:mt-14">
        <p className="col-span-4 text-lead text-silver md:col-span-6 md:col-start-3 lg:col-span-5 lg:col-start-3">
          Organizadas por área, como aparecem no trabalho. Toque numa competência para ver onde ela
          foi usada.
        </p>
      </div>

      <TechMarquee items={STACK} className="mt-16 md:mt-24" />

      <div className="mt-16 grid grid-cols-1 gap-3 px-margin md:mt-24 md:grid-cols-2 lg:grid-cols-12 lg:gap-4">
        {site.capabilities.map((area, i) => (
          <CapabilityTile
            key={area.id}
            area={area}
            featured={i === 0}
            className={cn(LAYOUT[i % LAYOUT.length], i === 0 && 'md:col-span-2 lg:col-span-7')}
          />
        ))}
      </div>
    </section>
  )
}
