import type { CSSProperties } from 'react'
import { cn } from '@/lib/cn'
import './odometer.css'

type Props = {
  value: string
  className?: string
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

/**
 * Número em rolos de odômetro. Cada dígito é uma fita 0–9 deslocada em CSS até o
 * valor final (`--d`): sem JS, o número já está certo. O GSAP rola as fitas a
 * partir do zero (`[data-odo-strip]`, só transform).
 */
export function Odometer({ value, className }: Props) {
  return (
    <span className={cn('odometer', className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex">
        {value.split('').map((ch, i) =>
          /\d/.test(ch) ? (
            <span key={i} className="odo-cell">
              <span data-odo-strip className="odo-strip" style={{ '--d': ch } as CSSProperties}>
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i}>{ch}</span>
          ),
        )}
      </span>
    </span>
  )
}
