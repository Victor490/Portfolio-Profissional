import type Lenis from 'lenis'
import { settleLayoutUntil } from './chapterLayout'

/**
 * Controle global do scroll. O Lenis só existe em desktop (ponteiro preciso);
 * em todos os outros casos as funções caem no scroll nativo.
 */
let lenis: Lenis | null = null

export function registerLenis(instance: Lenis | null): void {
  lenis = instance
}

export function lockScroll(): void {
  lenis?.stop()
  document.documentElement.style.overflow = 'hidden'
}

export function unlockScroll(): void {
  document.documentElement.style.overflow = ''
  lenis?.start()
}

export function scrollToId(id: string): void {
  const target = document.getElementById(id)
  if (!target) return
  settleLayoutUntil(target)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (lenis && !reduced) {
    lenis.scrollTo(target, { duration: 1.4 })
  } else {
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }
  // Leva o foco junto, para leitores de tela e teclado
  target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
}
