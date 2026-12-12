import type { Chapter } from '@/types/content'

/** Os sete capítulos, na ordem da página. O id é a âncora (#id). */
export const chapters = [
  { id: 'inicio', number: '01', title: 'Início', available: true },
  { id: 'apresentacao', number: '02', title: 'Apresentação', available: true },
  { id: 'trajetoria', number: '03', title: 'Trajetória', available: true },
  { id: 'projetos', number: '04', title: 'Projetos', available: true },
  { id: 'empreendedorismo', number: '05', title: 'Empreendedorismo', available: true },
  { id: 'competencias', number: '06', title: 'Competências', available: true },
  { id: 'contato', number: '07', title: 'Contato', available: true },
] satisfies Chapter[]
