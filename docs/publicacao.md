# Publicação na Vercel

O site ainda **não foi publicado**. Este é o roteiro para quando você decidir publicar.

## 1. Antes de publicar

```bash
npm run check:publish
```

O comando lista tudo o que falta confirmar (`src/content/pending.ts`) e faz quatro
verificações automáticas: domínio, retrato, ao menos um canal de contato e site da Rote
Solution. Enquanto houver itens, ele falha. Resolva cada um (veja `docs/conteudo.md`) e
remova o item de `pending.ts`.

Depois:

```bash
npm run check        # tipos, lint e formatação
npm run build        # build de produção
npx playwright test  # E2E em iPhone, Android, tablet e desktop
node scripts/make-assets.mjs   # se nome, cargo ou cidade mudaram (imagem OG e ícones)
```

## 2. Domínio

1. Defina o domínio em `src/content/profile.ts` → `url: 'https://seudominio.com.br'`
   (sem barra no fim).
2. Só a partir disso o build passa a gerar `canonical`, `og:url`, `og:image`,
   `twitter:image`, o `url` do JSON-LD, o `sitemap.xml` e a linha `Sitemap:` do
   `robots.txt`. Sem domínio, nada disso é gerado (para não apontar para um endereço
   errado).

## 3. Primeira publicação

Pelo painel (sem instalar nada):

1. Envie o repositório para o GitHub (repositório privado serve).
2. Em vercel.com → **Add New… → Project**, importe o repositório.
3. A Vercel detecta Vite. O `vercel.json` já define o build (`npm run build`), a pasta
   (`dist`), o cache longo de `/assets` e `/fonts` e cabeçalhos de segurança. Não mude nada.
4. **Deploy.** A primeira URL será `*.vercel.app`: use-a para revisar.
5. Em **Settings → Domains**, adicione o domínio definitivo e siga as instruções de DNS.

Pela linha de comando (opcional): `npx vercel` para uma prévia e `npx vercel --prod`
para produção.

## 4. Depois de publicar

- Abra a URL no celular, pelo link na bio do Instagram (é o caminho principal de visita).
- Teste o compartilhamento em [opengraph.xyz](https://www.opengraph.xyz) ou mandando o
  link no WhatsApp: deve aparecer a imagem com o nome.
- Rode o PageSpeed Insights (pagespeed.web.dev) na URL pública e compare com o relatório
  de desempenho local (`docs/desempenho.md`).
- Cadastre o domínio no Google Search Console e envie o `sitemap.xml`.

## Produção (desde 12/12/2026)

- Projeto Vercel: `victor-gabriel-portfolio`, ligado ao repositório
  `Victor490/Portfolio-Profissional`: cada push na `main` gera um deploy de produção.
- Domínio oficial: https://www.victorgabriell.dev.br (`profile.url`). O endereço sem
  `www` redireciona para ele (308, configurado no projeto da Vercel).
- DNS no Registro.br: `A @ 76.76.21.21` e `CNAME www <valor indicado por
npx vercel domains verify www.victorgabriell.dev.br>`. Confira com esse comando.
- Endereços antigos (`victor-gabriel.vercel.app`, `victor-gabriel-portfolio-beta.vercel.app`)
  continuam servindo o site, mas canonical, og:url, sitemap e robots apontam para o domínio.
