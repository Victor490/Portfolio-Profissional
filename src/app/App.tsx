import { site } from '@/content/site'
import { Header } from '@/components/layout/Header'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { ChapterThreshold } from '@/sections/ChapterThreshold'
import { Apresentacao } from '@/sections/Apresentacao'
import { Hero } from '@/sections/Hero'
import { SmoothScrollProvider } from './providers/SmoothScrollProvider'

/**
 * Etapa 2: Hero + capítulo 02. O capítulo 03 aparece só como limiar (abertura),
 * até ser construído.
 */
export function App() {
  const next = site.chapters[2]

  return (
    <SmoothScrollProvider>
      <ScrollProgress />
      <Header />
      <main id="conteudo">
        <Hero />
        <Apresentacao />
        {next && <ChapterThreshold chapter={next} />}
      </main>
    </SmoothScrollProvider>
  )
}
