/**
 * Carrega GSAP + ScrollTrigger sob demanda, em um chunk separado do bundle inicial.
 * A promessa é memorizada: chamadas repetidas reaproveitam o mesmo módulo.
 *
 * Nunca importe `@/lib/gsap` estaticamente em componentes; use `loadGsap()`
 * ou o hook `useDeferredGsap`.
 */
export type GsapModule = typeof import('./gsap')

let gsapPromise: Promise<GsapModule> | undefined

export function loadGsap(): Promise<GsapModule> {
  gsapPromise ??= import('./gsap')
  return gsapPromise
}

export type SplitTextClass = typeof import('gsap/SplitText').SplitText

let splitPromise: Promise<SplitTextClass> | undefined
let scramblePromise: Promise<void> | undefined

/** SplitText em chunk próprio, registrado no GSAP já carregado. */
export function loadSplitText(): Promise<SplitTextClass> {
  splitPromise ??= Promise.all([loadGsap(), import('gsap/SplitText')]).then(
    ([{ gsap }, { SplitText }]) => {
      gsap.registerPlugin(SplitText)
      return SplitText
    },
  )
  return splitPromise
}

/** ScrambleTextPlugin em chunk próprio. Resolve com o GSAP pronto para `scrambleText`. */
export function loadScrambleText(): Promise<GsapModule> {
  scramblePromise ??= Promise.all([loadGsap(), import('gsap/ScrambleTextPlugin')]).then(
    ([{ gsap }, { ScrambleTextPlugin }]) => {
      gsap.registerPlugin(ScrambleTextPlugin)
    },
  )
  return scramblePromise.then(loadGsap)
}

/** Agenda o carregamento para depois da primeira pintura (ocioso ou 1,5 s). */
export function preloadGsapWhenIdle(): void {
  if (typeof window === 'undefined') return
  const run = () => void loadGsap()
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 1500 })
  else setTimeout(run, 1500)
}
