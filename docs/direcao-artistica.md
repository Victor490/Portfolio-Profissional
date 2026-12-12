# Digital Identity — Victor Gabriel · Direção artística

> Status: **proposta, aguardando aprovação.** Nada aqui vira código antes do "aprovado".
> Quadro visual (direções, sistema, wireframes): https://claude.ai/artifact/F2EbaT3a6c6WNQQpcBE4HR

## 1. Como as skills foram usadas

| Skill                       | Uso concreto nesta etapa                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| frontend-design             | Plano em duas passadas (tokens → revisão contra o brief). Apontou que **preto + um acento verde-ácido** é o traço nº 2 da lista de padrões de design gerado por IA, assim como zinco padrão do Tailwind, rótulos mono e rótulos em caixa alta. Motivou a troca do acento e a regra "uma ousadia só" (a tipografia do nome).                                                                                                                                                                  |
| ui-ux-pro-max               | `--design-system` com variância 8, movimento 6 e densidade 2 retornou o padrão **Scroll-Triggered Storytelling** e suas regras (narrativa legível sem efeitos, indicador de progresso, animação simplificada no mobile, estado final com movimento reduzido). Buscas `gsap` deram os limites: no máximo 1–2 seções fixadas, SplitText só em títulos curtos com `revert()`, `ScrollTrigger.refresh()` após as fontes. Sugestões descartadas: Brutalism + Inter, Playfair + Inter (genéricas). |
| gsap-* (oficiais)           | Plano de animação por seção, `gsap.context` para limpeza e `matchMedia` para movimento reduzido.                                                                                                                                                                                                                                                                                                                                                                                             |
| vercel-react-best-practices | Regras `bundle-dynamic-imports`, `bundle-conditional` e `bundle-preload` aplicadas na revisão do bundle (seção 9).                                                                                                                                                                                                                                                                                                                                                                           |
| web-design-guidelines       | Será aplicada como revisão de cada seção implementada (contraste, foco, alvos de toque).                                                                                                                                                                                                                                                                                                                                                                                                     |
| motion                      | Será usada no projeto expansível (animação de layout) quando a interface começar.                                                                                                                                                                                                                                                                                                                                                                                                            |

## 2. Referências reais (verificadas em 11/12/2026)

**Portfólios premiados no Awwwards**

