import type { Project } from '@/types/content'

/**
 * Capítulo 04 — Projetos.
 *
 * Fonte: levantamento somente leitura dos repositórios do Victor (README, package.json,
 * project.json) em 12/12/2026. Só entram fatos escritos nos próprios projetos.
 * Ficam de fora até confirmação (ver pending.ts): status "no ar", links públicos,
 * resultados, autorização dos clientes, participação de terceiros e imagens.
 *
 * Imagens: apenas capturas reais e autorizadas, em /public/projects/<slug>/.
 * Ex.: cover: { src: { avif: '/projects/rote/capa.avif', fallback: '/projects/rote/capa.jpg' },
 *               width: 1600, height: 1000, alt: 'Painel da plataforma Rote Solution' }
 */
export const projects = [
  {
    slug: 'plataforma-rote-solution',
    title: 'Plataforma Rote Solution',
    kind: 'Plataforma web',
    summary:
      'Plataforma que centraliza ferramentas, automações e a gestão de clientes da Rote Solution.',
    context:
      'A Rote Solution reúne ferramentas próprias para empresas e escritórios contábeis. A plataforma é o lugar onde elas vivem: site, área do cliente e administração interna.',
    solution:
      'Área do cliente com planos, módulos e permissões, administração interna, telemetria de uso e ferramentas contábeis e de prospecção comercial integradas.',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Supabase',
      'PostgreSQL',
      'Edge Functions',
      'Cloudflare',
    ],
  },
  {
    slug: 'modernizacao-bancaria',
    title: 'Modernização de sistemas bancários',
    kind: 'Engenharia de software',
    summary: 'Migração de sistemas corporativos de COBOL para Java em ambiente bancário.',
    context:
      'Trabalho realizado no setor bancário. Por confidencialidade, sistemas, áreas e dados não são identificados.',
    stack: ['Java', 'COBOL', 'Oracle', 'IBM DB2', 'Jenkins'],
    confidential: true,
  },
  {
    slug: 'rote-financeiro-pro',
    title: 'Rote Financeiro Pro',
    kind: 'Aplicativo desktop',
    summary:
      'Aplicativo de gestão financeira para Windows, com módulo comercial e dados guardados localmente.',
    solution:
      'Aplicativo desktop com lançamentos, contas, clientes, catálogo e vendas. Os dados ficam no próprio computador, em SQLite, e o uso continua offline depois da ativação.',
    stack: ['Tauri 2', 'Rust', 'SQLite', 'React', 'TypeScript', 'Recharts'],
  },
  {
    slug: 'flowers-clinica',
    title: 'Flowers Clínica',
    kind: 'Site e sistema de agendamento',
    status: 'em-desenvolvimento',
    summary:
      'Site institucional, agendamento online em tempo real e painel administrativo para uma clínica de biomedicina estética.',
    solution:
      'Agenda em tempo real ligada a um painel administrativo, com formulários validados e testes automatizados do banco de dados à interface.',
    stack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'TanStack Query',
      'Supabase',
      'PostgreSQL',
      'Playwright',
    ],
  },
  {
    slug: 'automacao-ofx-uipath',
    title: 'Automação de importação OFX',
    kind: 'Automação RPA',
    status: 'em-desenvolvimento',
    summary:
      'Robô UiPath da Rote Solution que valida extratos bancários em OFX para importação no sistema contábil.',
    context:
      'A versão atual funciona em modo de simulação. A importação automática no módulo de contabilidade é a próxima etapa.',
    stack: ['UiPath', 'RPA', 'VB.NET'],
  },
  {
    slug: 'prospeccao-comercial',
    title: 'Prospecção comercial',
    kind: 'Ferramenta interna',
    summary:
      'Ferramenta que pesquisa empresas da região num mapa e destaca as que ainda não têm site.',
    stack: ['React', 'TypeScript', 'APIs de mapas'],
  },
  {
    slug: 'isadora-fotografias',
    title: 'Isadora Fotografias',
    kind: 'Aplicação web',
    summary:
      'Aplicação que localiza as fotografias escolhidas pela cliente e as separa automaticamente, tudo dentro do navegador.',
    solution:
      'Seleção automática pela numeração dos arquivos, cópia para outra pasta e conversão de DNG para JPG, sem servidor.',
    stack: ['React', 'TypeScript', 'Vite', 'WebAssembly (libraw)', 'JSZip'],
  },
  {
    slug: 'agafarma-assis-brasil',
    title: 'Agafarma Assis Brasil',
    kind: 'Landing page',
    summary:
      'Página de uma farmácia pensada para o celular, com tele-entrega e atendimento por WhatsApp a um toque.',
    stack: ['React', 'TypeScript', 'Vite'],
  },
] satisfies Project[]
