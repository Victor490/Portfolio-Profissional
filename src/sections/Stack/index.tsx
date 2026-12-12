import { useRef } from 'react'
import { site } from '@/content/site'
import { ChapterOpening } from '@/components/layout/ChapterOpening'
import { TechMarquee } from '@/components/motion/TechMarquee'
import { useStackMotion } from './useStackMotion'
import './stack.css'

/* Toda a stack numa faixa, sem repetição: derivada das categorias, nada escrito à mão */
const ALL = Array.from(new Set(site.stack.categories.flatMap((c) => c.items)))

/**
 * Capítulo 05 — Stack tecnológica. Seis áreas em linhas editoriais: a área à esquerda,
 * as tecnologias em tipo grande à direita. Sem barras de nível, sem cartões, sem ícones.
 */
export function Stack() {
  const ref = useRef<HTMLElement>(null)
  const chapter = site.chapters.find((c) => c.id === 'stack')
  useStackMotion(ref)

  if (!chapter) return null
  const titleId = `${chapter.id}-titulo`

  return (
    <section
      ref={ref}
      id={chapter.id}
      data-chapter
      aria-labelledby={titleId}
      className="relative pt-chapter pb-chapter outline-none"
    >
      <ChapterOpening chapter={chapter} titleId={titleId} />

      <div className="mt-10 grid-page md:mt-14">
        <p className="col-span-4 text-lead text-silver md:col-span-6 md:col-start-3 lg:col-span-5 lg:col-start-3">
          {site.stack.lead}
        </p>
      </div>

      <TechMarquee items={ALL} className="mt-12 md:mt-16" />

      <div className="mt-12 md:mt-16">
        {site.stack.categories.map((category) => (
          <div
            key={category.id}
            data-stack-row
            className="stack-row relative grid-page gap-y-4 py-8 md:py-10"
          >
            <span aria-hidden="true" data-stack-rule className="stack-rule" />
            <h3
              lang="en"
              className="col-span-4 text-body font-semibold text-silver md:col-span-3 lg:col-span-2"
            >
              {category.title}
            </h3>
            <ul className="stack-items col-span-4 md:col-span-5 lg:col-span-10 lg:col-start-3">
              {category.items.map((item) => (
                <li key={item} data-stack-item>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