- **Henri Heymans.** [Página no Awwwards](https://www.awwwards.com/sites/henri-heymans-25) (Site of the Day, fev/2025) · [site](https://www.henriheymans.com/).
  - Aproveitar: um retrato vertical ao lado de uma única frase; o preto e branco estrito deixa o calor por conta da foto.
  - Evitar: a tela de entrada "click to enter".
- **Dennis Snellenberg.** [Página no Awwwards](https://www.awwwards.com/sites/dennis-snellenberg) (Site of the Day e Developer Award) · [site](https://dennissnellenberg.com/).
  - Aproveitar: a ideia de foto com nome gigante.
  - Evitar: o layout e o letreiro animado, que são tão copiados que viraram paródia.
- **Dylan Brouwer.** [Página no Awwwards](https://www.awwwards.com/sites/c-design-by-dylan) (Site of the Day e Dev Award, fev/2026) · [site](https://www.dylanbrouwer.com/).
  - Aproveitar: título em dois tempos e a faixa de metadados (cidade, hora local).

**Narrativa cinematográfica**

- **[Apple Vision Pro](https://www.apple.com/apple-vision-pro/).** Cada capítulo é uma afirmação curta seguida de uma imagem. É o modelo para os capítulos da trajetória.
- **[iPhone 18 Pro](https://www.apple.com/iphone-18-pro/).** Título curto sobre o produto e números em escala de display. Usar só números que você comprove.

**Linear**

- **[Method](https://linear.app/method).** Capítulos numerados numa coluna de leitura.
- **[Design refresh](https://linear.app/now/behind-the-latest-design-refresh).** Superfícies escuras neutras ou levemente quentes em vez do cinza-azulado, e "estrutura sentida, não vista". Fundamenta o Grafite #151515.
- **[Changelog](https://linear.app/changelog).** Data grande e o item principal em destaque. Modelo para a linha do tempo.

**Estúdios**

- **[Locomotive](https://locomotive.ca/en).** Título que cresce palavra por palavra: revelação contida.
- **[Obys](https://obys.agency/).** Projetos em lista-índice, modelo para os projetos expansíveis. Evitar os preloaders.
- **[Lusion](https://lusion.co/).** Frases curtas como quebra de capítulo. Evitar o WebGL.
- **[Immersive Garden](https://immersive-g.com/).** Lista de projetos com título, categoria e uma linha de descrição.

**Linha do tempo e estudos de caso**

- **[Brittany Chiang](https://brittanychiang.com/).** Estrutura de dados da trajetória: período, cargo, empresa, 2–3 linhas e tags. Aproveitar a estrutura, não o visual.
- **[Pentagram, Parker Institute](https://www.pentagram.com/work/parker-institute).** Estrutura de estudo de caso: resumo, créditos, mídia e narrativa.

## 3. Três direções

|           | A · Monólito (recomendada)                                     | B · Noturno editorial                             | C · Sistema                                                              |
| --------- | -------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------ |
| Ideia     | O nome como monumento tipográfico; a foto como cena            | Revista noturna; o retrato como capa              | Produto de precisão; bento como identidade                               |
| Tipo      | Archivo variável, uma família só (eixo de largura 62–125)      | Newsreader + Schibsted Grotesk                    | Geist + Geist Mono                                                       |
| Cor       | #080808 · #151515 · #A3A3A3 · #F5F5F5 · **Tungstênio #F2B544** | #0E0D0B · #1D1B18 · #A8A196 · #EEE8DE, sem acento | A paleta do briefing, sem ajustes (#C5F36B)                              |
| Movimento | Exposição: máscara e luz, largura do nome ligada ao scroll     | Virar página, legendas depois da imagem           | Blocos que se reorganizam, rápido e funcional                            |
| Risco     | Depende de um retrato forte                                    | Lê "consultor/escritor", não tech                 | Os traços mais típicos de site gerado por IA; parece produto, não pessoa |

**Recomendação: A**, combinando o que há de melhor em B e C:

- É a única em que a marca **é** a tipografia. "Victor" largo e "Gabriel" estreito funciona como logotipo, inclusive no avatar do Instagram.
- De B, herda a fotografia autoral com legendas verificáveis. De C, herda o bento, mas **só** no capítulo 06.
- O tungstênio substitui o verde-limão, que continua como alternativa no seletor do quadro. Luz quente sobre retrato é linguagem de cinema; verde-ácido sobre preto é a combinação mais repetida em portfólios gerados.
- Uma família variável pesa menos que duas ou três fontes.

## 4. Sistema visual (A)

**Tipografia, Archivo variável** (auto-hospedada, woff2, subset latin)

| Papel    | Tamanho (mobile → desktop)              | Peso / largura                          | Entrelinha |
| -------- | --------------------------------------- | --------------------------------------- | ---------- |
| Nome     | `clamp(4.5rem, 19vw, 20rem)`            | 900/125 ("Victor") e 300/62 ("Gabriel") | 0.8        |
| Capítulo | `clamp(3rem, 9vw, 8.5rem)`              | 800/112                                 | 0.9        |
| Título   | `clamp(1.75rem, 3.5vw, 3rem)`           | 600/100                                 | 1.05       |
| Destaque | `clamp(1.125rem, 1.6vw, 1.5rem)`        | 400/100                                 | 1.4        |
| Texto    | 16 → 17 px, até 62 caracteres por linha | 400/100                                 | 1.6        |
| Legenda  | 13 px, algarismos tabulares             | 500/100                                 | 1.5        |

Sem caixa alta em rótulos, sem palavra isolada colorida em títulos e sem fonte mono.

**Cor**

| Nome       | Hex     | Papel                                                             | Contraste sobre #080808 |
| ---------- | ------- | ----------------------------------------------------------------- | ----------------------- |
| Obsidiana  | #080808 | Fundo (90% da tela)                                               | —                       |
| Grafite    | #151515 | Superfície: bento e linha do tempo                                | —                       |
| Prata      | #A3A3A3 | Texto secundário                                                  | 7,9:1                   |
| Branco     | #F5F5F5 | Texto principal                                                   | 18,4:1                  |
| Tungstênio | #F2B544 | Progresso, ano ativo, foco, link de contato. No máximo 3% da tela | 10,9:1                  |
| Linha      | #262626 | Divisores, nunca texto                                            | —                       |

**Espaço:** escala 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192. Entre capítulos, `clamp(96px, 16vh, 192px)`.

**Grid**

| Tela    | Colunas | Gutter | Margem            |
| ------- | ------- | ------ | ----------------- |
| Celular | 4       | 16     | 20                |
| Tablet  | 8       | 20     | 32                |
| Desktop | 12      | 24     | 40–96 (máx. 1600) |

**Composição**

- Texto sempre alinhado à esquerda.
- O eixo da página é deslocado: tipo nas colunas 1–7 e imagem nas 8–12, invertendo a cada capítulo.
- Raio de canto: 0 em fotos e seções, 2 px em rótulos, 8 px só no bento.

**Movimento:** princípio da _exposição_. Nada desliza de baixo para cima: tudo surge por máscara (clip-path), como luz se abrindo sobre a cena.

| Token   | Valor                         | Uso                             |
| ------- | ----------------------------- | ------------------------------- |
| micro   | 160 ms, ease-out              | hover, toque, foco              |
| ui      | 320 ms, `--ease-in-out-quart` | abrir projeto, menu             |
| reveal  | 900 ms, `expo.out`            | títulos e imagens               |
| scrub   | 0.8                           | largura do nome, linha do tempo |
| stagger | 60 ms, no máximo 8 itens      | —                               |

## 5. Wireframes

Estão no quadro visual: artboards "Wireframe desktop" (1440 px) e "Wireframe mobile" (390 px).

## 6. Animações por seção

| #   | Seção            | Desktop                                                                                                                  | Mobile                                                          | Ferramenta                                             | Movimento reduzido          |
| --- | ---------------- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- | ------------------------------------------------------ | --------------------------- |
| —   | Global           | Barra de progresso vertical; índice de capítulos; Lenis                                                                  | Barra horizontal de 2 px no topo; scroll nativo                 | GSAP ScrollTrigger (sob demanda)                       | Barra estática por capítulo |
| 01  | Hero             | Foto revelada por máscara vertical, nome entra; no scroll as larguras trocam (125↔62)                                    | Igual, sem troca de largura                                     | **CSS** na abertura (sem JS no LCP); GSAP para o scrub | Tudo no estado final        |
| 02  | Apresentação     | Parágrafo revelado por linha; parallax de 6% no retrato                                                                  | Revelação por linha, sem parallax                               | GSAP + SplitText (linhas)                              | Texto pronto                |
| 03  | Trajetória       | **Única seção fixada**: capítulos na horizontal, ano troca por máscara, marcador corre na linha; botões anterior/próximo | Lista vertical; capítulo central acende; linha lateral preenche | GSAP timeline + ScrollTrigger                          | Lista vertical estática     |
| 04  | Projetos         | Lista-índice; miniatura segue o cursor; clique expande no lugar; URL `/projetos/slug`                                    | Acordeão, um aberto por vez                                     | **Motion** (`LazyMotion`, layout)                      | Expande sem animar          |
| 05  | Empreendedorismo | Troca de cena para preto puro; frase por máscara; fatos em sequência                                                     | Igual, simplificado                                             | GSAP                                                   | Estado final                |
| 06  | Automação e IA   | Bento com retorno no hover/toque; diagrama do processo se desenha no scroll                                              | Bento em 2 colunas; retorno no toque                            | CSS + GSAP (diagrama)                                  | Diagrama completo           |
| 07  | Contato          | **Sem animação de entrada.** Sublinhado do e-mail cresce; toque copia                                                    | Igual                                                           | CSS                                                    | —                           |

Orçamento de movimento:

- Uma seção fixada, só no desktop.
- No máximo 3 momentos coreografados: abertura, trajetória e troca de cena.
- A abertura dura menos de 1,2 s e não bloqueia a rolagem.
- O conteúdo nunca depende do JS para ficar visível.

## 7. Fotografias e informações necessárias

**Fotografias.** Precisam ser reais e suas; nada de banco de imagens.

1. **Retrato principal (essencial).**
   - Vertical, ao menos 2400 px no lado maior, fundo escuro ou neutro.
   - Luz lateral, de preferência quente, com sombra marcada.
   - Rosto no terço superior; espaço livre na metade inferior para o nome.
   - Será tratado em P&B ou com cor dessaturada.
2. **Retrato 2.** Meio corpo, no seu ambiente de trabalho real.
3. **Foto na Rote Solution.** Você trabalhando, com a equipe ou num cliente. Pessoas identificáveis só com autorização.
4. **Capturas reais de cada projeto.** Telas no ar ou prints em boa resolução, 16:10, sem dados sensíveis de clientes.
5. _(Opcional)_ Um vídeo curto, de 3 a 5 s e sem áudio, para a troca de cena do capítulo 05.

**Informações**

- [ ] Posicionamento em uma frase: o que você faz e para quem.
- [ ] Apresentação em primeira pessoa (2 a 3 frases).
- [ ] Trajetória. Para cada etapa: ano de início e fim, empresa, cidade, cargo, o que fez e um resultado comprovável.
- [ ] Ano em que começou a programar.
- [ ] Rote Solution: ano de fundação, o que faz, seu papel exato (fundador? sócio?), site e se a marca pode aparecer.
- [ ] Para cada projeto: problema, 2 decisões técnicas, stack, resultado verificável (link, print, depoimento autorizado) e se o cliente autoriza a exibição.
- [ ] Ferramentas de automação e IA que você realmente usa em produção.
- [ ] E-mail, Instagram, LinkedIn, GitHub e WhatsApp (se for público).
- [ ] Domínio definitivo.

## 8. Revisão do conteúdo importado (~/Portfolio-Profissional)

| Item                          | Valor antigo                                                                | Situação                                                                                                                                                                    |
| ----------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cargo                         | "Desenvolvedor Sênior"                                                      | **Confirmar**: cargo atual e empresa. "Empreendedor" não aparece no texto antigo, embora seja um dos pilares do briefing.                                                   |
| Cidade                        | Porto Alegre / Brasil                                                       | Confirmar.                                                                                                                                                                  |
| Tagline                       | "Transformando ideias em experiências digitais através da tecnologia."      | **Substituir.** É frase-clichê, vetada pelo CLAUDE.md e pelo briefing.                                                                                                      |
| Sobre                         | "...experiências digitais modernas, confiáveis e bem construídas."          | **Reescrever.** Genérico, sem fatos.                                                                                                                                        |
| Títulos antigos               | "Eu crio experiências digitais", "Vamos criar algo juntos"                  | Descartar. São clichês.                                                                                                                                                     |
| Projeto Rote Solution         | Software / Automação, 2026                                                  | Confirmar ano, categoria e seu papel. Na sua pasta há vários repositórios "rote-\*" (financeiro, painel, anúncio ML): diga quais podem ser mostrados.                       |
| Projeto Agafarma Assis Brasil | Web / Presença digital, 2025                                                | Confirmar ano e **autorização do cliente** para exibir marca e telas.                                                                                                       |
| Projeto Controle Cartão XP    | Aplicação web, 2025                                                         | **Atenção**: "XP" é marca de terceiro. Confirmar se é uso pessoal, se pode ser exibido e se o nome precisa mudar. Verificar se não há dados financeiros reais nas capturas. |
| "localizador"                 | Havia pasta de mídia, mas nenhum dado                                       | Confirmar se é um projeto e se entra.                                                                                                                                       |
| Stack                         | Java, C#, JavaScript, TypeScript, React, Oracle, DB2, Docker, Supabase, Git | Confirmar o que está atual. Não há nada de automação/IA, que é o capítulo 06.                                                                                               |
| Redes sociais e e-mail        | Vazios                                                                      | Preencher.                                                                                                                                                                  |
| SEO antigo                    | canonical "your-domain.com", og-image inexistente                           | Já substituído no projeto novo; falta o domínio.                                                                                                                            |
| Fontes antigas                | Manrope + DM Mono via Google CDN                                            | Descartadas (Archivo auto-hospedada).                                                                                                                                       |

Outros projetos na sua máquina que _podem_ ser candidatos: FlowersClinica, isadora-fotografias, Site-Ello-Assesoria-Contabil, Site-Renato-3D, vieira_centro. **Não incluí nenhum.** Só entram se você confirmar e, quando for de cliente, se houver autorização.

## 9. Revisão do bundle (já aplicada)

|                      | Antes                                                 | Depois                                                                                        |
| -------------------- | ----------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| JS inicial (gzip)    | ~120 kB (React + GSAP + ScrollTrigger + Lenis juntos) | **~70 kB** (só React + app)                                                                   |
| GSAP + ScrollTrigger | No bundle inicial                                     | Chunk de 45 kB, carregado no tempo ocioso após a primeira pintura                             |
| Lenis                | Sempre carregado                                      | Chunk de 6 kB, **só** com ponteiro preciso e sem movimento reduzido; no celular nem é baixado |
| Motion               | —                                                     | Somente via `LazyMotion` no componente que precisar                                           |
| `@gsap/react`        | Instalado                                             | Removido (`useDeferredGsap` substitui `useGSAP` sem import estático)                          |
| CSS                  | 25 kB (Tailwind lia os `.md` das skills)              | 8 kB (`@source not` para `.claude`, `docs`, `tests`)                                          |
