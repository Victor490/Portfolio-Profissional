import type { Project } from '@/types/content'
import { Odometer } from '@/components/motion/Odometer'
import { hasCaseStudy, STATUS_LABEL } from './projectDetails'
import { StackTags } from './StackTags'

type Props = {
  project: Project
  index: number
  total: number
  onOpen: (slug: string, opener?: HTMLElement) => void
}

/**
 * Projeto sem captura real: uma linha do índice editorial, com o título como imagem.
 * Não finge uma capa. Quando o projeto ganhar `cover`, ele passa para a galeria.
 * A linha inteira abre o estudo de caso (o botão se estende sobre ela).
 */
export function ProjectRow({ project, index, total, onOpen }: Props) {
  const caseStudy = hasCaseStudy(project)
  const number = String(index + 1).padStart(2, '0')
  const titleId = `projeto-${project.slug}-titulo`

  return (
    <article
      data-project
      data-slug={project.slug}
      data-row
      aria-labelledby={titleId}
      className="project-row group relative grid-page gap-y-5 py-10 md:py-14"
    >
      <span aria-hidden="true" data-project-rule className="project-rule" />

      <p className="col-span-4 flex gap-4 text-caption text-silver tabular-nums md:col-span-8 lg:col-span-2">
        <span className="inline-flex">
          <Odometer value={number} />
          <span aria-hidden="true" className="text-line">
            /{String(total).padStart(2, '0')}
          </span>
        </span>
        <span className="lg:hidden">{project.kind}</span>
      </p>

      <div className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-3">
        <p className="hidden text-caption text-silver lg:block">{project.kind}</p>
        <h3
          id={titleId}
          data-project-title
          className="project-row-title text-display font-extrabold text-paper lg:mt-3"
        >
          {project.title}
        </h3>
      </div>

      <p className="col-span-4 max-w-[46ch] text-body text-silver md:col-span-5 lg:col-span-5 lg:col-start-3">
        {project.summary}
      </p>

      <div className="col-span-4 flex flex-col gap-3 md:col-span-3 lg:col-span-3">
        {project.status && (
          <p className="inline-flex items-center gap-2 text-caption text-paper">
            <span aria-hidden="true" className="size-1.5 bg-silver" />
            {STATUS_LABEL[project.status]}
          </p>
        )}
        {project.confidential && (
          <p className="text-caption text-paper">Projeto sob confidencialidade</p>
        )}
        <StackTags items={project.stack} className="mt-1" />
      </div>

      {caseStudy && (
        <div className="col-span-4 md:col-span-8 lg:col-span-2 lg:justify-self-end">
          <button
            type="button"
            onClick={(event) => onOpen(project.slug, event.currentTarget)}
            aria-describedby={titleId}
            className="project-row-open text-link"
          >
            Ver estudo de caso
          </button>
        </div>
      )}
    </article>
  )
}
