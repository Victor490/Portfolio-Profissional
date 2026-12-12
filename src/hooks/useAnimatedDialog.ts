import { useEffect, useRef, useState, type RefObject } from 'react'
import { lockScroll, unlockScroll } from '@/lib/scroll'

export type DialogPhase = 'closed' | 'open' | 'closing'

type Options = {
  open: boolean
  onClose: () => void
  /** Duração da saída (precisa casar com o CSS) */
  closeMs: number
  /** Recebe o foco ao abrir (sem anel visível: use tabIndex -1) */
  initialFocusRef?: RefObject<HTMLElement | null>
  /** Recebe o foco ao fechar (o Safari não foca botões no clique) */
  returnFocusRef?: RefObject<HTMLElement | null>
  /** Chamado depois do fechamento, no lugar de devolver o foco */
  onClosed?: () => boolean | void
}

/**
 * <dialog> nativo com entrada e saída animadas:
 * `showModal()` prende o foco e torna a página inerte; Esc fecha com animação;
 * o scroll da página fica travado enquanto estiver aberto.
 */
export function useAnimatedDialog({
  open,
  onClose,
  closeMs,
  initialFocusRef,
  returnFocusRef,
  onClosed,
}: Options) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [phase, setPhase] = useState<DialogPhase>('closed')
  const onClosedRef = useRef(onClosed)
  useEffect(() => {
    onClosedRef.current = onClosed
  })

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      initialFocusRef?.current?.focus()
      lockScroll()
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
          const handled = onClosedRef.current?.()
          if (!handled) returnFocusRef?.current?.focus()
        },
        reduced ? 0 : closeMs,
      )
      return () => window.clearTimeout(timer)
    }
  }, [open, closeMs, initialFocusRef, returnFocusRef])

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

  return { dialogRef, phase }
}
