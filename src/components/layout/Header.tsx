import { useCallback, useRef, useState } from 'react'
import { site } from '@/content/site'
import { ScrambleText } from '@/components/motion/ScrambleText'
import { Monogram } from '@/components/ui/Monogram'
import { useActiveChapter } from '@/hooks/useActiveChapter'
import { TIME_PLACEHOLDER, useLocalTime } from '@/hooks/useLocalTime'
import { scrollToId } from '@/lib/scroll'
import { MenuButton } from './MenuButton'
import { MenuDialog } from './MenuDialog'
import { ScrollProgress } from './ScrollProgress'
import './header.css'

const MENU_ID = 'indice'

/**
 * Header fixo como o cabeçalho corrente de um livro: monograma, capítulo atual (≥ md), hora
 * local (≥ lg) e índice, numa só linha sobre uma régua fina com o progresso de leitura. O número do capítulo se decodifica ao trocar
 * (ScrambleText); o título troca com uma máscara lateral, a mesma linguagem do nome.
 */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const openerRef = useRef<HTMLButtonElement>(null)
  const activeId = useActiveChapter(site.chapters[0]?.id ?? '')
  const active = site.chapters.find((c) => c.id === activeId)
  const time = useLocalTime(site.utcOffsetMinutes)

  // O <dialog> devolve o foco ao botão de origem ao fechar
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <header className="site-header fixed inset-x-0 top-0 z-40">
        <div className="box-content flex h-header items-center justify-between gap-6 px-margin pt-[env(safe-area-inset-top)]">
          <a
            href="#inicio"
            aria-label={`VG, ${site.name.first} ${site.name.last}: voltar ao início`}
            onClick={(event) => {
              event.preventDefault()
              scrollToId('inicio')
            }}
            className="-m-2 inline-flex min-h-11 min-w-11 items-center p-2 text-[1.375rem]"
          >
            <Monogram />
          </a>

          {active && (
            <p className="mr-auto hidden items-center gap-3 text-[0.875rem] md:flex">
              <span aria-hidden="true" className="header-divider mr-3" />
              <span className="sr-only">Capítulo atual: </span>
              <ScrambleText
                text={active.number}
                chars="0123456789"
                duration={0.6}
                animateOnMount={false}
                className="text-silver tabular-nums"
              />
              <span key={active.id} className="chapter-indicator-title">
                {active.title}
              </span>
            </p>
          )}

          <div className="flex items-center gap-6">
            <p className="hidden items-center gap-6 text-[0.875rem] text-silver lg:flex">
              <span>
                {site.location.split(',')[0]}{' '}
                <span data-clock className={time ? 'text-paper' : 'invisible'}>
                  {time ?? TIME_PLACEHOLDER}
                </span>
              </span>
              <span aria-hidden="true" className="header-divider" />
            </p>
            <MenuButton
              ref={openerRef}
              label="Índice"
              variant="open"
              expanded={menuOpen}
              controls={MENU_ID}
              onClick={() => setMenuOpen(true)}
            />
          </div>
        </div>
        {/* Régua de cabeçalho: mesmas margens das réguas dos capítulos; o progresso corre nela */}
        <div className="relative mx-margin h-px bg-line">
          <ScrollProgress />
        </div>
      </header>

      <MenuDialog
        id={MENU_ID}
        open={menuOpen}
        onClose={closeMenu}
        chapters={site.chapters}
        activeId={activeId}
        location={site.location}
        utcOffsetMinutes={site.utcOffsetMinutes}
        returnFocusRef={openerRef}
      />
    </>
  )
}
