import { useEffect, useState } from 'react'

/**
 * Retorna o id do capítulo que ocupa o centro da tela.
 * Os capítulos são elementos com o atributo `data-chapter`.
 */
export function useActiveChapter(initial: string): string {
  const [active, setActive] = useState(initial)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'))
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      // Faixa fina no meio da viewport: só um capítulo cruza por vez
      { rootMargin: '-50% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return active
}
