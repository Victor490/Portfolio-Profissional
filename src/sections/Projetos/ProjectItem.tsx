import type { Project } from '@/types/content'
import { Odometer } from '@/components/motion/Odometer'
import { cn } from '@/lib/cn'
import { ProjectCover } from './ProjectCover'
import { ProjectRow } from './ProjectRow'
import { hasCaseStudy, STATUS_LABEL } from './projectDetails'
import { StackTags } from './StackTags'

type Props = {
  project: Project
  index: number
  total: number
  onOpen: (slug: string, opener?: HTMLElement) => void
}

/**
 * Um projeto da galeria. Composição alternada no desktop (capa à esquerda, depois à
 * direita); no celular, capa em largura total e texto abaixo.
 */
export function ProjectItem({ project, index, total, onOpen }: Props) {
  // Sem captura real (ou confidencial), o projeto é uma linha do índice, não uma capa vazia
  if (!project.cover || project.confidential) {
    return <ProjectRow project={project} index={index} total={total} onOpen={onOpen} />
  }
  const flipped = index % 2 === 1
  const caseStudy = hasCaseStudy(project)
  const number = String(index + 1).padStart(2, '0')
  const titleId = `projeto-${project.slug}-titulo`

  return (
    <article
      data-project
      data-slug={project.slug}
      aria-labelledby={titleId}
      className="grid-page items-end gap-y-8 py-[clamp(2.5rem,7vh,5rem)]"
    >
      <div
        className={cn(
          'col-span-4 md:col-span-8 lg:col-span-7',
          flipped && 'lg:col-start-6 lg:row-start-1',
        )}
      >
        {caseStudy ? (
          <button
            type="button"
            onClick={(event) => onOpen(project.slug, event.currentTarget)}
            aria-label={`Abrir o estudo de caso de ${project.title}`}
            className="group block w-full cursor-pointer text-left"
          >
            <ProjectCover project={project} className="project-cover-interactive" />
          </button>
        ) : (
          <ProjectCover project={project} />
        )}
      </div>

      <div
        className={cn(
          'col-span-4 md:col-span-6 lg:col-span-4',
          flipped ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-9',
        )}
      >
        <p className="flex gap-4 text-caption text-silver tabular-nums">
          <span className="inline-flex">
            <Odometer value={number} />
            <span aria-hidden="true" className="text-line">
              /{String(total).padStart(2, '0')}
            </span>
          </span>
          <span>{project.kind}</span>
        </p>
        <h3
          id={titleId}
          data-project-title
          className="project-title mt-4 text-statement font-extrabold text-paper"
        >
          {project.title}
        </h3>
        <p className="mt-5 max-w-[42ch] text-body text-silver">{project.summary}</p>

        {project.status && (
          <p className="mt-5 inline-flex items-center gap-2 text-caption text-paper">
            <span aria-hidden="true" className="size-1.5 bg-silver" />
            {STATUS_LABEL[project.status]}
          </p>
        )}

        <StackTags items={project.stack} className="mt-5" />

        {(caseStudy || project.links?.live) && (
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            {caseStudy && (
              <button
                type="button"
                onClick={(event) => onOpen(project.slug, event.currentTarget)}
                className="text-link"
              >
                Ver estudo de caso
              </button>
            )}
            {project.links?.live && !project.confidential && (
              <a href={project.links.live} target="_blank" rel="noreferrer" className="text-link">
                Visitar site<span className="sr-only"> (abre em nova aba)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
