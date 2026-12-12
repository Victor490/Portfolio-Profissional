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
    // Segunda foto (opcional). Sugestão: plano mais aberto ou em contexto de trabalho,
    // diferente do retrato do hero. Arquivos em /public/portrait/, como no hero.
    src: undefined,
    width: 1200,
    height: 1500,
    alt: 'Victor Gabriel',
    focus: { x: 50, y: 35 },
    zoom: 1,
    treatment: 'warm-mono',
    light: 0.4,
  },
} satisfies Presentation
