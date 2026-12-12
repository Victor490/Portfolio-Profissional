import type { Chapter } from '@/types/content'

/** Os seis capítulos, na ordem da página. O id é a âncora (#id). */
export const chapters = [
  { id: 'inicio', number: '01', title: 'Introdução', available: true },
  { id: 'sobre', number: '02', title: 'Sobre mim', available: true },
  { id: 'trajetoria', number: '03', title: 'Trajetória profissional', available: true },
  { id: 'projetos', number: '04', title: 'Projetos selecionados', available: true },
  { id: 'stack', number: '05', title: 'Stack tecnológica', available: true },
  { id: 'contato', number: '06', title: 'Contato', available: true },
] satisfies Chapter[]
