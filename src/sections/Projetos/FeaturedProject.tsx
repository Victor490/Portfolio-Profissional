import type { Project } from '@/types/content'
import { Odometer } from '@/components/motion/Odometer'
import { hasDetails, projectAnchor, technicalSections } from './projectDetails'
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
 * Leitura em 10 segundos: o que é, objetivo empresarial, tecnologias e status.
 * Os detalhes técnicos ficam num <details> nativo (teclado, leitor de tela e busca
 * da página funcionam sem JS), fechado por padrão. Link direto: /#projeto-<slug>.
 */
export function FeaturedProject({ project, index, total }: Props) {
  const number = String(index + 1).padStart(2, '0')
  const anchor = projectAnchor(project.slug)
  const titleId = `${anchor}-titulo`
  const sections = technicalSections(project)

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

      <p className="col-span-4 max-w-[46ch] text-lead text-paper md:col-span-5 lg:col-span-5 lg:col-start-3">
        {project.summary}
      </p>

      {project.objective && (
        <div className="col-span-4 md:col-span-3 lg:col-span-4 lg:col-start-9">
          <p className="text-caption text-silver">Objetivo</p>
          <p className="mt-2 text-body text-paper">{project.objective}</p>
        </div>
      )}

      <StackTags
        items={project.stack}
        className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-3"
      />

      {hasDetails(project) && (
        <details
          id={`${anchor}-detalhes`}
          className="project-details col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-3"
        >
          <summary className="project-details-toggle">
            Detalhes técnicos<span className="sr-only"> de {project.title}</span>
          </summary>
          <dl className="grid gap-x-8 gap-y-6 pt-6 pb-2 md:grid-cols-2">
            {sections.map((s) => (
              <div key={s.term} className="border-t border-line pt-4">
                <dt className="text-caption text-silver">{s.term}</dt>
                <dd className="mt-2 max-w-[52ch] text-body text-paper">
                  {s.text}
                  {s.list && (
                    <ul className="flex flex-col gap-1">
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
      )}
    </article>
  )
}
