import { useEffect, useRef, type CSSProperties } from 'react'
import { loadGsap } from '@/lib/loadGsap'

/**
 * Progresso de leitura: uma linha fina na base do header.
 *
 * Onde há CSS scroll-driven animations (Chrome, Edge, Safari 26), a barra é só
 * CSS, sem JS. Nos outros navegadores (ex.: Firefox), o ScrollTrigger assume com
 * scrub. Com movimento reduzido, a barra ainda acompanha a leitura (é informação,
 * não enfeite), sem suavização.
 */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = ref.current
    if (!bar || CSS.supports('animation-timeline: scroll()')) return
    let disposed = false
    let kill: (() => void) | undefined
    void loadGsap().then(({ gsap }) => {
      if (disposed) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const tween = gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: reduced ? true : 0.3,
          },
        },
      )
      kill = () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    })
    return () => {
      disposed = true
      kill?.()
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5">
      {/* Começa em zero; a animação CSS (ou o GSAP) assume o transform */}
      <div
        ref={ref}
        className="scroll-progress h-full origin-left bg-tungsten"
        style={
          {
            transform: 'scaleX(0)',
            '--progress-from-x': 0,
            '--progress-from-y': 1,
          } as CSSProperties
        }
      />
    </div>
  )
}
