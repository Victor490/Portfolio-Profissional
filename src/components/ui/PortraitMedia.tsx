import type { CSSProperties } from 'react'
import type { Portrait, PortraitTreatment } from '@/types/content'
import { cn } from '@/lib/cn'
import './portrait-media.css'

const TREATMENT: Record<PortraitTreatment, string> = {
  mono: 'grayscale(1) contrast(1.08) brightness(0.92)',
  'warm-mono': 'grayscale(1) sepia(0.16) contrast(1.06) brightness(0.94)',
  color: 'saturate(0.82) contrast(1.04)',
}

type Props = {
  portrait: Portrait
  /** true só para a imagem do LCP (retrato do hero) */
  priority?: boolean
  className?: string
  /** Posição da legenda de desenvolvimento sobre o placeholder */
  devLabelClassName?: string
}

/**
 * Imagem de um retrato com enquadramento (`focus`, `zoom`) e tratamento de cor.
 * Sem `portrait.src`, desenha um placeholder neutro de estúdio, nunca a foto de outra pessoa.
 */
export function PortraitMedia({ portrait, priority = false, className, devLabelClassName }: Props) {
  const { src, focus, zoom, treatment } = portrait
  const style = {
    '--focus-x': `${focus.x}%`,
    '--focus-y': `${focus.y}%`,
    '--zoom': zoom,
    filter: TREATMENT[treatment],
  } as CSSProperties

  return (
    <div className={className} style={style}>
      {src ? (
        <picture>
          {src.avifSmall && (
            <source media="(max-width: 47.99rem)" srcSet={src.avifSmall} type="image/avif" />
          )}
          {src.webpSmall && (
            <source media="(max-width: 47.99rem)" srcSet={src.webpSmall} type="image/webp" />
          )}
          {src.avif && <source srcSet={src.avif} type="image/avif" />}
          {src.webp && <source srcSet={src.webp} type="image/webp" />}
          <img
            src={src.fallback}
            width={portrait.width}
            height={portrait.height}
            alt={portrait.alt}
            fetchPriority={priority ? 'high' : 'auto'}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="portrait-media-img size-full object-cover"
          />
        </picture>
      ) : (
        <div aria-hidden="true" className="portrait-placeholder relative size-full">
          {import.meta.env.DEV && (
            <span className={cn('absolute text-caption text-silver/70', devLabelClassName)}>
              Foto {portrait.width}×{portrait.height} · substituir em content/site.ts
            </span>
          )}
        </div>
      )}
    </div>
  )
}
