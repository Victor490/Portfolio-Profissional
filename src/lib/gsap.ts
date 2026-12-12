/**
 * Registro único do GSAP. Este módulo é carregado APENAS via `loadGsap()`
 * (import dinâmico), para não entrar no bundle inicial.
 */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
gsap.defaults({ ease: 'expo.out', duration: 0.9 })

// Recalcula posições depois que as fontes web terminam de carregar.
if (typeof document !== 'undefined' && 'fonts' in document) {
  void document.fonts.ready.then(() => ScrollTrigger.refresh())
}

export { gsap, ScrollTrigger }
