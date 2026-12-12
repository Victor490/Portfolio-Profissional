import type { Project } from '@/types/content'
import { cn } from '@/lib/cn'
import { hasProjectImage } from './projectImage'

type Props = { project: Project; className?: string }

/**
 * Imagem ou GIF (WebP animado) do projeto: public/projects/<slug>.webp, 16:10.
 * Só aparece quando o arquivo existe no build. Em desenvolvimento, o espaço vazio
 * mostra onde colocar o arquivo; o visitante nunca vê esse placeholder.
 */
export function ProjectMedia({ project, className }: Props) {
  if (hasProjectImage(project)) {
    return (
      <figure className={cn('project-media', className)}>
        <img
          src={`/projects/${project.slug}.webp`}
          width={1600}
          height={1000}
          alt={project.imageAlt ?? `Captura do projeto ${project.title}`}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      </figure>
    )
  }
  if (import.meta.env.DEV && !project.confidential) {
    return (
      <div className={cn('project-media project-media-todo', className)}>
        TODO: preencher public/projects/{project.slug}.webp
      </div>
    )
  }
  return null
}

/** Números em destaque: o valor em tipo grande, a legenda embaixo */
export function ProjectMetrics({ project, className }: Props) {
  if (!project.metrics?.length) return null
  return (
    <div className={className}>
      <dl className="flex flex-wrap gap-x-12 gap-y-6">
        {project.metrics.map((m) => (
          <div key={m.label} className="flex flex-col gap-2">
            <dt className="order-last max-w-[24ch] text-caption text-silver">{m.label}</dt>
            <dd className="project-metric-value">{m.value}</dd>
          </div>
        ))}
      </dl>
      {project.metricsNote && (
        <p className="mt-4 text-caption text-silver">{project.metricsNote}</p>
      )}
    </div>
  )
}

/** Uma linha de resultado ou impacto, só com números comprovados */
export function ProjectImpact({ project, className }: Props) {
  if (!project.impact) return null
  return (
    <p className={cn('project-impact text-body text-paper', className)}>
      <span className="text-caption text-silver">Impacto</span>
      <span>{project.impact}</span>
    </p>
  )
}

/** "Ver ao vivo" e "Código", em nova aba. Confidencial: nunca. */
export function ProjectLinks({ project, className }: Props) {
  const links = project.confidential ? undefined : project.links
  const items = [
    links?.live && { label: 'Ver ao vivo', href: links.live },
    links?.repo && { label: 'Código', href: links.repo },
  ].filter((l): l is { label: string; href: string } => Boolean(l))
  if (items.length === 0) return null
  return (
    <ul className={cn('flex flex-wrap gap-x-8', className)}>
      {items.map((l) => (
        <li key={l.label}>
          <a href={l.href} target="_blank" rel="noreferrer" className="text-link">
            {l.label}
            <span className="sr-only"> de {project.title} (abre em nova aba)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
