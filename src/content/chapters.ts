import type { Chapter } from '@/types/content'

/**
 * Os seis capítulos, na ordem da página. O id é a âncora (#id); as seções se acham
 * pelo id, então reordenar aqui e em app/App.tsx basta.
 * Ordem (Victor, 12/12/2026): projetos antes da trajetória.
 */
export const chapters = [
  { id: 'inicio', number: '01', title: 'Introdução', available: true },
  { id: 'sobre', number: '02', title: 'Sobre mim', available: true },
  { id: 'projetos', number: '03', title: 'Projetos selecionados', available: true },
  { id: 'trajetoria', number: '04', title: 'Trajetória profissional', available: true },
  { id: 'stack', number: '05', title: 'Stack tecnológica', available: true },
  { id: 'contato', number: '06', title: 'Contato', available: true },
] satisfies Chapter[]
