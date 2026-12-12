import type { Contact } from '@/types/content'

/**
 * Capítulo 06 — Contato. Cada canal só aparece quando preenchido: nada de link vazio,
 * fictício ou quebrado. O currículo deve ficar em /public/cv/ (ex.: '/cv/victor-gabriel.pdf').
 */
export const contact = {
  statement: { lead: 'Grandes soluções começam com uma', key: 'conversa.' },
  terminal: { prompt: 'victor@portoalegre:~$', command: 'contato' },
  email: '',
  linkedin: 'https://www.linkedin.com/in/victor-gabriel-8939401b3/',
  // Conta verificada: é a dona dos repositórios do Victor (gh auth, 12/12/2026)
  github: 'https://github.com/Victor490',
  instagram: '',
  resume: '',
} satisfies Contact
