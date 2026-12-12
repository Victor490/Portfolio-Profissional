import type { Project } from '@/types/content'
import { cn } from '@/lib/cn'
import { hasDetails, projectAnchor, technicalSections } from './projectDetails'

type Props = { project: Project; className?: string }

/**
 * Detalhes técnicos sob demanda: <details> nativo (teclado, leitor de tela e busca da
 * página funcionam sem JS), fechado por padrão. Link direto: /#projeto-<slug>.
 * Sem conteúdo, nada aparece.
 */
export function TechnicalDetails({ project, className }: Props) {
  if (!hasDetails(project)) return null
  return (
    <details
      id={`${projectAnchor(project.slug)}-detalhes`}
      className={cn('project-details', className)}
    >
      <summary className="project-details-toggle">
        Detalhes técnicos<span className="sr-only"> de {project.title}</span>
      </summary>
      <dl className="grid gap-x-8 gap-y-6 pt-6 pb-2 md:grid-cols-2">
        {technicalSections(project).map((s) => (
          <div key={s.term} className="border-t border-line pt-4">
            <dt className="text-caption text-silver">{s.term}</dt>
            <dd className="mt-2 max-w-[52ch] text-body text-paper">
              {s.text && <p>{s.text}</p>}
              {s.list && (
                <ul className={cn('project-details-list flex flex-col gap-1.5', s.text && 'mt-3')}>
                  {s.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </details>
  )
}
