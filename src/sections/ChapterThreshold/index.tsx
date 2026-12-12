import type { Chapter } from '@/types/content'
import { ChapterOpening } from '@/components/layout/ChapterOpening'

type Props = {
  chapter: Chapter
}

/**
 * Limiar de um capítulo ainda não construído: só a abertura (linha, número e título),
 * para a narrativa não terminar num corte seco.
 */
export function ChapterThreshold({ chapter }: Props) {
  const titleId = `${chapter.id}-titulo`
  return (
    <section
      id={chapter.id}
      data-chapter
      aria-labelledby={titleId}
      className="relative pt-chapter pb-[30svh] outline-none"
    >
      <ChapterOpening chapter={chapter} titleId={titleId} />
    </section>
  )
}
