# Victor Gabriel — Portfólio

Portfólio pessoal premium da marca **Victor Gabriel** (Engenheiro de Software & Empreendedor, Porto Alegre).
O tráfego vem principalmente do **link na bio do Instagram**: a primeira visita quase sempre
acontece num celular, pelo navegador interno do app, muitas vezes em 4G. Tudo deve partir daí.

## Estado do projeto e modo de trabalho

- Direção artística **aprovada**: A — Monólito (Archivo variável + acento Tungstênio `#F2B544`).
  Referência: `docs/direcao-artistica.md` e https://claude.ai/artifact/F2EbaT3a6c6WNQQpcBE4HR
- **Autonomia de desenvolvimento (desde 12/12/2026).** O Victor delegou a construção completa do
  portfólio (capítulos 01 a 06, SEO, testes e refinamento visual). Não há mais aprovação por
  capítulo: decisões de design dentro da identidade Monólito, refatorações, testes e commits locais
  podem ser feitos sem perguntar. A aprovação final é dele, depois de ver o site completo.
- Continua proibido sem autorização explícita: publicar (Vercel ou qualquer serviço externo),
  instalar dependências desnecessárias, usar serviços pagos, alterar outros projetos da máquina
  (ler para levantar fatos é permitido) e inventar informações.
- **Fatos.** Não invente cargos, datas, métricas, resultados, clientes ou links. Lacuna de
  conteúdo vira estrutura configurável + item em `site.pending`. `npm run check:publish` falha
  enquanto houver pendências: rode antes de qualquer deploy.
- **Nada pendente fica visível ao visitante.** Campos vazios não renderizam; links não
  configurados ficam ocultos; legendas de placeholder aparecem só em `import.meta.env.DEV`.
- Conteúdo: `src/content/` (um arquivo por assunto). Mapa de onde alterar cada informação:
  `docs/conteudo.md`. Publicação: `docs/publicacao.md`.
- Fotos: placeholders neutros até o Victor enviar as definitivas. Nunca use fotos de outras
  pessoas nem screenshots fictícios de projetos.
- Validação visual: `node scripts/shoot.mjs [url] [pasta]` (iPhone, Android, tablet e desktop,
  com e sem movimento reduzido). Desempenho: `node scripts/perf.mjs` sobre o `vite preview`.
  Capturas: `docs/capturas/<etapa>/`.
- O projeto antigo em `~/Portfolio-Profissional` é só referência de conteúdo. Não copie
  componentes nem estilos de lá.

## Stack

| Área      | Escolha                                                                        |
| --------- | ------------------------------------------------------------------------------ |
| Build     | Vite 8 + `@vitejs/plugin-react`                                                |
| UI        | React 19, TypeScript 7 (`strict`, `noUncheckedIndexedAccess`)                  |
| Estilo    | Tailwind CSS v4 (CSS-first, tokens em `@theme`)                                |
| Animação  | GSAP 3 (scroll e timelines, sob demanda), Motion (layout/gestos, `LazyMotion`) |
| Scroll    | Lenis, só com ponteiro preciso; sincronizado ao ticker do GSAP                 |
| Qualidade | oxlint, Prettier + plugin Tailwind                                             |
| Testes    | Playwright (E2E e regressão visual)                                            |
| Deploy    | Vercel (`vercel.json`)                                                         |

Para adicionar uma dependência é preciso justificativa (peso em kB gzip × benefício). Ficam fora,
salvo aprovação: bibliotecas de componentes prontas (shadcn, MUI, Chakra), jQuery, moment, lodash
inteiro e kits de ícones genéricos completos. Three.js / R3F só entram se o conceito aprovado
pedir 3D, e sempre com lazy-load.

## Comandos

```bash
npm run dev          # servidor local
npm run build        # typecheck + build de produção
npm run preview      # serve o build
npm run check        # typecheck + lint + format:check (rode antes de concluir qualquer tarefa)
npm run format       # Prettier
npm run test:e2e     # Playwright (iPhone, Android, tablet, desktop)
npm run test:visual  # só os testes marcados com @visual
```

## Arquitetura

```
src/
  app/            App raiz e providers globais (scroll, futuramente rotas)
  sections/       Seções da página (Hero, Sobre, Projetos...). Uma pasta por seção.
  components/
    ui/           Primitivos visuais reutilizáveis (Button, Link, Tag...)
    layout/       Estrutura (Header, Footer, Container, Grid)
    motion/       Componentes de animação reutilizáveis (Reveal, SplitText, Marquee...)
  content/        Todo o texto e os dados do site, um arquivo por assunto (site.ts agrega).
  hooks/          Hooks genéricos (useMediaQuery, usePrefersReducedMotion...)
  lib/            Utilitários e libs sob demanda (loadGsap.ts, gsap.ts, motion.ts, cn.ts)
  styles/         globals.css com os tokens do Tailwind (@theme)
  types/          Tipos compartilhados
  assets/         Fontes e imagens processadas pelo Vite
public/           Arquivos servidos como estão (og, favicon, mídia de projetos)
tests/e2e/        Specs do Playwright
```

