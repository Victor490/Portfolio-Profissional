import { useCallback, useEffect, useRef, useState } from 'react'
import { site } from '@/content/site'
import { ChapterOpening } from '@/components/layout/ChapterOpening'
import { CaseStudyDialog } from './CaseStudyDialog'
import { ProjectItem } from './ProjectItem'
import { ProjectPreview } from './ProjectPreview'
import { caseHash, hasCaseStudy } from './projectDetails'
import { useProjetosMotion } from './useProjetosMotion'
import './projetos.css'

/**
 * Capítulo 04 — Projetos selecionados.
 * Galeria editorial alternada; cada projeto com estudo de caso abre um painel
 * (link direto: #projeto-<slug>).
 */
export function Projetos() {
  const ref = useRef<HTMLElement>(null)
  const chapter = site.chapters[3]
  const { projects } = site
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const [shownSlug, setShownSlug] = useState<string | null>(null)
  const returnTo = useRef<HTMLElement | null>(null)
  const listRef = useRef<HTMLOListElement>(null)
  useProjetosMotion(ref)

  const open = useCallback((slug: string, opener?: HTMLElement) => {
    // O Safari não foca botões no clique: o botão de origem vem explícito
    returnTo.current = opener ?? (document.activeElement as HTMLElement | null)
    setShownSlug(slug)
    setOpenSlug(slug)
    history.replaceState(null, '', `#${caseHash(slug)}`)
  }, [])

  const close = useCallback(() => setOpenSlug(null), [])

  const closed = useCallback(() => {
    history.replaceState(null, '', '#projetos')
    returnTo.current?.focus()
    return true
  }, [])

  // Link direto para um estudo de caso
  useEffect(() => {
    const fromHash = () => {
      const slug = location.hash.replace(/^#projeto-/, '')
      if (slug === location.hash) return
      const project = projects.find((p) => p.slug === slug)
      if (project && hasCaseStudy(project)) {
        setShownSlug(slug)
        setOpenSlug(slug)
      }
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [projects])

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

      <ol ref={listRef} className="project-list mt-chapter flex flex-col">
        {projects.map((project, i) => (
          <li key={project.slug}>
            <ProjectItem project={project} index={i} total={projects.length} onOpen={open} />
          </li>
        ))}
      </ol>

      <ProjectPreview projects={projects} listRef={listRef} />

      <CaseStudyDialog
        project={projects.find((p) => p.slug === shownSlug)}
        open={openSlug !== null}
        onClose={close}
        onClosed={closed}
      />
    </section>
  )
}
