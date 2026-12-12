import { useEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import type { Project } from '@/types/content'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { loadGsap } from '@/lib/loadGsap'

type Props = {
  projects: Project[]
  /** Lista onde ficam os projetos (`[data-project]` com `data-slug`) */
  listRef: RefObject<HTMLElement | null>
}

const QUERY =
  '(min-width: 64rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const OFFSET = 28

/**
 * Preview que segue o cursor sobre o título de um projeto (só desktop com mouse).
 *
 * Com `project.preview`, mostra a captura; sem ela (ou em projeto confidencial),
 * um cartão tipográfico (caminho do projeto + categoria), nunca uma imagem inventada. É decorativo (`aria-hidden`):
 * o mesmo conteúdo já está na linha do projeto.
 *
 * Fica num portal no <body>: os capítulos usam `content-visibility`, que viraria
 * o bloco de contenção de um `position: fixed` lá dentro.
 */
export function ProjectPreview({ projects, listRef }: Props) {
  const enabled = useMediaQuery(QUERY)
  const [slug, setSlug] = useState<string | null>(null)
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const list = listRef.current
    const box = boxRef.current
    if (!enabled || !list || !box) return

    let disposed = false
    let off: (() => void) | undefined
    void loadGsap().then(({ gsap }) => {
      if (disposed) return
      const x = gsap.quickTo(box, 'x', { duration: 0.55, ease: 'power3.out' })
      const y = gsap.quickTo(box, 'y', { duration: 0.55, ease: 'power3.out' })
      let current: string | null = null

      const onMove = (event: PointerEvent) => {
        // O botão da linha cobre o artigo inteiro: o título é testado pela geometria
        const item = (event.target as Element).closest<HTMLElement>('[data-project]')
        const title = item?.querySelector('[data-project-title]')
        const r = title?.getBoundingClientRect()
        const inside =
          r &&
          event.clientX >= r.left &&
          event.clientX <= r.right &&
          event.clientY >= r.top &&
          event.clientY <= r.bottom
        const next = inside ? (item?.dataset.slug ?? null) : null
        if (next !== current) {
          // Entra já na posição do cursor, sem atravessar a tela
          if (next && !current) {
            gsap.set(box, { x: event.clientX + OFFSET, y: event.clientY + OFFSET })
          }
          current = next
          setSlug(next)
        }
        const maxX = window.innerWidth - box.offsetWidth - 16
        const maxY = window.innerHeight - box.offsetHeight - 16
        x(Math.min(event.clientX + OFFSET, maxX))
        y(Math.min(event.clientY + OFFSET, maxY))
      }
      const onLeave = () => {
        current = null
        setSlug(null)
      }
      list.addEventListener('pointermove', onMove, { passive: true })
      list.addEventListener('pointerleave', onLeave)
      off = () => {
        list.removeEventListener('pointermove', onMove)
        list.removeEventListener('pointerleave', onLeave)
      }
    })
    return () => {
      disposed = true
      off?.()
    }
  }, [enabled, listRef])

  if (!enabled) return null
  const project = projects.find((p) => p.slug === slug)
  const shot = project && !project.confidential ? project.preview : undefined

  return createPortal(
    <div
      ref={boxRef}
      aria-hidden="true"
      data-visible={project ? '' : undefined}
      className="project-preview pointer-events-none fixed top-0 left-0 z-30"
    >
      <div className="project-preview-card">
        {shot ? (
          <img
            src={shot.src.fallback}
            width={shot.width}
            height={shot.height}
            alt=""
            decoding="async"
            className="size-full object-cover"
          />
        ) : (
          project && (
            <div className="project-preview-type">
              <span className="project-preview-kind">~/projetos/{project.slug}</span>
              <span className="project-preview-title">{project.kind}</span>
            </div>
          )
        )}
      </div>
    </div>,
    document.body,
  )
}
