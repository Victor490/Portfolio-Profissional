import type { Project, ProjectStatus } from '@/types/content'

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  'no-ar': 'No ar',
  'em-desenvolvimento': 'Em desenvolvimento',
  'uso-interno': 'Uso interno',
}

/** Seções do estudo de caso que têm conteúdo (campo vazio não aparece). */
export function caseSections(p: Project): { term: string; text?: string; list?: string[] }[] {
  return [
    { term: 'Contexto', text: p.context },
    { term: 'Problema', text: p.problem },
    { term: 'Solução', text: p.solution },
    { term: 'Minha participação', text: p.role },
    { term: 'Resultados', list: p.results },
  ].filter((s) => (s.text && s.text.length > 0) || (s.list && s.list.length > 0))
}

/** Há algo além do resumo para mostrar num estudo de caso? */
export function hasCaseStudy(p: Project): boolean {
  return caseSections(p).length > 0 || (p.gallery?.length ?? 0) > 0
}

export const caseHash = (slug: string) => `projeto-${slug}`
