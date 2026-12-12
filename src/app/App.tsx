import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { Apresentacao } from '@/sections/Apresentacao'
import { Contato } from '@/sections/Contato'
import { Hero } from '@/sections/Hero'
import { Projetos } from '@/sections/Projetos'
import { Stack } from '@/sections/Stack'
import { Trajetoria } from '@/sections/Trajetoria'
import { useEffect } from 'react'
import { useInitialHash } from '@/hooks/useInitialHash'
import { warmChapterLayout } from '@/lib/chapterLayout'
import { SmoothScrollProvider } from './providers/SmoothScrollProvider'

/** A página inteira: seis capítulos numa narrativa contínua. */
export function App() {
  useInitialHash()
  // Depois do carregamento, mede cada capítulo uma vez (ver lib/chapterLayout.ts)
  useEffect(() => warmChapterLayout(), [])
  return (
    <SmoothScrollProvider>
      <Header />
      <main id="conteudo">
        <Hero />
        <Apresentacao />
        <Projetos />
        <Trajetoria />
        <Stack />
        <Contato />
      </main>
      <Footer />
      {/* Grão sutil por cima de tudo (exceto dos diálogos, que ficam na camada superior) */}
      <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-50" />
    </SmoothScrollProvider>
  )
}
