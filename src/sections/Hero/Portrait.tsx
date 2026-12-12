import type { CSSProperties } from 'react'
import type { Portrait as PortraitConfig } from '@/types/content'
import { cn } from '@/lib/cn'
import { PortraitMedia } from '@/components/ui/PortraitMedia'

type Props = {
  portrait: PortraitConfig
  className?: string
}

/**
 * Retrato do hero em camadas:
 *   frame (máscara de abertura) → parallax (GSAP) → media (zoom + tratamento)
 *   + luz tungstênio + vinhetas + escurecimento controlado pelo scroll.
 *
 * Sem `portrait.src`, renderiza um placeholder neutro (fundo de estúdio iluminado),
 * nunca a foto de outra pessoa.
 */
export function Portrait({ portrait, className }: Props) {
  const { src, light } = portrait

  return (
    <div className={cn('hero-portrait-frame overflow-hidden bg-graphite', className)}>
      <div data-portrait-parallax className="absolute -inset-6 will-change-transform">
        <div data-portrait-zoom className="absolute inset-0">
          <PortraitMedia
            portrait={portrait}
            priority
            className="hero-portrait-media absolute inset-0"
            devLabelClassName="top-28 left-[calc(var(--spacing-margin)+1.5rem)]"
          />
        </div>
      </div>

      {/* Luz tungstênio lateral: entra depois da exposição */}
      <div
        aria-hidden="true"
        data-portrait-light
        className="hero-portrait-light pointer-events-none absolute inset-0 mix-blend-soft-light"
        // Sem foto, a luz fica pela metade: sobre o fundo neutro ela turvaria a cor
        style={{ '--light': src ? light : light * 0.5 } as CSSProperties}
      />
      {/* Vinhetas para legibilidade do nome e do header */}
      <div
        aria-hidden="true"
        className="hero-portrait-vignette pointer-events-none absolute inset-0"
      />
      {/* Exposição: começa no escuro e acende */}
      <div
        aria-hidden="true"
        className="hero-portrait-exposure pointer-events-none absolute inset-0 bg-obsidian"
      />
      {/* Escurecimento ligado ao scroll (GSAP) */}
      <div
        aria-hidden="true"
        data-portrait-dimmer
        className="pointer-events-none absolute inset-0 bg-obsidian opacity-0"
      />
    </div>
  )
}