Regras:

- Importe sempre com o alias `@/` e nunca com caminhos relativos que sobem mais de um nível.
- Uma seção fica em `sections/<Nome>/` e contém `index.tsx` e, se precisar,
  `use<Nome>Animation.ts`. Ela consome conteúdo de `@/content` e nunca tem texto fixo no código.
- Componentes são funções nomeadas com export nomeado. Export default não é usado.
- Um componente tem uma responsabilidade. Acima de ~150 linhas, divida.
- Props são tipadas com `type`, sem `any`. Use `satisfies` para dados estáticos.
- O estado deve ficar o mais local possível. Não há store global até que surja um caso real.

## Diretrizes visuais

**Objetivo:** que pareça feito à mão por um estúdio, não gerado. Cada decisão precisa ter um
motivo que se possa explicar.

Proibido, por ser a assinatura de "site feito por IA":

- Gradientes roxo/azul/rosa, blobs desfocados, glassmorphism genérico e fundo com "aurora".
- Inter, Roboto, Poppins ou Montserrat como fonte de display.
- Cards com borda arredondada + sombra suave repetidos em grade de 3 colunas.
- Hero centralizado no padrão "Olá, eu sou X 👋" + subtítulo + dois botões.
- Emojis como ícones e ícones decorativos sem função.
- Textos de marketing vazios ("soluções inovadoras", "transformando o futuro"). Escreva texto
  concreto, específico e curto.
- Animação em tudo ao mesmo tempo, fade-up idêntico em todos os elementos e parallax sem propósito.

Buscar:

- Uma tipografia de display com personalidade, usada em escala grande (o tipo como imagem).
- Grid editorial com assimetria intencional, alinhamentos rigorosos e muito espaço negativo.
- Paleta restrita: uma base, um contraste e **um** acento usado com parcimônia.
- Detalhes autorais com função: linhas finas, legendas factuais, micro-interações no cursor e no
  toque. Numeração só onde o conteúdo é de fato uma sequência (capítulos, trajetória). Evite
  rótulos em caixa alta e uma palavra colorida no título.
- **Camada "tech" (pedida pelo Victor em 12/12/2026).** A fonte mono (`--font-mono`, a do
  sistema, sem download) é usada só onde o conteúdo imita uma ferramenta: linha de
  terminal no contato, hashes do grafo de commits, tags de stack e o caminho no preview
  de projeto. Nada de blocos de código no site (decisão do Victor). Não a espalhe por legendas comuns. Grão e
  grade de pontos são estáticos ou movidos só por `transform`.
- Hierarquia clara: cada tela tem um único ponto focal.

Os tokens ficam em `src/styles/globals.css` (`@theme`). Nunca use valores mágicos nos
componentes (`text-[#ff5500]`, `mt-[37px]`). Se um valor faltar, crie o token. Os tokens são os
**definitivos** da direção Monólito (paleta obsidian/graphite/line/silver/paper/tungsten).
A assinatura tipográfica é o eixo de largura da Archivo (`wdth-*`, `--wdth`): "Victor"
900/125 e "Gabriel" 300/62.

## Diretrizes de movimento

- O movimento deve comunicar hierarquia, continuidade e resposta, e não servir só de enfeite.
  Toda animação precisa responder à pergunta "o que ela comunica?".
- Duração e easing vêm de tokens (`--ease-out-expo`, `--ease-in-out-quart`) e dos defaults do
  GSAP em `lib/gsap.ts`.
- Use **GSAP** para scroll (ScrollTrigger), timelines coreografadas e SplitText. Use **Motion**
  para estados de UI, layout, gestos e presença (montar/desmontar). Não misture os dois no mesmo
  elemento.
