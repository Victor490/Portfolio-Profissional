import type { Ref } from 'react'
import { cn } from '@/lib/cn'

type Props = {
  label: string
  /** "open": ícone de duas linhas; "close": as linhas se cruzam */
  variant: 'open' | 'close'
  onClick: () => void
  expanded?: boolean
  controls?: string
  className?: string
  ref?: Ref<HTMLButtonElement>
}

/**
 * Botão do índice. Microinteração: no hover/foco o rótulo se alarga
 * (font-stretch 100 → 118, eco da assinatura do nome) e as duas linhas trocam
 * de comprimento.
 */
export function MenuButton({ label, variant, onClick, expanded, controls, className, ref }: Props) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      aria-controls={controls}
      className={cn(
        'group inline-flex h-11 min-w-11 cursor-pointer items-center gap-3 rounded-[2px] border border-line bg-obsidian/75 pr-4 pl-3.5 text-[0.875rem] backdrop-blur-sm',
        'transition-[border-color,background-color] duration-(--dur-ui) ease-out-soft hover:border-silver hover:bg-obsidian',
        className,
      )}
    >
      <span aria-hidden="true" className="relative block h-2.5 w-5">
        <span
          className={cn(
            'absolute left-0 block h-px bg-paper transition-[width,transform,top] duration-(--dur-ui) ease-quart',
            variant === 'open'
              ? 'top-0.5 w-5 group-hover:w-3 group-focus-visible:w-3'
              : 'top-1/2 w-5 rotate-45',
          )}
        />
        <span
          className={cn(
            'absolute left-0 block h-px bg-paper transition-[width,transform,top] duration-(--dur-ui) ease-quart',
            variant === 'open'
              ? 'top-2 w-3 group-hover:w-5 group-focus-visible:w-5'
              : 'top-1/2 w-5 -rotate-45',
          )}
        />
      </span>
      <span className="wdth-100 transition-[font-stretch] duration-(--dur-ui) ease-out-soft group-hover:wdth-118 group-focus-visible:wdth-118">
        {label}
      </span>
    </button>
  )
}
