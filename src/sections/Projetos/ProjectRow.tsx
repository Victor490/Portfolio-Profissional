import type { Project } from '@/types/content'
import { Odometer } from '@/components/motion/Odometer'
import { cn } from '@/lib/cn'
import { ProjectImpact, ProjectLinks, ProjectMedia, ProjectMetrics } from './ProjectExtras'
import { TechnicalDetails } from './TechnicalDetails'
import { projectAnchor } from './projectDetails'
import { hasProjectImage } from './projectImage'
import { StackTags } from './StackTags'
import { StatusBadge } from './StatusBadge'

type Props = {
  project: Project
  index: number
  total: number
}

/**
 * Um projeto do índice editorial, com o título como imagem.
 *
 * Leitura em 10 segundos: nome, o que é, status e tecnologias. Imagem, números,
 * impacto e links aparecem só quando existem. Objetivo, arquitetura e o restante
 * ficam nos detalhes técnicos, que só abrem a pedido. Link direto: /#projeto-<slug>.
 */
export function ProjectRow({ project, index, total }: Props) {
  const number = String(index + 1).padStart(2, '0')
  const anchor = projectAnchor(project.slug)
  const titleId = `${anchor}-titulo`
  // Em desenvolvimento, o espaço da imagem aparece como placeholder (TODO)
  const withMedia = hasProjectImage(project) || import.meta.env.DEV

  return (
    <article
      id={anchor}
      data-project
      data-slug={project.slug}
      aria-labelledby={titleId}
      className="project-row group relative grid-page gap-y-4 py-8 outline-none md:py-10"
    >
      <span aria-hidden="true" data-project-rule className="project-rule" />

      <p className="col-span-4 flex gap-4 text-caption text-silver tabular-nums md:col-span-8 lg:col-span-2">
        <span className="inline-flex">
          <Odometer value={number} />
          <span aria-hidden="true" className="text-silver/80">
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
          className="project-row-title mt-3 font-extrabold text-paper"
        >
          {project.title}
        </h3>
      </div>

      <div className="col-span-4 grid gap-8 md:col-span-8 lg:col-span-10 lg:col-start-3 lg:grid-cols-10">
        <div className={cn('flex flex-col gap-6', withMedia ? 'lg:col-span-6' : 'lg:col-span-8')}>
          <p className="max-w-[52ch] text-lead text-paper">{project.summary}</p>
          <ProjectMetrics project={project} />
          <ProjectImpact project={project} />
          {/* Tecnologias e links na mesma linha: menos altura por projeto */}
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <StackTags items={project.stack} />
            <ProjectLinks project={project} />
          </div>
        </div>
        <ProjectMedia project={project} className="lg:col-span-4" />
      </div>

      <TechnicalDetails
        project={project}
        className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-3"
      />
    </article>
  )
}
