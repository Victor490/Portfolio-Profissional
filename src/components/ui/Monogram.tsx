import { cn } from '@/lib/cn'

/**
 * Monograma VG: a mesma oposição de larguras do nome em escala de marca.
 * "V" em 900/125 e "G" em 300/62.
 */
export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      translate="no"
      className={cn('inline-flex items-baseline leading-none', className)}
    >
      <span className="font-black tracking-[-0.04em] wdth-125">V</span>
      <span className="font-light wdth-62">G</span>
    </span>
  )
}
