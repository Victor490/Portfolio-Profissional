import type { CSSProperties } from 'react'
import type { Experience } from '@/types/content'
import { scrollToId } from '@/lib/scroll'
import { cn } from '@/lib/cn'

type Props = {
  experiences: Experience[]
  active: number
  className?: string
}

/**
 * Coluna fixa do desktop (o único "pin" do site, em `position: sticky`):
 * o período ativo em tipografia oversized e o índice das etapas.
 *
 * A troca de período é CSS puro (máscara + eixo de largura, 62 → 125), dirigida
 * pelo estado `active`. Rolagem rápida, reversa e âncoras funcionam igual: o estado
 * sempre reflete a cena no centro da tela.
 */
export function PeriodProjector({ experiences, active, className }: Props) {
  const current = experiences[active]
  const progress = experiences.length > 1 ? active / (experiences.length - 1) : 1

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
          {current?.period.detail && (
            <p
              key={current.id}
              aria-hidden="true"
              className="projector-detail mt-6 text-lead text-silver"
            >
              {current.period.detail}
            </p>
          )}
        </div>

        <nav aria-label="Etapas da trajetória" className="relative pl-6">
          {/* Linha de progresso: preenche por etapa (sem depender de animação) */}
          <span aria-hidden="true" className="absolute inset-y-1 left-0 w-px bg-line" />
          <span
            aria-hidden="true"
            className="projector-progress absolute top-1 left-0 w-px origin-top bg-paper"
            style={{ '--progress': progress } as CSSProperties}
          />
          <ol className="flex flex-col gap-1">
            {experiences.map((exp, i) => (
              <li key={exp.id}>
                <a
                  href={`#exp-${exp.id}`}
                  aria-current={i === active ? 'step' : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToId(`exp-${exp.id}`)
                  }}
                  className={cn(
                    'rail-link group flex min-h-11 items-baseline gap-4 text-body transition-colors duration-[var(--dur-ui)]',
                    i === active ? 'text-paper' : 'text-silver hover:text-paper',
                  )}
                >
                  <span className="w-14 shrink-0 tabular-nums">{exp.period.display}</span>
                  <span className="rail-company">{exp.company}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  )
}
