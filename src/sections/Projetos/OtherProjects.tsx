import type { Project } from '@/types/content'
import { StatusBadge } from './StatusBadge'

type Props = {
  title: string
  projects: Project[]
}

/**
 * Projetos fora do destaque, numa lista compacta: nome, natureza, status e uma frase.
 * Sem detalhes expansíveis: quem quer profundidade tem os quatro projetos acima.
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
            className="grid gap-x-8 gap-y-2 border-t border-line py-6 last:border-b md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,2fr)] md:items-baseline"
          >
            <div>
              <p className="text-title font-bold text-paper">{project.title}</p>
              <p className="mt-2 max-w-[48ch] text-body text-silver">{project.summary}</p>
            </div>
            <p className="text-body text-silver">{project.kind}</p>
            <StatusBadge status={project.status} />
          </li>
        ))}
      </ul>
    </div>
  )
}
