import type { Fact } from '@/types/content'

type Props = {
  facts: Fact[]
}

/** Ficha factual: termo à esquerda, fato à direita, separados por linhas finas. */
export function FactList({ facts }: Props) {
  return (
    <dl className="flex flex-col">
      {facts.map((fact) => (
        <div
          key={fact.term}
          data-fact
          className="relative grid gap-1 py-4 text-body lg:grid-cols-[minmax(6.5rem,32%)_1fr] lg:gap-4"
        >
          <span
            data-fact-line
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px origin-left bg-line"
          />
          <dt className="text-caption text-silver lg:text-body">{fact.term}</dt>
          <dd className="text-paper">{fact.detail}</dd>
        </div>
      ))}
    </dl>
  )
}
