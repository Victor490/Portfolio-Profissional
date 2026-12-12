import { useEffect } from 'react'
import { settleLayoutUntil } from '@/lib/chapterLayout'

/**
 * Link direto (ex.: /#stack). A página é montada pelo React, então a âncora não
 * existe quando o navegador tenta rolar até ela. Depois da montagem e das fontes (que
 * mudam a altura dos capítulos), rola sem animação até o destino. Num projeto
 * (#projeto-…), o próprio capítulo abre os detalhes técnicos.
 */
export function useInitialHash() {
  useEffect(() => {
    const hash = decodeURIComponent(location.hash.slice(1))
    if (!hash) return
    const id = hash
    let cancelled = false

    const jump = () => {
      const target = document.getElementById(id)
      if (cancelled || !target) return
      settleLayoutUntil(target)
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'instant',
      })
    }

    jump()
    document.fonts.ready.then(jump)
    return () => {
      cancelled = true
    }
  }, [])
}
