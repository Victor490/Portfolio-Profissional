import { useEffect, useRef } from 'react'
import { cn } from '@/lib/cn'
import { loadGsap } from '@/lib/loadGsap'
import './dot-grid.css'

type Props = { className?: string }

/**
 * Grade de pontos em CSS (sem canvas): uma camada base estática e, no desktop, um
 * foco de luz que segue o ponteiro com inércia. O foco é um gradiente mascarado
 * pela própria grade e se move só por `transform` (sem repintar a camada).
 * Celular e movimento reduzido: só a grade estática.
 */
export function DotGrid({ className }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = ref.current
    const glow = root?.querySelector<HTMLElement>('[data-dot-glow]')
    if (!root || !glow) return
    const mq = '(pointer: fine) and (prefers-reduced-motion: no-preference)'
    if (!window.matchMedia(mq).matches) return

    let disposed = false
    let off: (() => void) | undefined
    void loadGsap().then(({ gsap }) => {
      if (disposed) return
      const x = gsap.quickTo(glow, 'x', { duration: 0.9, ease: 'power3.out' })
      const y = gsap.quickTo(glow, 'y', { duration: 0.9, ease: 'power3.out' })
      const onMove = (event: PointerEvent) => {
        const rect = root.getBoundingClientRect()
        if (event.clientY > rect.bottom) return
        x(event.clientX - rect.left)
        y(event.clientY - rect.top)
        root.dataset.lit = ''
      }
      window.addEventListener('pointermove', onMove, { passive: true })
      off = () => window.removeEventListener('pointermove', onMove)
    })
    return () => {
      disposed = true
      off?.()
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-dot-grid
      className={cn('dot-grid pointer-events-none', className)}
    >
      <div data-dot-glow className="dot-grid-glow" />
    </div>
  )
}
