import type { Project } from '@/types/content'
import { ProjectImpact, ProjectLinks, ProjectMedia } from './ProjectExtras'
import { TechnicalDetails } from './TechnicalDetails'
import { projectAnchor } from './projectDetails'
import { StackTags } from './StackTags'
import { StatusBadge } from './StatusBadge'

type Props = {
  title: string
  projects: Project[]
}

/**
 * Projetos fora do destaque, numa lista compacta: nome, uma frase, tecnologias e status.
 * Detalhes técnicos só quando houver o suficiente para contar.
 */
export function OtherProjects({ title, projects }: Props) {
  if (projects.length === 0) return null
  return (
    <div data-other-projects className="mt-chapter grid-page gap-y-6">
      <h3 className="col-span-4 text-caption text-silver md:col-span-8 lg:col-span-2">{title}</h3>
      <ul className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-3">
        {projects.map((project) => (
          <li
            key={project.slug}
            id={projectAnchor(project.slug)}
            className="grid gap-x-8 gap-y-3 border-t border-line py-6 last:border-b md:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] md:items-baseline"
          >
            <div>
              <h4 className="text-title font-bold text-paper">{project.title}</h4>
              <p className="mt-2 max-w-[52ch] text-body text-silver">{project.summary}</p>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 md:flex-col md:gap-2">
              <p className="text-caption text-silver">{project.kind}</p>
              <StatusBadge status={project.status} />
            </div>
            <ProjectMedia project={project} className="md:col-span-2" />
            <ProjectImpact project={project} className="md:col-span-2" />
            <StackTags items={project.stack} className="md:col-span-2" />
            <ProjectLinks project={project} className="md:col-span-2" />
            <TechnicalDetails project={project} className="md:col-span-2" />
          </li>
        ))}
      </ul>
    </div>
  )
}