- **Carregamento sob demanda (obrigatório).** O bundle inicial tem só React + app (~70 kB gzip).
  - GSAP: nunca importe `gsap` ou `@/lib/gsap` estaticamente num componente. Use o hook
    `useDeferredGsap(scopeRef, ({ gsap, ScrollTrigger }, el) => { … })`, que carrega o chunk,
    cria um `gsap.context` limitado ao escopo, reverte no unmount e não roda com movimento
    reduzido. Fora de componentes, use `loadGsap()`.
  - Motion: só `LazyMotion` + `m.*` com `features={loadMotionFeatures}` (`@/lib/motion`). O
    componente `motion.*` completo é proibido.
  - Lenis: o provider já carrega apenas com `(pointer: fine)` e sem movimento reduzido.
  - A animação de abertura do hero é feita em CSS (keyframes), para não depender de JS no LCP.
  - SplitText e ScrambleText ficam em chunks próprios (`loadSplitText`, `loadScrambleText`
    em `lib/loadGsap.ts`). Para SplitText num hook, use `useDeferredGsap(…, { splitText: true })`.
    Não registre plugins em `lib/gsap.ts`: isso alonga a avaliação do chunk no celular.
  - Componentes de movimento reutilizáveis ficam em `components/motion/` (ScrambleText,
    ScrollLitText, TechShift, TechMarquee, TerminalPrompt, Magnetic, Odometer, DotGrid).
- O conteúdo nunca nasce invisível esperando o JS. O estado inicial do CSS é o estado final; a
  animação parte dele (`gsap.from`), e sem JS tudo continua legível.
- Capítulos (desde 12/12/2026): 01 Introdução, 02 Sobre mim, 03 Projetos selecionados,
  04 Trajetória profissional, 05 Stack tecnológica, 06 Contato (seções acham o capítulo
  pelo id). Projetos num índice único, entregas primeiro; detalhes técnicos em `<details>`
  nativo; status: em produção, concluído, em desenvolvimento, em validação (o marcador muda
  de forma, não só de cor). Stack só com ferramentas, sem barras de nível.
- Placeholders: texto que começa com `TODO` aparece só em desenvolvimento (`lib/todo.ts`);
  `npm run check:publish` lista todos. Imagens de projeto: `public/projects/<slug>.webp`,
  detectadas no build (`__PROJECT_IMAGES__`); currículo: `public/cv.pdf` (`__HAS_CV__`).
- Fixações (sempre `position: sticky`, nunca `pin` do ScrollTrigger): o período da trajetória
  e, dentro da cena do Banrisul, o COBOL → Java tipográfico (TechShift). As duas só no desktop; não crie outras.
- SplitText sempre com `revert()` (no fim da animação, quando o elemento muda de largura no
  hover). Hoje: palavras do manifesto, linhas dos títulos de projeto, letras das tags.
  Stagger ≤ 60 ms e ≤ 8 itens, exceto onde o efeito é digitar ou acender texto.
- Anime apenas `transform` e `opacity`. Animar `top/left/width/height`, `filter: blur` grande ou
  `box-shadow` em loop é proibido.
- **`prefers-reduced-motion` é obrigatório.** Nesse modo o conteúdo aparece direto (sem
  movimento de entrada), o Lenis fica desligado (já tratado no provider) e o parallax é removido.
- No mobile, não use hover como único caminho para uma informação. O cursor customizado existe
  apenas em `(pointer: fine)`.
- O conteúdo principal precisa estar legível e clicável antes de qualquer animação terminar.
  Preloaders longos não são permitidos; se houver intro, ela deve durar menos de 1,5 s e poder
  ser pulada.

## Performance (orçamento)

Meça em um celular médio (Moto G Power) com 4G lento:

- LCP < 2,0 s · CLS < 0,05 · INP < 200 ms · Lighthouse Performance ≥ 95.
- JS inicial ≤ 150 kB gzip. Plugins pesados (Three.js, SplitText, ScrollTrigger extras) são
  carregados com `import()` dinâmico.
- Imagens em AVIF/WebP, com `width`/`height` explícitos, `loading="lazy"` fora da primeira dobra
  e `fetchpriority="high"` só na imagem do LCP.
- Vídeos curtos, sem áudio, em `muted playsinline`, com `poster`, ≤ 2 MB, e sem autoplay em
  economia de dados.
- Capítulos depois do Hero usam `content-visibility: auto` (o layout da página inteira
  custava ~160 ms). Saltos de rolagem passam por `scrollToId` (`lib/scroll.ts`), que mede os
  capítulos até o destino antes (`lib/chapterLayout.ts`). Relatório: `docs/desempenho.md`.
- Fontes auto-hospedadas em `public/fonts` (woff2, com subset latin), com
  `font-display: swap` e preload apenas da fonte de display. Google Fonts via CDN não é usado.

## Acessibilidade

- WCAG 2.2 AA: contraste ≥ 4.5:1 para texto (3:1 para texto grande) e alvos de toque ≥ 44×44 px.
- HTML semântico: um único `h1`, landmarks (`header`, `main`, `nav`, `footer`) e hierarquia de
  headings sem saltos.
