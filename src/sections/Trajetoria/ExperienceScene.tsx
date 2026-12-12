import { TechShift } from '@/components/motion/TechShift'
import { shown } from '@/lib/todo'
import { cn } from '@/lib/cn'
import type { Experience } from '@/types/content'

type Props = {
  experience: Experience
  index: number
  active: boolean
}

/**
 * Uma experiência. No desktop é a coluna que rola ao lado do período fixo; no celular
 * é uma composição completa, com o próprio período em destaque.
 */
export function ExperienceScene({ experience: exp, index, active }: Props) {
  const titleId = `exp-${exp.id}-titulo`
  const details = [
    { term: 'Atuação', items: exp.responsibilities, inline: false },
    { term: 'Competências', items: exp.skills, inline: false },
    // Nomes curtos: em linha, para não virar uma coluna estreita e longa
    { term: 'Tecnologias', items: exp.technologies, inline: true },
  ].filter((d) => d.items.length > 0)

  return (
    <article
      id={`exp-${exp.id}`}
      data-scene
      data-index={index}
      data-active={active || undefined}
      aria-labelledby={titleId}
      className="scene flex flex-col justify-center py-16 outline-none md:py-24 lg:min-h-[100svh] lg:py-[14svh]"
    >
      {/* Celular e tablet: o período é o elemento gráfico da própria cena */}
      <div aria-hidden="true" className="@container mb-6 lg:hidden">
        <span data-scene-period className="scene-period block" translate="no">
          {exp.period.display}
        </span>
      </div>

      {/* No desktop o projetor mostra o detalhe ao lado do período; aqui fica para leitores de tela */}
      {shown(exp.period.detail) && (
        <p className="text-caption text-silver lg:sr-only">{shown(exp.period.detail)}</p>
      )}
      <h3
        id={titleId}
        data-scene-company
        className="scene-company mt-2 text-statement font-extrabold text-paper"
      >
        {exp.company}
      </h3>
      <p className="mt-3 text-lead text-silver">{exp.area}</p>

      {exp.roles.length > 0 && (
        <ol className="mt-8 max-w-[36rem]">
          {exp.roles.map((role) => (
            <li
              key={role.title}
              className="flex flex-col gap-1 border-t border-line py-4 md:flex-row md:items-baseline md:justify-between md:gap-6"
            >
              <span className="text-body text-paper">{role.title}</span>
              {shown(role.period) && (
                <span className="text-caption text-silver tabular-nums">{shown(role.period)}</span>
              )}
            </li>
          ))}
        </ol>
      )}

      <p className="mt-8 max-w-[36ch] text-lead text-paper">{exp.summary}</p>

      {exp.challenge && (
        <div className="mt-10 max-w-[30ch]">
          <p className="text-caption text-silver">Desafio</p>
          <p data-scene-challenge className="scene-challenge mt-2 text-title text-paper">
            {exp.challenge}
          </p>
        </div>
      )}

      {exp.shift && <TechShift from={exp.shift.from} to={exp.shift.to} className="mt-12" />}

      {exp.clients && exp.clients.length > 0 && (
        <div className="mt-12">
          <h4 className="text-caption text-silver">Clientes</h4>
          <ul className="mt-3">
            {exp.clients.map((client) => (
              <li
                key={client.name}
                className="grid gap-1 border-t border-line py-5 md:grid-cols-2 md:items-baseline md:gap-8"
              >
                <span className="text-title font-bold text-paper" translate="no">
                  {client.name}
                </span>
                <span className="max-w-[32ch] text-body text-silver">{client.work}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {details.length > 0 && (
        <dl className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {details.map((d) => (
            <div
              key={d.term}
              className={cn('border-t border-line pt-4', d.inline && 'sm:col-span-2 xl:col-span-1')}
            >
              <dt className="text-caption text-silver">{d.term}</dt>
              <dd className="mt-3">
                <ul
                  className={cn(
                    'flex gap-1.5 text-body text-paper',
                    d.inline ? 'flex-row flex-wrap gap-x-5' : 'flex-col',
                  )}
                >
                  {d.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  )
}
