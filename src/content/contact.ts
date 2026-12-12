import type { Contact } from '@/types/content'

/**
 * Capítulo 07 — Contato. Cada canal só aparece quando preenchido: nada de link vazio,
 * fictício ou quebrado. O currículo deve ficar em /public/cv/ (ex.: '/cv/victor-gabriel.pdf').
 */
export const contact = {
  statement: { lead: 'Grandes soluções começam com uma', key: 'conversa.' },
  terminal: { prompt: 'victor@portoalegre:~$', command: 'contato' },
  email: '',
  linkedin: '',
  github: '',
  instagram: '',
  resume: '',
} satisfies Contact
