import { useEffect, useRef } from 'react'
import { site } from '@/content/site'
import { ChapterOpening } from '@/components/layout/ChapterOpening'
import { ProjectRow } from './ProjectRow'
import { ProjectPreview } from './ProjectPreview'
import { useProjetosMotion } from './useProjetosMotion'
import './projetos.css'

/**
 * Capítulo de projetos (Projetos selecionados).
 *
 * Um índice único, na ordem do conteúdo: entregas para clientes primeiro, depois o que
 * está em desenvolvimento ou validação. Cada projeto com status, tecnologias e detalhes
 * técnicos expansíveis.
 * Link direto para um projeto (/#projeto-<slug>) abre os detalhes dele.
 */
export function Projetos() {
  const ref = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const chapter = site.chapters.find((c) => c.id === 'projetos')
  const { projects } = site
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

      <ol ref={listRef} className="project-list mt-10 flex flex-col md:mt-14">
        {projects.map((project, i) => (
          <li key={project.slug}>
            <ProjectRow project={project} index={i} total={projects.length} />
          </li>
        ))}
      </ol>

      <ProjectPreview projects={projects} listRef={listRef} />
    </section>
  )
}
