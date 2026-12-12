import type { SiteContent } from '@/types/content'

/**
 * Fonte única de conteúdo do site. Componentes nunca contêm texto fixo de conteúdo.
 * Itens marcados [A CONFIRMAR] em docs/direcao-artistica.md (seção 8) não devem ir ao ar
 * sem confirmação do Victor.
 */
export const site = {
  name: { first: 'Victor', last: 'Gabriel' },
  // Senioridade ("Senior") pendente de confirmação: ver `pending` no fim do arquivo.
  role: 'Senior Software Engineer & Entrepreneur',
  location: 'Porto Alegre, RS',
  // America/Sao_Paulo: UTC−3 fixo (o Brasil não tem horário de verão desde 2019).
  // Deslocamento fixo em vez de Intl com timeZone, que custava ~60 ms no carregamento.
  utcOffsetMinutes: -180,
  url: 'https://victorgabriel.dev', // TODO: domínio definitivo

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

  presentation: {
    // RASCUNHO escrito a partir dos pilares informados pelo Victor (formação, setor bancário,
    // legados, soluções corporativas, automação e IA, Rote Solution). Sem cargos, datas ou
    // métricas. Confirmar o texto antes da publicação.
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
  },

  chapters: [
    { id: 'inicio', number: '01', title: 'Início', available: true },
    { id: 'apresentacao', number: '02', title: 'Apresentação', available: true },
    { id: 'trajetoria', number: '03', title: 'Trajetória', available: false },
    { id: 'projetos', number: '04', title: 'Projetos', available: false },
    { id: 'empreendedorismo', number: '05', title: 'Empreendedorismo', available: false },
    { id: 'tecnologia', number: '06', title: 'Automação e IA', available: false },
    { id: 'contato', number: '07', title: 'Contato', available: false },
  ],

  social: {
    github: '',
    linkedin: '',
    instagram: '',
    email: '',
  },

  projects: [
    {
      slug: 'rote-solution',
      title: 'Rote Solution',
      category: 'Software / Automação',
      year: 2026,
      summary: '',
    },
    {
      slug: 'agafarma-assis-brasil',
      title: 'Agafarma Assis Brasil',
      category: 'Web / Presença digital',
      year: 2025,
      summary: '',
    },
    {
      slug: 'controle-cartao-xp',
      title: 'Controle Cartão XP',
      category: 'Aplicação web',
      year: 2025,
      summary: '',
    },
  ],

  stack: [
    { label: 'Backend', items: ['Java', 'C#'] },
    { label: 'Frontend', items: ['JavaScript', 'TypeScript', 'React'] },
    { label: 'Dados', items: ['Oracle', 'DB2'] },
    { label: 'Infra', items: ['Docker', 'Supabase', 'Git'] },
  ],

  pending: [
    {
      field: 'role',
      note: 'Confirmar a senioridade ("Senior") do posicionamento. Se confirmada, incluir também no <title>, na meta description e no JSON-LD do index.html.',
    },
    { field: 'presentation', note: 'Confirmar os textos do capítulo 02 (rascunho).' },
    { field: 'portrait', note: 'Inserir o retrato real do hero.' },
    { field: 'url', note: 'Definir o domínio definitivo.' },
  ],
} satisfies SiteContent
