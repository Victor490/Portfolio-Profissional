/**
 * Os capítulos depois do Hero usam `content-visibility: auto` (globals.css): fora da tela,
 * não fazem layout e ocupam uma altura estimada. Isso tirou ~150 ms de bloqueio do
 * carregamento no celular, mas saltos longos (índice, link direto, voltar ao início)
 * precisam das alturas reais. Aqui cada capítulo é renderizado uma vez, de verdade:
 *
 * - `warmChapterLayout()`: depois do carregamento, em tempo ocioso, um capítulo por
 *   quadro (tarefas curtas, sem bloquear). O navegador guarda a altura real (`auto`).
 * - `settleLayoutUntil(el)`: antes de um salto, mede na hora os capítulos até o destino.
 */

const SELECTOR = 'main > section:not(:first-child)'
const sized = new WeakSet<Element>()

function sections(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>(SELECTOR)]
}

/** Renderiza o capítulo neste quadro e volta ao modo automático no seguinte. */
function reveal(section: HTMLElement): void {
  if (sized.has(section)) return
  sized.add(section)
  section.style.contentVisibility = 'visible'
  // Dois quadros: o tamanho real é registrado no quadro em que ele foi renderizado
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      section.style.contentVisibility = ''
    }),
  )
}

const idle = (fn: () => void) =>
  typeof requestIdleCallback === 'function'
    ? requestIdleCallback(fn, { timeout: 800 })
    : setTimeout(fn, 60)

export function warmChapterLayout(): () => void {
  let cancelled = false
  const queue = sections()
  const step = () => {
    if (cancelled) return
    const next = queue.shift()
    if (!next) {
      document.documentElement.dataset.layoutReady = 'true'
      return
    }
    reveal(next)
    requestAnimationFrame(() => requestAnimationFrame(() => idle(step)))
  }
  idle(step)
  return () => {
    cancelled = true
  }
}

/** Garante a altura real de todos os capítulos até `target` (inclusive). */
export function settleLayoutUntil(target: Element): void {
  const list = sections()
  const last = list.findIndex((s) => s === target || s.contains(target))
  // Alvo no Hero ou fora dos capítulos: a posição dele não depende das alturas estimadas
  if (last === -1) return
  let pending = false
  for (const section of list.slice(0, last + 1)) {
    if (!sized.has(section)) {
      reveal(section)
      pending = true
    }
  }
  // Força o layout agora, para que a posição lida em seguida já seja a definitiva
  if (pending) void document.documentElement.offsetHeight
}
