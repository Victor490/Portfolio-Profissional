import type { Experience } from '@/types/content'
import { shown } from '@/lib/todo'
import { CommitGraph } from './CommitGraph'

type Props = {
  experiences: Experience[]
  active: number
  className?: string
}

/**
 * Coluna fixa do desktop (o único "pin" do site, em `position: sticky`):
 * o período ativo em tipografia oversized e o índice das etapas como grafo de commits.
 *
 * A troca de período é CSS puro (máscara + eixo de largura, 62 → 125), dirigida
 * pelo estado `active`. Rolagem rápida, reversa e âncoras funcionam igual: o estado
 * sempre reflete a cena no centro da tela.
 */
export function PeriodProjector({ experiences, active, className }: Props) {
  const current = experiences[active]

  return (
    <div className={className}>
      <div className="projector sticky top-[var(--spacing-header)] flex h-[calc(100svh-var(--spacing-header))] flex-col justify-between pt-8 pb-12">
        {/* Período: decorativo (o mesmo texto existe em cada cena) */}
        <div aria-hidden="true" className="@container">
          <div className="period-stage relative">
            {experiences.map((exp, i) => (
              <span
                key={exp.id}
                className="period-big"
                data-state={i < active ? 'past' : i === active ? 'active' : 'next'}
                translate="no"
              >
                {exp.period.display}
              </span>
            ))}
          </div>
          {current && shown(current.period.detail) && (
            <p
              key={current.id}
              aria-hidden="true"
              className="projector-detail mt-6 text-lead text-silver"
            >
              {shown(current.period.detail)}
            </p>
          )}
        </div>

        <CommitGraph
          label="Etapas da trajetória"
          active={active}
          commits={experiences.map((exp) => ({
            targetId: `exp-${exp.id}`,
            label: exp.company,
            period: exp.period.display,
            slug: exp.id,
          }))}
        />
      </div>
    </div>
  )
}
