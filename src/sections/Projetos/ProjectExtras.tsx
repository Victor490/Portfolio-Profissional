import type { Project } from '@/types/content'
import { cn } from '@/lib/cn'

type Props = { project: Project; className?: string }

/**
 * Espaços opcionais de um projeto: imagem real, impacto comprovado e links.
 * Cada parte só aparece quando o campo existe; em projeto confidencial, imagem e
 * links nunca aparecem. Sem nenhum deles, nada é renderizado.
 */
export function ProjectMedia({ project, className }: Props) {
  const image = project.confidential ? undefined : project.image
  if (!image) return null
  return (
    <figure className={cn('project-media', className)}>
      <picture>
        {image.src.avif && <source type="image/avif" srcSet={image.src.avif} />}
        {image.src.webp && <source type="image/webp" srcSet={image.src.webp} />}
        <img
          src={image.src.fallback}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      </picture>
    </figure>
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

/** "Ver projeto" e "Ver código", em nova aba */
export function ProjectLinks({ project, className }: Props) {
  const links = project.confidential ? undefined : project.links
  const items = [
    links?.live && { label: 'Ver projeto', href: links.live },
    links?.repo && { label: 'Ver código', href: links.repo },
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
