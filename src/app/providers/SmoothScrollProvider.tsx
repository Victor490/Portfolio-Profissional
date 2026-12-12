import { useEffect, type ReactNode } from 'react'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { preloadGsapWhenIdle } from '@/lib/loadGsap'

/** Pré-carrega o GSAP no tempo ocioso e liga o scroll suave (ver useSmoothScroll). */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    preloadGsapWhenIdle()
  }, [])
  useSmoothScroll()
  return children
}
