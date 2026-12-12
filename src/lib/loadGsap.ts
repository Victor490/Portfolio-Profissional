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

/** Agenda o carregamento para depois da primeira pintura (ocioso ou 1,5 s). */
export function preloadGsapWhenIdle(): void {
  if (typeof window === 'undefined') return
  const run = () => void loadGsap()
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 1500 })
  else setTimeout(run, 1500)
}
