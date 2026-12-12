import type { Project } from '@/types/content'

/**
 * Capítulo 04 — Projetos.
 *
 * Fonte: levantamento somente leitura dos repositórios do Victor (README, package.json,
 * project.json) em 12/12/2026. Só entram fatos escritos nos próprios projetos.
 * Ficam de fora até confirmação (ver pending.ts): status "no ar", links públicos,
 * resultados, autorização dos clientes, participação de terceiros e imagens.
 *
 * Prioridade (Victor, 12/12/2026): os quatro projetos `featured` aparecem em destaque,
 * com objetivo empresarial e detalhes técnicos expansíveis; os demais entram na lista
 * compacta "Outros projetos". A modernização bancária está na trajetória (capítulo 03).
 *
 * Status: 'concluido', 'em-desenvolvimento' ou 'em-validacao'. Sem status confirmado,
 * nenhum selo aparece.
 *
 * Preview no cursor (desktop): só capturas reais e autorizadas, em /public/projects/<slug>/.
 */
export const projects = [
  {
    slug: 'plataforma-rote-solution',
    title: 'Plataforma Rote Solution',
    kind: 'Automação contábil',
    featured: true,
    summary:
      'Plataforma que centraliza ferramentas, automações e a gestão de clientes da Rote Solution.',
    objective:
      'Reunir num só lugar o que a Rote Solution entrega a empresas e escritórios contábeis.',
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
    slug: 'automacao-rpa-uipath',
    title: 'Automação robótica de processos',
    kind: 'RPA com UiPath',
    featured: true,
    status: 'em-desenvolvimento',
    summary:
      'Robôs UiPath da Rote Solution para rotinas contábeis. O primeiro valida extratos bancários em OFX antes da importação.',
    objective: 'Tirar da equipe contábil a conferência manual de extratos bancários.',
    context:
      'A versão atual funciona em modo de simulação. A importação automática no módulo de contabilidade é a próxima etapa.',
    stack: ['UiPath', 'RPA', 'VB.NET'],
  },
  {
    slug: 'agentes-ia-prospeccao',
    title: 'Agentes de IA e prospecção automatizada',
    kind: 'Inteligência artificial',
    featured: true,
    summary: 'Ecossistema de agentes de IA e prospecção comercial automatizada da Rote Solution.',
    objective: 'Encontrar empresas da região sem presença digital e transformá-las em clientes.',
    solution:
      'A prospecção pesquisa empresas da região num mapa e destaca as que ainda não têm site.',
    stack: ['React', 'TypeScript', 'APIs de mapas', 'AI Agents', 'LLMs'],
  },
  {
    slug: 'automacoes-fiscais-contabeis',
    title: 'Automações fiscais e contábeis',
    kind: 'Automação de processos',
    featured: true,
    summary: 'Rotinas fiscais e contábeis automatizadas para empresas e escritórios contábeis.',
    objective: 'Reduzir o trabalho manual e repetitivo nas rotinas fiscais e contábeis.',
    // Tecnologias e detalhes a informar (pending.ts): nada foi inventado aqui.
    stack: [],
  },
  {
    slug: 'rote-financeiro-pro',
    title: 'Rote Financeiro Pro',
    kind: 'Aplicativo desktop',
    summary:
      'Aplicativo de gestão financeira para Windows, com módulo comercial e dados guardados localmente.',
    stack: ['Tauri 2', 'Rust', 'SQLite', 'React', 'TypeScript'],
  },
  {
    slug: 'flowers-clinica',
    title: 'Flowers Clínica',
    kind: 'Site e agendamento online',
    status: 'em-desenvolvimento',
    summary:
      'Site institucional, agendamento em tempo real e painel administrativo para uma clínica de estética.',
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
  },
  {
    slug: 'isadora-fotografias',
    title: 'Isadora Fotografias',
    kind: 'Aplicação web',
    summary: 'Seleção e conversão automática de fotografias, tudo dentro do navegador.',
    stack: ['React', 'TypeScript', 'WebAssembly'],
  },
  {
    slug: 'agafarma-assis-brasil',
    title: 'Agafarma Assis Brasil',
    kind: 'Landing page',
    summary: 'Página de farmácia pensada para o celular, com tele-entrega e WhatsApp a um toque.',
    stack: ['React', 'TypeScript', 'Vite'],
  },
] satisfies Project[]

/** Textos do capítulo 04 */
export const projectsCopy = {
  lead: 'Automação, inteligência artificial e plataformas para empresas e escritórios contábeis.',
  others: 'Outros projetos',
}
