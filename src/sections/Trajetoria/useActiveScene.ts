import { useEffect, useState, type RefObject } from 'react'

/**
 * Índice da cena (`[data-scene]`, com `data-index`) que cruza o centro da tela.
 * Funciona sem GSAP e com movimento reduzido: só troca estado, não anima nada.
 */
export function useActiveScene(container: RefObject<HTMLElement | null>): number {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const root = container.current
    if (!root) return
    const scenes = Array.from(root.querySelectorAll<HTMLElement>('[data-scene]'))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const index = Number((entry.target as HTMLElement).dataset.index)
          if (Number.isFinite(index)) setActive(index)
        }
      },
      // Faixa estreita no meio da tela: uma cena por vez
      { rootMargin: '-48% 0px -48% 0px' },
    )
    scenes.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [container])

  return active
}
