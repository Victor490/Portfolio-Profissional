import type { CSSProperties } from 'react'

/**
 * Progresso de leitura com CSS scroll-driven animations (sem JS).
 * Mobile: linha de 2 px no topo. Desktop: linha vertical na borda esquerda.
 * Em navegadores sem suporte, a barra simplesmente não aparece.
 */
export function ScrollProgress() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed z-50">
      <div className="fixed inset-x-0 top-0 h-0.5 bg-line/60 md:hidden">
        <div
          className="scroll-progress hidden h-full origin-left bg-tungsten supports-[animation-timeline:scroll()]:block"
          style={{ '--progress-from-x': 0, '--progress-from-y': 1 } as CSSProperties}
        />
      </div>
      <div className="fixed inset-y-0 left-0 hidden w-0.5 bg-line/60 md:block">
        <div
          className="scroll-progress hidden h-full w-full origin-top bg-tungsten supports-[animation-timeline:scroll()]:block"
          style={{ '--progress-from-x': 1, '--progress-from-y': 0 } as CSSProperties}
        />
      </div>
    </div>
  )
}
