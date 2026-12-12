import { useRef } from 'react'
import type { Project } from '@/types/content'
import { MenuButton } from '@/components/layout/MenuButton'
import { useAnimatedDialog } from '@/hooks/useAnimatedDialog'
import { ProjectCover } from './ProjectCover'
import { caseSections, STATUS_LABEL } from './projectDetails'

type Props = {
  project: Project | undefined
  open: boolean
  onClose: () => void
  onClosed: () => boolean | void
}

const CLOSE_MS = 420

/**
 * Estudo de caso em painel lateral (tela cheia no celular), sobre <dialog> nativo.
 * Escolhido em vez de páginas individuais: mantém a narrativa contínua, não exige
 * roteador nem pré-renderização, e cada estudo tem link direto (#projeto-<slug>).
 */
export function CaseStudyDialog({ project, open, onClose, onClosed }: Props) {
  const panelRef = useRef<HTMLDivElement>(null)
  const { dialogRef, phase } = useAnimatedDialog({
    open,
    onClose,
    closeMs: CLOSE_MS,
    initialFocusRef: panelRef,
    onClosed,
  })
  const titleId = 'estudo-de-caso-titulo'

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      data-phase={phase}
      onClick={(event) => {
        // Clique fora do painel (no fundo) fecha
        if (event.target === event.currentTarget) onClose()
      }}
      className="case-dialog m-0 h-dvh max-h-none w-full max-w-none overscroll-contain bg-transparent p-0 text-paper backdrop:bg-transparent"
    >
      <div
        aria-hidden="true"
        className="case-backdrop pointer-events-none fixed inset-0 bg-black/70"
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className="case-panel relative ml-auto flex h-full w-full flex-col overflow-y-auto bg-obsidian outline-none md:w-[min(56rem,88vw)] md:border-l md:border-line"
      >
        {project && (
          <>
            <div className="sticky top-0 z-10 box-content flex h-header shrink-0 items-center justify-between bg-obsidian/90 px-margin pt-[env(safe-area-inset-top)] md:px-12">
              <p className="text-caption text-silver">{project.kind}</p>
              <MenuButton label="Fechar" variant="close" onClick={onClose} />
            </div>

            <div className="px-margin pb-[max(4rem,env(safe-area-inset-bottom))] md:px-12">
              <h2
                id={titleId}
                className="case-title mt-6 text-chapter font-extrabold text-paper md:mt-10"
              >
                {project.title}
              </h2>
              <p className="mt-6 max-w-[44ch] text-lead text-paper">{project.summary}</p>
              {project.status && (
                <p className="mt-4 text-caption text-silver">{STATUS_LABEL[project.status]}</p>
              )}

              {/* Só com captura real: no estudo de caso, um placeholder não acrescenta nada */}
              {project.cover && !project.confidential && (
                <ProjectCover project={project} className="mt-10" />
              )}

              <dl className="mt-12 flex flex-col">
                {caseSections(project).map((s) => (
                  <div
                    key={s.term}
                    className="grid gap-2 border-t border-line py-6 md:grid-cols-[12rem_1fr] md:gap-8"
                  >
                    <dt className="text-caption text-silver">{s.term}</dt>
                    <dd className="max-w-[60ch] text-body text-paper">
                      {s.text}
                      {s.list && (
                        <ul className="flex flex-col gap-2">
                          {s.list.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      )}
                    </dd>
                  </div>
                ))}
                {project.stack.length > 0 && (
                  <div className="grid gap-2 border-t border-line py-6 md:grid-cols-[12rem_1fr] md:gap-8">
                    <dt className="text-caption text-silver">Tecnologias</dt>
                    <dd className="text-body text-paper">{project.stack.join(', ')}</dd>
                  </div>
                )}
              </dl>

              {!project.confidential && project.gallery && project.gallery.length > 0 && (
                <div className="mt-8 flex flex-col gap-6">
                  {project.gallery.map((shot) => (
                    <picture key={shot.src.fallback}>
                      {shot.src.avif && <source srcSet={shot.src.avif} type="image/avif" />}
                      {shot.src.webp && <source srcSet={shot.src.webp} type="image/webp" />}
                      <img
                        src={shot.src.fallback}
                        width={shot.width}
                        height={shot.height}
                        alt={shot.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full bg-graphite"
                      />
                    </picture>
                  ))}
                </div>
              )}

              {!project.confidential && (project.links?.live || project.links?.repo) && (
                <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-8">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      Visitar site<span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  )}
                  {project.links.repo && (
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      Ver código<span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </dialog>
  )
}
