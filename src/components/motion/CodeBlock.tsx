import type { CodeSample } from '@/types/content'
import { cn } from '@/lib/cn'
import { tokenize } from '@/lib/highlight'

type Props = {
  sample: CodeSample
  /** Texto lido por leitores de tela antes do código (ex.: 'Antes, em COBOL') */
  label: string
  className?: string
  /** Atributos de dados extras (ex.: para o GSAP localizar o painel) */
  pane?: 'from' | 'to'
}

/** Um trecho de código com realce simples. Cada linha é um elemento (animável). */
export function CodeBlock({ sample, label, className, pane }: Props) {
  return (
    <pre data-pane={pane} className={cn('code-pre', className)}>
      <span className="sr-only">{label}: </span>
      <code>
        {sample.lines.map((line, i) => (
          <span key={i} className="code-line">
            {line.length === 0
              ? ' '
              : tokenize(line, sample.syntax).map((t, j) => (
                  <span key={j} className={`tok-${t.kind}`}>
                    {t.text}
                  </span>
                ))}
            {'\n'}
          </span>
        ))}
      </code>
    </pre>
  )
}
