/**
 * Registro único do GSAP. Este módulo é carregado APENAS via `loadGsap()`
 * (import dinâmico), para não entrar no bundle inicial.
 */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// SplitText e ScrambleText NÃO entram aqui: cada um é um chunk próprio, carregado só
// por quem usa (loadSplitText / loadScrambleText em loadGsap.ts). Juntos, deixavam a
// avaliação deste chunk ~50 ms mais longa no celular.
gsap.registerPlugin(ScrollTrigger)
gsap.defaults({ ease: 'expo.out', duration: 0.9 })

// Recalcula posições depois que as fontes web terminam de carregar, só se ainda
// estiverem carregando (no caso comum já estão, e o refresh seria trabalho repetido).
if (typeof document !== 'undefined' && 'fonts' in document && document.fonts.status !== 'loaded') {
  void document.fonts.ready.then(() => ScrollTrigger.refresh())
}

// Os capítulos fora da tela usam content-visibility: auto (altura estimada até serem
// renderizados). Quando a altura real da página muda, as posições de início e fim dos
// gatilhos são recalculadas (com debounce, para não refazer a cada quadro).
if (typeof ResizeObserver !== 'undefined' && typeof document !== 'undefined') {
  let height = document.documentElement.scrollHeight
  let timer: ReturnType<typeof setTimeout> | undefined
  new ResizeObserver(() => {
    const next = document.documentElement.scrollHeight
    if (Math.abs(next - height) < 2) return
    height = next
    clearTimeout(timer)
    timer = setTimeout(() => ScrollTrigger.refresh(), 200)
  }).observe(document.body)
}

export { gsap, ScrollTrigger }
