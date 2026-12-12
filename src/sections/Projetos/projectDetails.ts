import type { DetailSection, Project, ProjectStatus } from '@/types/content'

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  'em-producao': 'Em produção',
  concluido: 'Concluído',
  'em-desenvolvimento': 'Em desenvolvimento',
  'em-validacao': 'Em validação',
}

/** Partes dos detalhes técnicos que têm conteúdo (campo vazio não aparece). */
export function technicalSections(p: Project): DetailSection[] {
  return [
    { term: 'Objetivo', text: p.objective },
    { term: 'Contexto', text: p.context },
    { term: 'Problema', text: p.problem },
    { term: 'Solução', text: p.solution },
    { term: 'Minha participação', text: p.role },
    ...(p.sections ?? []),
    { term: 'Resultados', list: p.results },
  ].filter((s) => (s.text && s.text.length > 0) || (s.list && s.list.length > 0))
}

/** Há detalhes técnicos para expandir? */
export function hasDetails(p: Project): boolean {
  return technicalSections(p).length > 0
}

/** Âncora do projeto (link direto: /#projeto-<slug>, abre os detalhes) */
export const projectAnchor = (slug: string) => `projeto-${slug}`