- Tudo deve ser navegável por teclado, com `:focus-visible` visível (já definido no CSS base).
  Há link "Pular para o conteúdo".
- Texto animado com split deve manter o texto original acessível (`aria-label` no pai e
  `aria-hidden` nos fragmentos).
- Imagens têm `alt` descritivo, e as decorativas usam `alt=""`. Links externos indicam que abrem
  em nova aba.
- Idioma `pt-BR`.

## SEO

- Metadados (title, description, Open Graph, Twitter Cards, JSON-LD `Person`) são gerados do
  conteúdo por `scripts/vite-plugin-seo.ts`. Não escreva meta tags no `index.html`.
- `canonical`, `og:url`, `og:image`, `sitemap.xml` e a linha `Sitemap:` do `robots.txt` só
  existem com `profile.url` preenchido. Nunca use domínio provisório.
- Imagem OG (`public/og/og-image.jpg`, 1200×630) e ícones são gerados por
  `node scripts/make-assets.mjs` (rode de novo se nome, cargo ou cidade mudarem).
- Se surgirem páginas internas (estudos de caso), avalie pré-renderização (SSG) antes de lançar.

## Skills instaladas (escopo do projeto, `.claude/skills/`)

Instaladas em 12/12/2026 com `npx skills add … -a claude-code`. As versões ficam fixadas por
commit em `skills-lock.json` (para restaurar: `npx skills install`). Todas passaram pela auditoria
do skills.sh e por revisão manual: nenhum script acessa a rede.

| Skill                                                                                    | Fonte                                             | Use quando                                                                                                                                                                                            |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| frontend-design                                                                          | anthropics/skills (Anthropic)                     | Antes de desenhar ou reestilizar qualquer seção: plano de tokens, revisão contra padrões genéricos e autocrítica.                                                                                     |
| ui-ux-pro-max                                                                            | nextlevelbuilder/ui-ux-pro-max-skill (comunidade) | Para consultar paletas, pares de fontes, regras de UX e presets GSAP (`python -I scripts/search.py … --domain …`). É fonte de consulta, não de decisão: este arquivo e a direção aprovada prevalecem. |
| gsap-core, gsap-timeline, gsap-scrolltrigger, gsap-plugins, gsap-performance, gsap-react | greensock/gsap-skills (GreenSock, oficial)        | Em qualquer animação de scroll, timeline, SplitText ou pin. Exceção: aqui `useGSAP` foi substituído por `useDeferredGsap`.                                                                            |
| motion (+ atalhos motion-\*)                                                             | motion.dev AI Kit (oficial)                       | Em animações de layout, gestos e presença com Motion. Usa o MCP `motion` em `.mcp.json` (`https://mcp.motion.dev`), que precisa ser aprovado na primeira sessão.                                      |
| vercel-react-best-practices                                                              | vercel-labs/agent-skills (Vercel)                 | Ao escrever ou revisar componentes React: bundle, re-render e carregamento. Ignore as regras específicas de Next.js/servidor.                                                                         |
| web-design-guidelines                                                                    | vercel-labs/agent-skills (Vercel)                 | Ao concluir cada seção: revisão de acessibilidade, UX e performance no formato `arquivo:linha`.                                                                                                       |
| playwright-cli                                                                           | microsoft/playwright-cli (Microsoft)              | Para abrir o site, tirar screenshots em 390/1440 px, inspecionar animações e gerar testes.                                                                                                            |

Fora por decisão: Three.js (sem 3D no conceito atual), webapp-testing (redundante com
playwright-cli) e as cópias de GSAP/Motion feitas pela comunidade.

## Fluxo de trabalho

1. Antes de criar UI, use as skills frontend-design e ui-ux-pro-max. Siga este arquivo e
   `docs/direcao-artistica.md`, que prevalecem em caso de conflito.
2. Desenvolva mobile-first: comece em 375 px e só depois expanda com `md:`/`lg:`/`xl:`.
3. Ao concluir uma seção:
   - rode `npm run check` e `npm run build` (confirme que o JS inicial continua ≤ 150 kB gzip);
   - revise com web-design-guidelines;
   - valide no Playwright nos 3 projetos (iPhone, Pixel, desktop 1440), com screenshot;
   - teste com `prefers-reduced-motion` ativado;
   - adicione um teste `@visual` para a seção.
4. Faça commits pequenos e descritivos em português, um por seção ou funcionalidade.
5. Com autonomia: decida e siga. Não adicione dependências sem justificativa de peso × benefício,
   não troque a stack, não faça deploy e não descaracterize a direção Monólito.
