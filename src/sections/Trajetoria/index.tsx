import { useRef } from 'react'
import { site } from '@/content/site'
import { ChapterOpening } from '@/components/layout/ChapterOpening'
import { ExperienceScene } from './ExperienceScene'
import { PeriodProjector } from './PeriodProjector'
import { TrajectoryClosing } from './TrajectoryClosing'
import { useActiveScene } from './useActiveScene'
import { useTrajetoriaMotion } from './useTrajetoriaMotion'
import './trajetoria.css'

/**
 * Capítulo 04 — Trajetória.
 *
 * Desktop (lg): período fixo à esquerda (sticky) + experiências rolando à direita.
 * A rolagem é sempre nativa: nada de scroll-jacking.
 * Celular/tablet: narrativa vertical, uma composição por experiência.
 */
export function Trajetoria() {
  const ref = useRef<HTMLElement>(null)
  const scenesRef = useRef<HTMLDivElement>(null)
  const chapter = site.chapters.find((c) => c.id === 'trajetoria')
  const { trajectory } = site
  const active = useActiveScene(scenesRef)
  useTrajetoriaMotion(ref)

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
          {trajectory.lead}
        </p>
      </div>

      <div ref={scenesRef} className="relative mt-12 grid-page md:mt-16 lg:mt-chapter">
        <PeriodProjector
          experiences={trajectory.experiences}
          active={active}
          className="hidden lg:col-span-5 lg:block"
        />
        <ol className="col-span-4 md:col-span-7 md:col-start-2 lg:col-span-6 lg:col-start-7">
          {trajectory.experiences.map((exp, i) => (
            <li key={exp.id}>
              <ExperienceScene experience={exp} index={i} active={i === active} />
            </li>
          ))}
        </ol>
      </div>

      <TrajectoryClosing lead={trajectory.closing.lead} build={trajectory.closing.build} />
    </section>
  )
}
