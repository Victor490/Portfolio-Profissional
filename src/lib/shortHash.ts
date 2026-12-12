/**
 * Hash curto determinístico (FNV-1a em 32 bits → 7 hex) derivado do slug.
 * É ornamento: não representa nenhum repositório real, só dá ao índice a
 * gramática de um `git log`.
 */
export function shortHash(slug: string): string {
  let h = 0x811c9dc5
  for (const ch of slug) {
    h ^= ch.charCodeAt(0)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7)
}
