import { useEffect } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { loadGsap } from '@/lib/loadGsap'
import { registerLenis } from '@/lib/scroll'

/**
 * Scroll suave com Lenis, no mesmo relógio do GSAP:
 * - `lenis.raf` roda no `gsap.ticker` (um único loop de quadros);
 * - cada evento de scroll do Lenis chama `ScrollTrigger.update`, então scrub e
 *   gatilhos leem a posição suavizada, não a nativa.
 *
 * Só liga com ponteiro preciso e sem movimento reduzido. No celular (principal
 * origem do tráfego) o scroll é nativo e o Lenis nem é baixado. Com o Lenis ativo,
 * `scrollToId` (índice, rail, "voltar ao início") passa a rolar por ele.
 */
export function useSmoothScroll(): void {
  const enabled = useMediaQuery('(pointer: fine) and (prefers-reduced-motion: no-preference)')

  useEffect(() => {
    if (!enabled) return

    let disposed = false
    let cleanup: (() => void) | undefined

    void Promise.all([import('lenis'), loadGsap()]).then(
      ([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (disposed) return
        const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
        lenis.on('scroll', ScrollTrigger.update)
        registerLenis(lenis)
        const tick = (time: number) => lenis.raf(time * 1000)
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)
        cleanup = () => {
          gsap.ticker.remove(tick)
          registerLenis(null)
          lenis.destroy()
        }
      },
    )

    return () => {
      disposed = true
      cleanup?.()
    }
  }, [enabled])
}
