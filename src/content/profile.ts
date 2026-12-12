import type { Profile } from '@/types/content'

/** Identidade, posicionamento e retrato principal (capítulo 01). */
export const profile = {
  name: { first: 'Victor', last: 'Gabriel' },
  // Senioridade ("Senior") pendente de confirmação: ver pending.ts.
  role: 'Senior Software Engineer & Entrepreneur',
  location: 'Porto Alegre, RS',
  // America/Sao_Paulo: UTC−3 fixo (o Brasil não tem horário de verão desde 2019).
  // Deslocamento fixo em vez de Intl com timeZone, que custava ~60 ms no carregamento.
  utcOffsetMinutes: -180,
  // Domínio definitivo, sem barra final. Enquanto vazio, canonical, og:url, og:image e
  // sitemap não são gerados (ver docs/publicacao.md).
  url: '',
  description:
    'Victor Gabriel, engenheiro de software e empreendedor em Porto Alegre. Engenharia de software, automação e visão de negócio.',

  hero: {
    // Definida pelo Victor em 12/12/2026.
    statement: 'Construo tecnologia. Transformo negócios.',
  },

  portrait: {
    // Sem foto definitiva ainda: o site exibe um placeholder neutro.
    // Para ativar, adicione os arquivos em /public/portrait/ e preencha `src`, p. ex.:
    // src: { avif: '/portrait/victor-1600.avif', webp: '/portrait/victor-1600.webp',
    //        fallback: '/portrait/victor-1600.jpg',
    //        avifSmall: '/portrait/victor-800.avif', webpSmall: '/portrait/victor-800.webp' },
    src: undefined,
    width: 1600,
    height: 2000,
    alt: 'Retrato de Victor Gabriel',
    focus: { x: 50, y: 28 },
    zoom: 1,
    treatment: 'warm-mono',
    light: 0.55,
  },
} satisfies Profile
