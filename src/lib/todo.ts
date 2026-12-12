/**
 * Placeholders de conteúdo: um texto que começa com "TODO" marca uma informação a
 * preencher. Em desenvolvimento ele aparece (para ser visto e trocado); em produção
 * some, porque nada pendente fica visível ao visitante. `npm run check:publish` lista
 * todos os TODOs de src/content.
 */
export const isTodo = (value?: string): boolean => Boolean(value?.trimStart().startsWith('TODO'))

/** O valor, se puder aparecer neste build; senão, undefined. */
export function shown(value?: string): string | undefined {
  if (!value) return undefined
  return isTodo(value) && !import.meta.env.DEV ? undefined : value
}
