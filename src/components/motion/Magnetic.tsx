import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { loadGsap } from '@/lib/loadGsap'

type Props = {
  children: ReactNode
  /** Quanto o elemento acompanha o ponteiro (0–1) */
  strength?: number
  className?: string
}

const QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

/**
 * Envolve um link ou botão e o puxa levemente na direção do ponteiro (só desktop
 * com mouse). Ao sair, volta ao lugar com inércia. Apenas `transform`.
 * O alvo de clique e o foco continuam no filho: o efeito é só visual.
 */
export function Magnetic({ children, strength = 0.3, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia(QUERY).matches) return

    let disposed = false
    let off: (() => void) | undefined
    void loadGsap().then(({ gsap }) => {
      if (disposed) return
      const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
      const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })
      const onMove = (event: PointerEvent) => {
        const r = el.getBoundingClientRect()
        x((event.clientX - (r.left + r.width / 2)) * strength)
        y((event.clientY - (r.top + r.height / 2)) * strength)
      }
      const onLeave = () => {
        x(0)
        y(0)
      }
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
      off = () => {
        el.removeEventListener('pointermove', onMove)
        el.removeEventListener('pointerleave', onLeave)
        gsap.set(el, { clearProps: 'transform' })
      }
    })
    return () => {
      disposed = true
      off?.()
    }
  }, [strength])

  return (
    <span ref={ref} className={cn('inline-flex', className)}>
      {children}
    </span>
  )
}
