import type { Project } from '@/types/content'
import { Odometer } from '@/components/motion/Odometer'
import { ProjectImpact, ProjectLinks, ProjectMedia } from './ProjectExtras'
import { TechnicalDetails } from './TechnicalDetails'
import { projectAnchor } from './projectDetails'
import { StackTags } from './StackTags'
import { StatusBadge } from './StatusBadge'

type Props = {
  project: Project
  index: number
  total: number
}

/**
 * Projeto prioritário: uma linha do índice editorial, com o título como imagem.
 *
 * Leitura em 10 segundos: nome, o que é, tecnologias e status. Imagem, impacto e
 * links aparecem só quando preenchidos. Objetivo, arquitetura e o restante ficam nos
 * detalhes técnicos, que só abrem a pedido.
 */
export function FeaturedProject({ project, index, total }: Props) {
  const number = String(index + 1).padStart(2, '0')
  const anchor = projectAnchor(project.slug)
  const titleId = `${anchor}-titulo`

  return (
    <article
      id={anchor}
      data-project
      data-slug={project.slug}
      aria-labelledby={titleId}
      className="project-row group relative grid-page gap-y-6 py-12 outline-none md:py-16"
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
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <p className="hidden text-caption text-silver lg:block">{project.kind}</p>
          <StatusBadge status={project.status} />
        </div>
        <h3
          id={titleId}
          data-project-title
          className="project-row-title mt-3 text-display font-extrabold text-paper"
        >
          {project.title}
        </h3>
      </div>

      <p className="col-span-4 max-w-[52ch] text-lead text-paper md:col-span-7 lg:col-span-7 lg:col-start-3">
        {project.summary}
      </p>

      <ProjectMedia
        project={project}
        className="col-span-4 md:col-span-8 lg:col-span-8 lg:col-start-3"
      />

      <ProjectImpact
        project={project}
        className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-3"
      />

      <StackTags
        items={project.stack}
        className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-3"
      />

      <ProjectLinks
        project={project}
        className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-3"
      />

      <TechnicalDetails
        project={project}
        className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-3"
      />
    </article>
  )
}
