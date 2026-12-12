import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { Apresentacao } from '@/sections/Apresentacao'
import { Competencias } from '@/sections/Competencias'
import { Contato } from '@/sections/Contato'
import { Empreendedorismo } from '@/sections/Empreendedorismo'
import { Hero } from '@/sections/Hero'
import { Projetos } from '@/sections/Projetos'
import { Trajetoria } from '@/sections/Trajetoria'
import { useEffect } from 'react'
import { useInitialHash } from '@/hooks/useInitialHash'
import { warmChapterLayout } from '@/lib/chapterLayout'
import { SmoothScrollProvider } from './providers/SmoothScrollProvider'

/** A página inteira: sete capítulos numa narrativa contínua. */
export function App() {
  useInitialHash()
  // Depois do carregamento, mede cada capítulo uma vez (ver lib/chapterLayout.ts)
  useEffect(() => warmChapterLayout(), [])
  return (
    <SmoothScrollProvider>
      <ScrollProgress />
      <Header />
      <main id="conteudo">
        <Hero />
        <Apresentacao />
        <Trajetoria />
        <Projetos />
        <Empreendedorismo />
        <Competencias />
        <Contato />
      </main>
      <Footer />
    </SmoothScrollProvider>
  )
}
