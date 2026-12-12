import type { Project } from '@/types/content'
import { cn } from '@/lib/cn'

type Props = {
  project: Project
  className?: string
  /** Prioridade de carregamento (nenhuma capa está acima da dobra) */
  eager?: boolean
}

/**
 * Capa 16:10. Com captura real, mostra a imagem; sem ela, um placeholder tipográfico
 * neutro (o título em grande, cortado, em cinza de linha). Nunca um mockup fictício.
 * Projeto confidencial nunca tem imagem.
 */
export function ProjectCover({ project, className, eager = false }: Props) {
  const cover = project.confidential ? undefined : project.cover
  return (
    <div
      data-cover
      className={cn('project-cover relative aspect-[16/10] overflow-hidden bg-graphite', className)}
    >
      <div data-cover-media className="absolute inset-x-0 -inset-y-[6%]">
        {cover ? (
          <picture>
            {cover.src.avif && <source srcSet={cover.src.avif} type="image/avif" />}
            {cover.src.webp && <source srcSet={cover.src.webp} type="image/webp" />}
            <img
              src={cover.src.fallback}
              width={cover.width}
              height={cover.height}
              alt={cover.alt}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              className="project-cover-img size-full object-cover"
            />
          </picture>
        ) : (
          <div aria-hidden="true" className="project-placeholder absolute inset-0">
            <span className="project-placeholder-word" translate="no">
              {project.title}
            </span>
          </div>
        )}
      </div>
      {project.confidential && (
        <span className="absolute bottom-4 left-4 text-caption text-silver md:bottom-6 md:left-6">
          Projeto sob confidencialidade
        </span>
      )}
      <span
        aria-hidden="true"
        className="project-cover-light pointer-events-none absolute inset-0"
      />
    </div>
  )
}
