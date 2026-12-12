/**
 * Trava de publicação.
 *
 *   npm run check:publish
 *
 * Falha (exit 1) quando falta algo obrigatório:
 * 1. itens de src/content/pending.ts com `required: true`;
 * 2. verificações automáticas: domínio, retrato, ao menos um canal de contato, URLs https.
 * Itens opcionais de pending.ts não bloqueiam: a informação fica fora do site e o
 * check só os lista como aviso.
 *
 * Importa os módulos de conteúdo diretamente (Node lê TypeScript sem build; eles só
 * têm imports de tipo).
 */
import { pending } from '../src/content/pending.ts'
import { profile } from '../src/content/profile.ts'
import { business } from '../src/content/business.ts'
import { contact } from '../src/content/contact.ts'
import { projects } from '../src/content/projects.ts'
import { existsSync, readdirSync, readFileSync } from 'node:fs'

const problems = pending.filter((p) => p.required).map((p) => `${p.field}: ${p.note}`)
const optional = pending.filter((p) => !p.required).map((p) => `${p.field}: ${p.note}`)

// Placeholders "TODO" no conteúdo: somem em produção (lib/todo.ts), mas ficam listados
const todos = []
for (const file of readdirSync('src/content')) {
  readFileSync(`src/content/${file}`, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (/TODO/.test(line) && !/^\s*\*|note:/.test(line))
        todos.push(`src/content/${file}:${i + 1}  ${line.trim().slice(0, 110)}`)
    })
}

if (!/^https:\/\/[^/]+$/.test(profile.url)) {
  problems.push('profile.url: domínio ausente ou inválido (use https://dominio, sem barra final).')
}
if (!profile.portrait.src)
  problems.push('profile.portrait: retrato principal ainda é o placeholder.')
const channels = [
  contact.email,
  contact.whatsapp.number,
  contact.linkedin,
  contact.github,
  contact.instagram,
].filter(Boolean)
if (channels.length === 0) problems.push('contact: nenhum canal de contato configurado.')
if (business.url && !/^https:\/\//.test(business.url)) problems.push('business.url: use https://')
for (const [name, value] of Object.entries(contact)) {
  if (typeof value === 'string' && /^http/.test(value) && !value.startsWith('https://'))
    problems.push(`contact.${name}: use https://`)
}

// Imagem de projeto publicada exige texto alternativo de verdade
for (const p of projects) {
  if (existsSync(`public/projects/${p.slug}.webp`) && (!p.imageAlt || /TODO/.test(p.imageAlt)))
    problems.push(`projects.${p.slug}: descreva a imagem em imageAlt (src/content/projects.ts).`)
}

// Sem duplicatas (a lista e a verificação automática podem apontar a mesma coisa)
const unique = [...new Set(problems)]

if (unique.length > 0) {
  console.error(`Publicação bloqueada: ${unique.length} item(ns) a confirmar.\n`)
  for (const item of unique) console.error(`  - ${item}`)
  process.exit(1)
}
if (todos.length > 0) {
  console.log(`TODOs no conteúdo (ocultos em produção): ${todos.length}\n`)
  for (const item of todos) console.log(`  - ${item}`)
  console.log('')
}
if (optional.length > 0) {
  console.log(`Opcionais (omitidos da versão pública até confirmação): ${optional.length}\n`)
  for (const item of optional) console.log(`  - ${item}`)
  console.log('')
}
console.log('Conteúdo obrigatório confirmado. Publicação liberada.')
