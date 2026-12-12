import { useRef } from 'react'
import { useDeferredGsap } from '@/hooks/useDeferredGsap'
import { cn } from '@/lib/cn'
import './tech-marquee.css'

type Props = {
  items: string[]
  className?: string
}

/**
 * Faixa infinita com a stack. Anda sozinha devagar; a velocidade do scroll
 * (ScrollTrigger.getVelocity) acelera a faixa, inverte o sentido ao rolar para
 * cima e a inclina (skewX). Tudo volta suavemente ao repouso.
 *
 * Decorativa (`aria-hidden`): as mesmas tecnologias estão nas áreas logo abaixo.
 * Sem JS ou com movimento reduzido: uma linha estática.
 * Fora da tela, a animação fica pausada.
 */
export function TechMarquee({ items, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useDeferredGsap(
    ref,
    ({ gsap, ScrollTrigger }, el) => {
      const track = el.querySelector('[data-marquee-track]')
      const skewer = el.querySelector('[data-marquee-skew]')
      if (!track || !skewer) return

      // Duas cópias idênticas: -50% leva a segunda exatamente ao lugar da primeira
      const loop = gsap.to(track, { xPercent: -50, duration: 48, ease: 'none', repeat: -1 })
      const skew = gsap.quickTo(skewer, 'skewX', { duration: 0.5, ease: 'power3.out' })
      let direction = 1
      let settle: gsap.core.Tween | undefined

      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        onUpdate: (self) => {
          const v = self.getVelocity()
          if (Math.abs(v) < 1) return
          direction = v < 0 ? -1 : 1
          const boost = 1 + Math.min(Math.abs(v) / 220, 9)
          settle?.kill()
          loop.timeScale(boost * direction)
          skew(gsap.utils.clamp(-10, 10, v / -260))
          // Assim que o scroll para, volta ao ritmo base (no sentido da última rolagem)
          settle = gsap.to(loop, {
            timeScale: direction,
            duration: 1.1,
            delay: 0.08,
            ease: 'power2.out',
            onStart: () => skew(0),
          })
        },
      })
    },
    { lazy: true },
  )

  const list = (copy: number) => (
    <ul className="flex shrink-0 items-center" key={copy}>
      {items.map((item) => (
        <li key={item} className="marquee-item">
          {item}
        </li>
      ))}
    </ul>
  )

  return (
    <div ref={ref} aria-hidden="true" className={cn('marquee overflow-hidden', className)}>
      <div data-marquee-skew>
        <div data-marquee-track className="flex w-max">
          {list(0)}
          {list(1)}
        </div>
      </div>
    </div>
  )
}
