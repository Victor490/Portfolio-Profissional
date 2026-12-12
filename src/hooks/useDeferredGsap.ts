import { useEffect, useRef, type RefObject } from 'react'
import { loadGsap, loadSplitText, type GsapModule, type SplitTextClass } from '@/lib/loadGsap'

/** O módulo do GSAP, mais o SplitText quando a opção `splitText` foi pedida */
type Loaded = GsapModule & { SplitText?: SplitTextClass }
type Setup = (mod: Loaded, scope: HTMLElement) => void | (() => void)

type Options = {
  /** Dependências que recriam a animação quando mudam */
  deps?: readonly unknown[]
  /**
   * Prepara a animação só quando o escopo chega a uma tela de distância.
   * Use em toda seção abaixo da dobra: evita que o GSAP configure a página
   * inteira de uma vez logo após carregar (tarefa longa → TBT).
   */
  lazy?: boolean
  /** Carrega também o SplitText (chunk próprio) e o entrega em `mod.SplitText` */
  splitText?: boolean
}

/**
 * Equivalente ao `useGSAP({ scope })`, mas com GSAP carregado sob demanda.
 *
 * - Tudo criado dentro de `setup` fica num `gsap.context` limitado a `scope`
 *   e é revertido no unmount (inclusive ScrollTriggers e SplitText).
 * - Com `prefers-reduced-motion: reduce`, `setup` não roda: o conteúdo
 *   permanece no estado final, legível, definido pelo CSS.
 * - O conteúdo NUNCA deve depender deste hook para ficar visível.
 * - Com `lazy`, os ScrollTriggers nascem fora da ordem da página. Nenhum deles
 *   usa `pin` (o único "pin" do site é `position: sticky` em CSS), então a ordem
 *   de refresh não altera o layout.
 */
function yieldToMain(): Promise<void> {
  const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler
  if (s?.yield) return s.yield()
  return new Promise((resolve) => setTimeout(resolve, 0))
}

export function useDeferredGsap(
  scope: RefObject<HTMLElement | null>,
  setup: Setup,
  { deps = [], lazy = false, splitText = false }: Options = {},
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
    let observer: IntersectionObserver | undefined

    const start = () => {
      void loadGsap()
        // Cede a thread entre avaliar o GSAP e configurar as animações:
        // duas tarefas curtas em vez de uma longa (TBT)
        .then(async (mod): Promise<Loaded> => {
          const SplitText = splitText ? await loadSplitText() : undefined
          await yieldToMain()
          return { ...mod, SplitText }
        })
        .then((mod) => {
          if (disposed) return
          const ctx = mod.gsap.context(() => setupRef.current(mod, el), el)
          revert = () => ctx.revert()
        })
    }

    if (lazy && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            observer?.disconnect()
            start()
          }
        },
        { rootMargin: '100% 0px 100% 0px' },
      )
      observer.observe(el)
    } else {
      start()
    }

    return () => {
      disposed = true
      observer?.disconnect()
      revert?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps controladas pelo chamador
  }, [scope, lazy, splitText, ...deps])
}
