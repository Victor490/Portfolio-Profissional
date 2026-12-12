/**
 * Realce de sintaxe mínimo para os trechos de exemplo (COBOL e Java).
 * Não é um parser: separa palavras-chave, tipos, números, textos e pontuação,
 * o suficiente para a leitura ficar parecida com a de um editor.
 */
export type TokenKind = 'kw' | 'type' | 'num' | 'str' | 'punct' | 'id' | 'space'
export type Token = { kind: TokenKind; text: string }
export type Syntax = 'cobol' | 'java'

const KEYWORDS: Record<Syntax, Set<string>> = {
  cobol: new Set(
    'MOVE TO PERFORM VARYING FROM BY UNTIL ADD END-PERFORM IF END-IF ELSE COMPUTE MULTIPLY DIVIDE SUBTRACT GIVING DISPLAY ZERO ZEROS SPACES'.split(
      ' ',
    ),
  ),
  java: new Set(
    'if else return for while new class public private static final void int long boolean var'.split(
      ' ',
    ),
  ),
}

// COBOL aceita hífen dentro de nomes (WS-TOTAL); Java não
const IDENT: Record<Syntax, string> = {
  cobol: '[A-Za-z][\\w-]*',
  java: '[A-Za-z_$][\\w$]*',
}

export function tokenize(line: string, syntax: Syntax): Token[] {
  const pattern = new RegExp(
    `(\\s+)|("[^"]*"|'[^']*')|(\\b\\d+(?:\\.\\d+)?\\b)|(${IDENT[syntax]})|([^\\s])`,
    'g',
  )
  const tokens: Token[] = []
  for (const m of line.matchAll(pattern)) {
    const [text, space, str, num, ident] = m
    if (space) tokens.push({ kind: 'space', text })
    else if (str) tokens.push({ kind: 'str', text })
    else if (num) tokens.push({ kind: 'num', text })
    else if (ident) {
      const kw = KEYWORDS[syntax].has(syntax === 'cobol' ? ident.toUpperCase() : ident)
      const type = syntax === 'java' && /^[A-Z]/.test(ident)
      tokens.push({ kind: kw ? 'kw' : type ? 'type' : 'id', text })
    } else tokens.push({ kind: 'punct', text })
  }
  return tokens
}
