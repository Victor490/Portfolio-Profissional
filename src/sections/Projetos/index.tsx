import { useEffect, useRef } from 'react'
import { site } from '@/content/site'
import { ChapterOpening } from '@/components/layout/ChapterOpening'
import { FeaturedProject } from './FeaturedProject'
import { OtherProjects } from './OtherProjects'
import { ProjectPreview } from './ProjectPreview'
import { useProjetosMotion } from './useProjetosMotion'
import './projetos.css'

/**
 * Capítulo 04 — Projetos selecionados.
 *
 * Os projetos prioritários (`featured`) em destaque, cada um com objetivo, tecnologias,
 * status e detalhes técnicos expansíveis; os demais numa lista compacta.
 * Link direto para um projeto (/#projeto-<slug>) abre os detalhes dele.
 */
export function Projetos() {
  const ref = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const chapter = site.chapters[3]
  const featured = site.projects.filter((p) => p.featured)
  const others = site.projects.filter((p) => !p.featured)
  useProjetosMotion(ref)

  // Link direto: abre os detalhes do projeto (a rolagem é feita por useInitialHash)
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(location.hash.slice(1))
      if (!id.startsWith('projeto-')) return
      const details = document.getElementById(`${id}-detalhes`)
      if (details instanceof HTMLDetailsElement) details.open = true
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [])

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
          {site.projectsCopy.lead}
        </p>
      </div>

      <ol ref={listRef} className="project-list mt-16 flex flex-col md:mt-24">
        {featured.map((project, i) => (
          <li key={project.slug}>
            <FeaturedProject project={project} index={i} total={featured.length} />
          </li>
        ))}
      </ol>

      <OtherProjects title={site.projectsCopy.others} projects={others} />

      <ProjectPreview projects={site.projects} listRef={listRef} />
    </section>
  )
}
