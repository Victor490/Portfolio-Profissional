import { useEffect, type ReactNode } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { loadGsap, preloadGsapWhenIdle } from '@/lib/loadGsap'
import { registerLenis } from '@/lib/scroll'

/**
 * Scroll suave (Lenis) sincronizado com o ticker do GSAP.
 *
 * Só é ativado em dispositivos com ponteiro preciso (mouse/trackpad) e sem
 * preferência por movimento reduzido. No celular — principal origem do tráfego —
 * o scroll nativo é mantido e o Lenis nem é baixado.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const enabled = useMediaQuery('(pointer: fine) and (prefers-reduced-motion: no-preference)')

  useEffect(() => {
    preloadGsapWhenIdle()
  }, [])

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

  return children
}
