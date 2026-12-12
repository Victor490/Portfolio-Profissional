import { useRef } from 'react'
import { site } from '@/content/site'
import { ChapterOpening } from '@/components/layout/ChapterOpening'
import { useEmpreendedorismoMotion } from './useEmpreendedorismoMotion'
import './empreendedorismo.css'

/**
 * Capítulo 05 — Empreendedorismo (Rote Solution).
 *
 * Troca de cena: o fundo passa do obsidiana ao preto puro (com bordas suaves) e o nome
 * da empresa usa o mesmo contraste de largura do nome do Victor — a empresa como parte
 * da mesma identidade, não como anúncio.
 */
export function Empreendedorismo() {
  const ref = useRef<HTMLElement>(null)
  const chapter = site.chapters[4]
  const { business } = site
  useEmpreendedorismoMotion(ref)

  if (!chapter) return null
  const titleId = `${chapter.id}-titulo`
  const [first, ...rest] = business.name.split(' ')

  return (
    <section
      ref={ref}
      id={chapter.id}
      data-chapter
      aria-labelledby={titleId}
      className="business-scene relative isolate overflow-x-clip pt-chapter pb-chapter outline-none"
    >
      <div
        aria-hidden="true"
        className="business-night pointer-events-none absolute inset-0 -z-10"
      />
      <ChapterOpening chapter={chapter} titleId={titleId} />

      <div className="mt-chapter grid-page items-end gap-y-10">
        <div className="@container col-span-4 md:col-span-8 lg:col-span-7">
          <h3 className="business-name select-none" translate="no">
            <span data-business-first className="business-word business-first block">
              {first}
            </span>
            <span className="sr-only"> </span>
            <span data-business-rest className="business-word business-rest block">
              {rest.join(' ')}
            </span>
          </h3>
        </div>
        <div className="col-span-4 md:col-span-6 lg:col-span-4 lg:col-start-9">
          <p data-business-statement className="text-title text-paper">
            {business.statement}
          </p>
          {business.role && <p className="mt-4 text-caption text-silver">{business.role}</p>}
          <p className="mt-8 max-w-[46ch] text-body text-silver">{business.intro}</p>
        </div>
      </div>

      <ul className="mt-16 grid-page gap-y-0 md:mt-24">
        {business.services.map((service) => (
          <li
            key={service.title}
            data-service
            className="relative col-span-4 py-8 md:col-span-4 lg:col-span-4"
          >
            <span
              data-service-line
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px origin-left bg-line"
            />
            <h4 className="text-title text-paper">{service.title}</h4>
            <p className="mt-3 max-w-[34ch] text-body text-silver">{service.text}</p>
          </li>
        ))}
      </ul>

      {business.url && (
        <div className="mt-12 grid-page">
          <a
            href={business.url}
            target="_blank"
            rel="noreferrer"
            className="text-link col-span-4 justify-self-start"
          >
            Conhecer a {business.name}
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      )}
    </section>
  )
}
