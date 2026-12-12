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

## Para manter

- `npm run build` mostra o tamanho de cada arquivo: o `index-*.js` deve continuar ≤ 150 kB gzip.
- Nunca importe `gsap` estaticamente num componente (use `useDeferredGsap`).
- Imagens de projetos: AVIF/WebP com `width` e `height`; elas já carregam com `loading="lazy"`.
- Depois de mudanças grandes, rode `node scripts/perf.mjs` e compare com esta tabela.
