import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'
import type { Chapter } from '@/types/content'
import { Monogram } from '@/components/ui/Monogram'
import { TIME_PLACEHOLDER, useLocalTime } from '@/hooks/useLocalTime'
import { cn } from '@/lib/cn'
import { lockScroll, scrollToId, unlockScroll } from '@/lib/scroll'
import { MenuButton } from './MenuButton'

type Props = {
  id: string
  open: boolean
  onClose: () => void
  chapters: Chapter[]
  activeId: string
  location: string
  utcOffsetMinutes: number
  /** Elemento que recebe o foco ao fechar (o Safari não foca botões no clique) */
  returnFocusRef?: RefObject<HTMLElement | null>
}

type Phase = 'closed' | 'open' | 'closing'

const CLOSE_MS = 420

/**
 * Índice em tela cheia sobre <dialog> nativo:
 * `showModal()` move o foco para dentro, prende o Tab, torna o resto da página
 * inerte e fecha com Esc. Ao fechar, o foco volta ao botão que o abriu.
 *
 * Coreografia: uma cortina escura desce (clip-path), os capítulos se revelam por
 * máscara da esquerda para a direita enquanto se alargam (62 → 112).
 */
export function MenuDialog({
  id,
  open,
  onClose,
  chapters,
  activeId,
  location,
  utcOffsetMinutes,
  returnFocusRef,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const curtainRef = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>('closed')
  const pendingTarget = useRef<string | null>(null)
  const time = useLocalTime(utcOffsetMinutes)

  // Abrir / fechar com animação
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      // Foco no próprio painel (sem anel visível); o Tab segue para os capítulos
      curtainRef.current?.focus()
      lockScroll()
      // Próximo quadro: permite que a transição parta do estado fechado
      requestAnimationFrame(() => requestAnimationFrame(() => setPhase('open')))
      return
    }

    if (!open && dialog.open) {
      setPhase('closing')
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const timer = window.setTimeout(
        () => {
          dialog.close()
          setPhase('closed')
          unlockScroll()
          const target = pendingTarget.current
          pendingTarget.current = null
          if (target) scrollToId(target)
          else returnFocusRef?.current?.focus()
        },
        reduced ? 0 : CLOSE_MS,
      )
      return () => window.clearTimeout(timer)
    }
  }, [open, returnFocusRef])

  // Esc: troca o fechamento instantâneo do navegador pelo animado
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onCancel = (event: Event) => {
      event.preventDefault()
      onClose()
    }
    dialog.addEventListener('cancel', onCancel)
    return () => dialog.removeEventListener('cancel', onCancel)
  }, [onClose])

  const go = (chapterId: string) => {
    pendingTarget.current = chapterId
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      id={id}
      aria-label="Índice"
      data-phase={phase}
      className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none overscroll-contain bg-transparent p-0 text-paper backdrop:bg-transparent"
    >
      <div
        ref={curtainRef}
        tabIndex={-1}
        className="menu-curtain flex h-full flex-col bg-obsidian outline-none"
      >
        <div className="box-content flex h-header shrink-0 items-center justify-between px-margin pt-[env(safe-area-inset-top)]">
          <Monogram className="text-[1.375rem]" />
          <MenuButton label="Fechar" variant="close" onClick={onClose} />
        </div>

        <nav aria-label="Capítulos" className="flex flex-1 flex-col justify-center px-margin">
          <ol className="flex flex-col">
            {chapters.map((chapter, index) => {
              const isActive = chapter.id === activeId
              const style = { '--i': index } as CSSProperties
              const label = (
                <>
                  <span
                    className={cn(
                      'w-8 shrink-0 text-caption md:w-12',
                      isActive ? 'text-tungsten' : 'text-silver',
                    )}
                  >
                    {chapter.number}
                  </span>
                  <span className="menu-item-title">{chapter.title}</span>
                  {!chapter.available && (
                    <span className="ml-auto shrink-0 self-center pl-3 text-caption whitespace-nowrap text-silver">
                      em breve
                    </span>
                  )}
                </>
              )
              return (
                <li
                  key={chapter.id}
                  style={style}
                  className="menu-item border-t border-line last:border-b"
                >
                  {chapter.available ? (
                    <a
                      href={`#${chapter.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(event) => {
                        event.preventDefault()
                        go(chapter.id)
                      }}
                      className="menu-link group flex min-h-14 items-baseline py-2 md:py-3"
                    >
                      {label}
                    </a>
                  ) : (
                    <span className="flex min-h-14 items-baseline py-2 text-silver md:py-3">
                      {label}
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
        </nav>

        <div className="menu-footer flex shrink-0 items-end justify-between gap-4 px-margin pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-caption text-silver md:pb-10">
          <span>{location}</span>
          <span>
            <span className="sr-only">Hora local: </span>
            <span className={time ? undefined : 'invisible'}>{time ?? TIME_PLACEHOLDER}</span>
          </span>
        </div>
      </div>
    </dialog>
  )
}
