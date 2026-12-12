import type { Profile } from '@/types/content'

/** Identidade, posicionamento e retrato principal (capítulo 01). */
export const profile = {
  name: { first: 'Victor', last: 'Gabriel' },
  // Definido pelo Victor em 12/12/2026 (sem senioridade no título), em português.
  role: 'Engenheiro de Software & Empreendedor',
  location: 'Porto Alegre, RS',
  // America/Sao_Paulo: UTC−3 fixo (o Brasil não tem horário de verão desde 2019).
  // Deslocamento fixo em vez de Intl com timeZone, que custava ~60 ms no carregamento.
  utcOffsetMinutes: -180,
  // Domínio definitivo, sem barra final. Enquanto vazio, canonical, og:url, og:image e
  // sitemap não são gerados (ver docs/publicacao.md).
  url: 'https://www.victorgabriell.dev.br',
  description:
    'Victor Gabriel, engenheiro de software e empreendedor em Porto Alegre. Engenharia de software, automação e visão de negócio.',

  hero: {
    // Frase da primeira tela (edite aqui). Sugerida pelo Victor em 12/12/2026.
    statement: 'Automatizo as rotinas repetitivas da sua empresa e modernizo sua presença digital.',
    cta: { label: 'Falar comigo', target: 'contato' },
  },

  portrait: {
    // Retrato de estúdio enviado pelo Victor em 12/12/2026 (1600×2000).
    src: {
      avif: '/portrait/victor-hero.avif',
      webp: '/portrait/victor-hero.webp',
      fallback: '/portrait/victor-hero.jpg',
      avifSmall: '/portrait/victor-hero-sm.avif',
      webpSmall: '/portrait/victor-hero-sm.webp',
    },
    width: 1600,
    height: 2000,
    alt: 'Retrato de Victor Gabriel, de camiseta preta, sobre fundo escuro',
    focus: { x: 46, y: 30 },
    zoom: 1,
    treatment: 'warm-mono',
    light: 0.55,
  },
} satisfies Profile
