import { useEffect, useLayoutEffect, useRef } from 'react'
import { cn } from '@/lib/cn'
import { loadScrambleText } from '@/lib/loadGsap'

type Props = {
  text: string
  /** Caracteres usados durante a decodificação */
  chars?: string
  /** Duração em segundos */
  duration?: number
  /**
   * Não começa antes deste instante (ms desde o carregamento da página). Serve para
   * alinhar a decodificação com uma abertura em CSS (ex.: o fade-in do hero).
   */
  notBefore?: number
  /** `false`: só decodifica quando `text` muda, não na primeira montagem */
  animateOnMount?: boolean
  className?: string
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Texto que se "decodifica" (ScrambleTextPlugin) ao montar e a cada troca de `text`.
 *
 * - O texto real fica num `sr-only`; a camada animada é `aria-hidden`, então o
 *   leitor de tela nunca lê os caracteres intermediários.
 * - A camada visível é escrita fora do React (o plugin reescreve o nó), e começa
 *   já com o texto final: sem JS, ou com movimento reduzido, nada muda.
 * - Ela fica sobreposta (absolute) a uma cópia invisível do texto final, que segura
 *   o espaço: caracteres de larguras diferentes nunca mudam a quebra de linha (CLS 0).
 */
export function ScrambleText({
  text,
  chars = '01<>/{}#_',
  duration = 1.1,
  notBefore = 0,
  animateOnMount = true,
  className,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const mounted = useRef(false)

  // Estado final antes da primeira pintura
  useLayoutEffect(() => {
    if (ref.current) ref.current.textContent = text
  }, [text])

  useEffect(() => {
    const el = ref.current
    const first = !mounted.current
    mounted.current = true
    if (!el || reducedMotion() || (first && !animateOnMount)) return

    let disposed = false
    let kill: (() => void) | undefined
    const wait = Math.max(0, notBefore - performance.now()) / 1000

    void loadScrambleText().then(({ gsap }) => {
      if (disposed) return
      const tween = gsap.to(el, {
        duration,
        delay: wait,
        ease: 'none',
        scrambleText: { text, chars, revealDelay: duration * 0.35, speed: 0.6 },
      })
      kill = () => {
        tween.kill()
        el.textContent = text
      }
    })

    return () => {
      disposed = true
      kill?.()
    }
  }, [text, chars, duration, notBefore, animateOnMount])

  return (
    <span className={cn('relative inline-block', className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible">
        {text}
      </span>
      <span ref={ref} aria-hidden="true" className="absolute inset-0" />
    </span>
  )
}
