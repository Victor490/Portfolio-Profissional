import type { Contact } from '@/types/content'

/**
 * Capítulo 06 — Contato. Cada canal só aparece quando preenchido: nada de link vazio,
 * fictício ou quebrado. O currículo deve ficar em /public/cv/ (ex.: '/cv/victor-gabriel.pdf').
 */
/* ------------------------------------------------------------------ */
/* Edite aqui. Vazio = o canal não aparece no site.                     */
/* ------------------------------------------------------------------ */

/** E-mail profissional (vira link mailto:). Ex.: 'contato@victorgabriell.dev.br' */
export const CONTACT_EMAIL = 'vitorgtsantos@hotmail.com'

/** WhatsApp: só dígitos, com DDI e DDD. Ex.: '5551999999999' */
export const WHATSAPP_NUMBER = '5551992311127'

/** Mensagem que já chega escrita no WhatsApp */
export const WHATSAPP_MESSAGE = 'Olá, Victor! Vi seu portfólio e gostaria de conversar.'

export const contact = {
  statement: { lead: 'Grandes soluções começam com uma', key: 'conversa.' },
  terminal: { prompt: 'victor@portoalegre:~$', command: 'contato' },
  email: CONTACT_EMAIL,
  whatsapp: { number: WHATSAPP_NUMBER, message: WHATSAPP_MESSAGE },
  linkedin: 'https://www.linkedin.com/in/victor-gabriel-8939401b3/',
  // Conta verificada: é a dona dos repositórios do Victor (gh auth, 12/12/2026)
  github: 'https://github.com/Victor490',
  instagram: '',
  // O link aparece sozinho quando o arquivo existir em public/cv.pdf (TODO: enviar o PDF)
  resume: '/cv.pdf',
} satisfies Contact
