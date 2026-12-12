import { useEffect, useRef, type RefObject } from 'react'
import { loadGsap, type GsapModule } from '@/lib/loadGsap'

type Setup = (mod: GsapModule, scope: HTMLElement) => void | (() => void)

/**
 * Equivalente ao `useGSAP({ scope })`, mas com GSAP carregado sob demanda.
 *
 * - Tudo criado dentro de `setup` fica num `gsap.context` limitado a `scope`
 *   e é revertido no unmount (inclusive ScrollTriggers e SplitText).
 * - Com `prefers-reduced-motion: reduce`, `setup` não roda: o conteúdo
 *   permanece no estado final, legível, definido pelo CSS.
 * - O conteúdo NUNCA deve depender deste hook para ficar visível.
 */
export function useDeferredGsap(
  scope: RefObject<HTMLElement | null>,
  setup: Setup,
  deps: readonly unknown[] = [],
): void {
  const setupRef = useRef(setup)
  useEffect(() => {
    setupRef.current = setup
  })

  useEffect(() => {
    const el = scope.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let disposed = false
    let revert: (() => void) | undefined

    void loadGsap().then((mod) => {
      if (disposed) return
      const ctx = mod.gsap.context(() => setupRef.current(mod, el), el)
      revert = () => ctx.revert()
    })

    return () => {
      disposed = true
      revert?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps controladas pelo chamador
  }, [scope, ...deps])
}
