import type { Presentation } from '@/types/content'

/** Capítulo 02 — Apresentação. */
export const presentation = {
  // Textos mantidos pelo Victor em 12/12/2026 (manifesto incluído).
  manifesto: {
    quiet: 'O ponto de partida nunca é o código.',
    loud: 'É o problema da empresa.',
  },
  intro:
    'Sou engenheiro de software e empreendedor. Entendo como o negócio funciona antes de decidir o que construir.',
  facts: [
    { term: 'Formação', detail: 'Análise e Desenvolvimento de Sistemas' },
    { term: 'Experiência', detail: 'Desenvolvimento de sistemas no setor bancário' },
    { term: 'Empresa', detail: 'Rote Solution' },
    { term: 'Base', detail: 'Porto Alegre, RS' },
  ],
  fronts: [
    {
      title: 'Engenharia',
      text: 'Modernização de sistemas legados e soluções corporativas construídas de ponta a ponta.',
    },
    {
      title: 'Automação',
      text: 'Processos automatizados e inteligência artificial aplicados ao trabalho de todo dia.',
    },
    {
      title: 'Negócio',
      text: 'Com a Rote Solution, empreendo criando tecnologia para problemas reais de empresas.',
    },
  ],
  portrait: {
    // Foto espontânea em P&B enviada pelo Victor em 12/12/2026 (1200×1500).
    src: {
      avif: '/portrait/victor-apresentacao.avif',
      webp: '/portrait/victor-apresentacao.webp',
      fallback: '/portrait/victor-apresentacao.jpg',
      avifSmall: '/portrait/victor-apresentacao-sm.avif',
      webpSmall: '/portrait/victor-apresentacao-sm.webp',
    },
    width: 1200,
    height: 1500,
    alt: 'Victor Gabriel sorrindo, de gorro e jaqueta, em foto preto e branco',
    focus: { x: 55, y: 62 },
    zoom: 1.18,
    treatment: 'warm-mono',
    light: 0.4,
  },
} satisfies Presentation
