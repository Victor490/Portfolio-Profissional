/**
 * Trava de publicação: falha enquanto `site.pending` tiver itens.
 *
 *   npm run check:publish
 *
 * Rode antes de qualquer deploy. Os itens só saem da lista depois que o Victor
 * confirmar o conteúdo correspondente.
 */
import { site } from '../src/content/site.ts'

if (site.pending.length > 0) {
  console.error(`Publicação bloqueada: ${site.pending.length} item(ns) a confirmar.\n`)
  for (const item of site.pending) console.error(`  - ${item.field}: ${item.note}`)
  process.exit(1)
}
console.log('Conteúdo confirmado. Nenhuma pendência para publicação.')
