# Onde alterar cada informação

Todo o texto do site fica em `src/content/`, um arquivo por assunto. Nenhum componente tem
texto fixo. Depois de editar, rode `npm run dev` para ver a mudança e `npm run check` para
validar.

Regra geral: **campo vazio não aparece.** Um link com `''`, uma lista vazia ou uma imagem
`undefined` simplesmente somem do site, sem deixar botão quebrado ou espaço vazio.

| O que mudar                               | Arquivo                       | Campo                                                |
| ----------------------------------------- | ----------------------------- | ---------------------------------------------------- |
| Nome, cargo, cidade, descrição (SEO)      | `src/content/profile.ts`      | `name`, `role`, `location`, `description`            |
| Frase do Hero                             | `src/content/profile.ts`      | `hero.statement`                                     |
| Domínio do site                           | `src/content/profile.ts`      | `url` (ex.: `'https://victorgabriel.com.br'`)        |
| Retrato principal                         | `src/content/profile.ts`      | `portrait.src`                                       |
| Capítulo 02 (Sobre mim): texto, manifesto | `src/content/presentation.ts` | todos                                                |
| Segunda foto (capítulo 02)                | `src/content/presentation.ts` | `portrait.src`                                       |
| Experiências profissionais                | `src/content/trajectory.ts`   | `experiences`                                        |
| Frase final da trajetória                 | `src/content/trajectory.ts`   | `closing`                                            |
| Projetos (e textos do capítulo 04)        | `src/content/projects.ts`     | um objeto por projeto; `projectsCopy`                |
| Site da Rote Solution                     | `src/content/business.ts`     | `url`                                                |
| Stack tecnológica (6 áreas)               | `src/content/stack.ts`        | `lead`, `categories`                                 |
| Contato e currículo                       | `src/content/contact.ts`      | `email`, `linkedin`, `github`, `instagram`, `resume` |
| Pendências de publicação                  | `src/content/pending.ts`      | remova o item ao confirmar                           |
| Nomes e ordem dos capítulos               | `src/content/chapters.ts`     | `chapters`                                           |

## Placeholders TODO

Informação que ainda falta fica no conteúdo como texto começando com `TODO: preencher`.
Ela aparece em `npm run dev` e some no build de produção (`src/lib/todo.ts`).
`npm run check:publish` lista todos os TODOs com arquivo e linha.

## Receitas

### Adicionar uma experiência

Em `src/content/trajectory.ts`, acrescente um objeto à lista `experiences`, na ordem
cronológica. O projetor do desktop, o trilho de etapas e a versão do celular se ajustam
sozinhos.

```ts
{
  id: 'empresa-x',                       // sem espaços nem acentos; vira a âncora #exp-empresa-x
  company: 'Empresa X',
  area: 'Desenvolvimento de sistemas',
  roles: [{ title: 'Desenvolvedor', period: 'jan. 2025 — atual' }],
  period: { display: '2025', detail: 'Desde janeiro de 2025' }, // display: até ~6 caracteres
  summary: 'Uma ou duas frases sobre o que você fez.',
  challenge: 'Opcional: o grande desafio, em uma frase.',
  responsibilities: ['…'],
  skills: ['…'],
  technologies: ['…'],
},
```

### Adicionar ou completar um projeto

Em `src/content/projects.ts`. O mínimo é `slug`, `title`, `kind`, `summary` e `stack`.
A ordem do arquivo é a ordem do site.

- `objective`: o objetivo empresarial, em uma frase.
- `context`, `problem`, `solution`, `role` e `results` preenchem os **detalhes técnicos**
  (expansíveis, fechados por padrão). Sem nenhum deles, o botão não aparece.
  Link direto que já abre os detalhes: `/#projeto-<slug>`.
- `status`: `'em-producao'`, `'concluido'`, `'em-desenvolvimento'` ou `'em-validacao'`. Sem status confirmado,
  nada aparece (há um item em `pending.ts`).
- `links.live` e `links.repo`: viram "Ver ao vivo" e "Código" no card. Só URLs verificadas.
- Imagem/GIF: salve `public/projects/<slug>.webp` (16:10; GIF vira WebP animado) e
  descreva-a em `imageAlt`. Ela aparece sozinha no próximo build; sem o arquivo, nada
  aparece (em desenvolvimento, o espaço mostra o TODO). Nunca mockup como produto real.
- `metrics`: números em destaque no card (`{ value: '4 h', label: 'por filial…' }`), com
  `metricsNote` para dizer o que eles são (ex.: estimativa).
- `impact`: uma linha de resultado ou impacto (ex.: `'Reduziu 20 h/mês de conferência'`).
  Só com comprovação.
- `confidential: true` esconde imagens e links.
- `results`: só números comprovados e autorizados.

Nunca use mockups como se fossem o produto real, nem capturas com dados de clientes.

**Preview que segue o cursor (desktop).** Ao passar o mouse sobre o título de um projeto,
aparece um cartão. Sem imagem, ele é tipográfico (`~/projetos/<slug>` + categoria). Para
mostrar uma captura, salve-a em `public/projects/<slug>/preview.jpg` (16:10, cerca de
640×400) e preencha no projeto:

```ts
preview: {
  src: { fallback: '/projects/<slug>/preview.jpg' },
  width: 640, height: 400,
  alt: '',
},
```

Projetos com `confidential: true` nunca mostram a imagem, mesmo se ela for preenchida.

### Stack tecnológica

Em `src/content/stack.ts`: `categories` é a lista de áreas, cada uma com `title` (em inglês,
como no currículo) e `items`. A faixa animada é montada sozinha a partir delas, sem
repetições. Não há níveis nem porcentagens, de propósito.

### Destaques da trajetória

Em `src/content/trajectory.ts`, cada experiência aceita:

- `shift: { from, to }`: a troca tipográfica fixada no desktop (hoje, COBOL → Java no
  Banrisul). Palavras curtas, até ~6 caracteres.
- `clients: [{ name, work }]`: lista "Clientes" na cena (hoje, DjSul e SulGas na Rote
  Solution). Só clientes que autorizaram aparecer.
- `technologies: []` vazio esconde a coluna "Tecnologias".

### Fotos

Coloque os arquivos em `public/portrait/` e preencha `portrait.src` (o próprio arquivo
explica o formato). Retrato do Hero: vertical, ≥ 1600×2000. Segunda foto: 4:5,
≥ 1200×1500. `focus` ajusta o enquadramento (porcentagem x/y) e `treatment` o tratamento
(`'mono'`, `'warm-mono'` ou `'color'`).

### Contato e currículo

A linha de terminal acima da frase (`terminal.prompt` e `terminal.command`) é decorativa.
Com o e-mail preenchido, o comando ganha `--email` sozinho.

Em `src/content/contact.ts`, e-mail e WhatsApp ficam em constantes no topo do arquivo
(`CONTACT_EMAIL`, `WHATSAPP_NUMBER`, `WHATSAPP_MESSAGE`) e aparecem em destaque. O PDF do
currículo vai em `public/cv.pdf`: o link "Baixar currículo (PDF)" aparece sozinho no
próximo build. Cada canal preenchido vira uma linha no capítulo 06. Os perfis (LinkedIn, GitHub, Instagram) também entram no `sameAs`
do JSON-LD.

## Depois de mudar nome, cargo ou cidade

A imagem de compartilhamento (`public/og/og-image.jpg`) e os ícones são gerados a partir
do conteúdo. Gere de novo com:

```bash
node scripts/make-assets.mjs
```

Os metadados (título, descrição, Open Graph, JSON-LD) se atualizam sozinhos no build.
