import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'
import { shortHash } from '@/lib/shortHash'
import { scrollToId } from '@/lib/scroll'

export type Commit = {
  /** id do alvo da âncora (sem #) */
  targetId: string
  /** Rótulo principal (ex.: a empresa) */
  label: string
  /** Período curto (ex.: '2022') */
  period: string
  /** Usado para derivar o hash e a mensagem */
  slug: string
}

type Props = {
  commits: Commit[]
  active: number
  label: string
  className?: string
}

/**
 * Índice da trajetória como um grafo de commits.
 *
 * A linha vertical é desenhada pelo scroll (GSAP, scrub em `[data-commit-line]`,
 * ver useTrajetoriaMotion). Sem JS ou com movimento reduzido, ela preenche por etapa
 * (CSS, `--progress`). Cada nó acende quando a cena dele chega ao centro da tela.
 */
export function CommitGraph({ commits, active, label, className }: Props) {
  const progress = commits.length > 1 ? active / (commits.length - 1) : 1
  const last = commits.length - 1

  return (
    <nav aria-label={label} className={cn('commit-graph relative', className)}>
      <span aria-hidden="true" className="commit-track" />
      <span
        aria-hidden="true"
        data-commit-line
        className="commit-line"
        style={{ '--progress': progress } as CSSProperties}
      />
      <ol className="flex flex-col gap-2">
        {commits.map((c, i) => {
          const state = i < active ? 'past' : i === active ? 'active' : 'next'
          const message = `${i === 0 ? 'init' : 'feat'}: ${c.slug}`
          return (
            <li key={c.targetId}>
              <a
                href={`#${c.targetId}`}
                data-state={state}
                aria-current={i === active ? 'step' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  scrollToId(c.targetId)
                }}
                className="commit group relative flex min-h-11 flex-col justify-center py-1.5 pl-8"
              >
                <span aria-hidden="true" className="commit-node" />
                <span className="flex items-baseline gap-4 text-body">
                  <span className="w-14 shrink-0 tabular-nums">{c.period}</span>
                  <span className="commit-label">{c.label}</span>
                </span>
                <span aria-hidden="true" className="commit-meta">
                  <span className="commit-hash">{shortHash(c.slug)}</span> {message}
                  {i === last && <span className="commit-head"> (HEAD → main)</span>}
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
