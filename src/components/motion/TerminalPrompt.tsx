import { useRef } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'
import { cn } from '@/lib/cn'
import './terminal.css'

type Props = {
  prompt: string
  command: string
  className?: string
}

/**
 * Uma linha de terminal: o prompt aparece e o comando é digitado quando a linha
 * entra na tela, com o cursor piscando no fim.
 *
 * Decorativa (`aria-hidden`): não é um campo, não recebe foco. O comando completo
 * está no HTML desde o início; sem JS ou com movimento reduzido, nada é digitado e
 * o cursor fica parado.
 */
export function TerminalPrompt({ prompt, command, className }: Props) {
  const ref = useRef<HTMLParagraphElement>(null)

  useDeferredGsap(
    ref,
    ({ gsap }, el) => {
      const typed = el.querySelector<HTMLElement>('[data-typed]')
      if (!typed) return
      const state = { n: 0 }
      gsap.fromTo(
        state,
        { n: 0 },
        {
          n: command.length,
          duration: command.length * 0.06,
          ease: 'none',
          delay: 0.35,
          // Escreve fora do React: o texto final já foi renderizado
          onUpdate: () => {
            typed.textContent = command.slice(0, Math.round(state.n))
          },
          onComplete: () => {
            typed.textContent = command
          },
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        },
      )
      return () => {
        typed.textContent = command
      }
    },
    { lazy: true, deps: [command] },
  )

  return (
    <p ref={ref} aria-hidden="true" className={cn('terminal', className)}>
      <span className="terminal-prompt">{prompt}</span> <span data-typed>{command}</span>
      <span className="terminal-caret" />
    </p>
  )
}
