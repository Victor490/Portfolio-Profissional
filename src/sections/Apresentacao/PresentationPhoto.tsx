import type { CSSProperties } from 'react'
import type { Portrait } from '@/types/content'
import { cn } from '@/lib/cn'
import { PortraitMedia } from '@/components/ui/PortraitMedia'

type Props = {
  portrait: Portrait
  className?: string
}

/**
 * Segunda fotografia, vertical 4:5. Camadas iguais às do hero (máscara → parallax →
 * mídia → luz → exposição), em escala menor e com carregamento tardio.
 */
export function PresentationPhoto({ portrait, className }: Props) {
  const light = portrait.src ? portrait.light : portrait.light * 0.5
  return (
    <figure className={cn('m-0', className)}>
      <div
        data-photo-frame
        className="relative overflow-hidden bg-graphite"
        style={{ aspectRatio: `${portrait.width} / ${portrait.height}` }}
      >
        <div data-photo-parallax className="absolute inset-x-0 -inset-y-[8%]">
          <PortraitMedia
            portrait={portrait}
            className="absolute inset-0"
            devLabelClassName="bottom-5 left-5"
          />
        </div>
        <div
          aria-hidden="true"
          data-photo-light
          className="presentation-photo-light pointer-events-none absolute inset-0 mix-blend-soft-light"
          style={{ '--light': light } as CSSProperties}
        />
        <div
          aria-hidden="true"
          data-photo-exposure
          className="pointer-events-none absolute inset-0 bg-obsidian opacity-0"
        />
      </div>
    </figure>
  )
}
