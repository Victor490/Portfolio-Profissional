# Desempenho

Medições locais em 12/12/2026, sobre o build de produção (`npm run build` + `vite preview`).

## Como foi medido

`node scripts/perf.mjs`: Chromium emulando um Pixel 7, **CPU 4× mais lenta** e **4G lento**
(150 ms de latência, 1,6 Mbps), cache desligado, 3 execuções, mediana. TBT = soma do que
passa de 50 ms em cada tarefa longa, do carregamento até 5 s depois.

O Lighthouse não foi rodado: exigiria baixar o pacote (o projeto não instala dependências
sem necessidade). Depois de publicar, use o PageSpeed Insights na URL pública.

## Resultado (site completo, 7 capítulos)

| Métrica                     | Resultado    | Meta           |
| --------------------------- | ------------ | -------------- |
| LCP                         | **1,50 s**   | < 2,0 s        |
| FCP                         | 1,50 s       |                |
| CLS                         | **0,000**    | < 0,05         |
| TBT                         | **13–14 ms** | baixo          |
| Transferido no carregamento | 228 kB       |                |
| JS inicial (gzip)           | **86,6 kB**  | ≤ 150 kB       |
| CSS (gzip)                  | 10,4 kB      |                |
| GSAP (sob demanda)          | 44,7 kB      | fora do início |
| Lenis (só desktop)          | 6,2 kB       | fora do início |

O LCP é o nome no Hero (texto, com a fonte pré-carregada). Não há imagem no caminho crítico.

## Histórico do TBT

| Momento                        | TBT    | Causa / correção                                                                                                                                                      |
| ------------------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Etapa 2 (Hero + capítulo 02)   | 92 ms  | `Intl.DateTimeFormat` com fuso (~60 ms) → deslocamento UTC fixo; avaliação do GSAP e montagem das animações separadas em tarefas; refresh das fontes só se necessário |
| Depois da correção             | 33 ms  |                                                                                                                                                                       |
| Site completo (7 capítulos)    | 150 ms | Uma tarefa de 205 ms, 162 ms dela em **Layout** da página inteira                                                                                                     |
| Com `content-visibility: auto` | 13 ms  | Capítulos fora da tela não fazem layout; cada um é medido uma vez em tempo ocioso (`src/lib/chapterLayout.ts`), e saltos longos medem antes de rolar                  |

## Camada de movimento "tech" (12/12/2026)

Scramble no hero e no header, frase que acende, grafo de commits, COBOL→Java, odômetro,
tags digitadas, preview no cursor, marquee, terminal, links magnéticos, grão e grade de pontos.

Medido no mesmo dia e na mesma máquina, alternando o commit anterior e o novo (o computador
estava mais lento que nas medições acima, então compare os pares, não com a tabela):

| Versão                    | LCP / FCP   | TBT      | CLS   | Transferido | JS inicial (gzip) |
| ------------------------- | ----------- | -------- | ----- | ----------- | ----------------- |
| Antes (7765735)           | 1,54 s      | 45–59 ms | 0,000 | 228 kB      | 86,6 kB           |
| Com a camada de movimento | 1,63–1,66 s | 60–73 ms | 0,000 | 241 kB      | 91,1 kB           |

Custo: cerca de +100 ms no LCP e +15–20 ms no TBT, dentro do orçamento (LCP < 2 s).
SplitText (3,4 kB) e ScrambleText (3,7 kB) são chunks separados. Registrá-los dentro do
chunk do GSAP deixava a avaliação dele bem mais longa. O scramble do hero desenha sobre uma
cópia invisível do texto final; sem isso, a troca de caracteres mudava a quebra de linha
(CLS 0,019).

## Fotos definitivas (12/12/2026)

Com o retrato real, o LCP passa a ser a imagem do hero (AVIF de ~20 kB no celular):
LCP 1,77 s, CLS 0, 280 kB transferidos. Um `<link rel="preload">` do retrato foi testado e
descartado: o LCP não mudou e o FCP piorou (1,65 → 1,77 s), porque a foto passava a disputar
a banda com a fonte e o JS. A imagem já usa `fetchpriority="high"`.

## Para manter

- `npm run build` mostra o tamanho de cada arquivo: o `index-*.js` deve continuar ≤ 150 kB gzip.
- Nunca importe `gsap` estaticamente num componente (use `useDeferredGsap`).
- Imagens de projetos: AVIF/WebP com `width` e `height`; elas já carregam com `loading="lazy"`.
- Depois de mudanças grandes, rode `node scripts/perf.mjs` e compare com esta tabela.
