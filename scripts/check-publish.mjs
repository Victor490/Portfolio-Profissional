/**
 * Trava de publicação. Falha (exit 1) enquanto houver conteúdo a confirmar.
 *
 *   npm run check:publish
 *
 * 1. Lista explícita: src/content/pending.ts (remova o item ao confirmar).
 * 2. Verificações automáticas, que não dependem de lembrar de atualizar a lista.
 *
 * Importa os módulos de conteúdo diretamente (Node lê TypeScript sem build; eles só
 * têm imports de tipo).
 */
import { pending } from '../src/content/pending.ts'
import { profile } from '../src/content/profile.ts'
import { business } from '../src/content/business.ts'
import { contact } from '../src/content/contact.ts'

const problems = pending.map((p) => `${p.field}: ${p.note}`)

if (!/^https:\/\/[^/]+$/.test(profile.url)) {
  problems.push('profile.url: domínio ausente ou inválido (use https://dominio, sem barra final).')
}
if (!profile.portrait.src)
  problems.push('profile.portrait: retrato principal ainda é o placeholder.')
const channels = [contact.email, contact.linkedin, contact.github, contact.instagram].filter(
  Boolean,
)
if (channels.length === 0) problems.push('contact: nenhum canal de contato configurado.')
if (business.url && !/^https:\/\//.test(business.url)) problems.push('business.url: use https://')

// Sem duplicatas (a lista e a verificação automática podem apontar a mesma coisa)
const unique = [...new Set(problems)]

if (unique.length > 0) {
  console.error(`Publicação bloqueada: ${unique.length} item(ns) a confirmar.\n`)
  for (const item of unique) console.error(`  - ${item}`)
  process.exit(1)
}
console.log('Conteúdo confirmado. Nenhuma pendência para publicação.')
