import type { Project } from '@/types/content'

/**
 * Capítulo 03 — Projetos.
 *
 * Fontes: levantamento somente leitura dos repositórios do Victor (12/12/2026) e as
 * informações técnicas enviadas por ele no mesmo dia. Autorização dos clientes para
 * exibir nomes confirmada pelo Victor em 12/12/2026.
 *
 * Ordem (Victor, 12/12/2026): primeiro o que está entregue ou em produção para clientes
 * reais; depois o que está em desenvolvimento ou validação. A ordem do array é a do site.
 *
 * No card: nome, uma frase, tecnologias, status e, quando houver, imagem
 * (public/projects/<slug>.webp), números em destaque, impacto e links. Objetivo,
 * arquitetura e o restante ficam nos detalhes técnicos (abertos a pedido).
 *
 * Status: 'concluido', 'em-desenvolvimento' ou 'em-validacao'. Sem status confirmado,
 * nenhum selo aparece. Resultados: só com comprovação (estimativas são marcadas como tal).
 *
 * Preview no cursor (desktop): só capturas reais e autorizadas, em /public/projects/<slug>/.
 * Sem elas, o preview é tipográfico.
 */
export const projects = [
  {
    slug: 'djsul',
    title: 'DjSul',
    kind: 'Site, tráfego e atendimento com IA',
    status: 'em-producao',
    summary: 'Site, tráfego pago e atendimento por robô com IA para a DjSul.',
    imageAlt: 'TODO: descrever a imagem do site da DjSul',
    // TODO: preencher tecnologias e link do site (não informados)
    stack: [],
  },
  {
    slug: 'sulgas',
    title: 'SulGas',
    kind: 'Tráfego pago',
    status: 'em-producao',
    summary: 'Tráfego pago e gerenciamento para a SulGas.',
    imageAlt: 'TODO: descrever a imagem da SulGas',
    // TODO: preencher ferramentas usadas e resultado comprovado, se houver
    stack: [],
  },
  {
    slug: 'agafarma-assis-brasil',
    title: 'Agafarma Assis Brasil',
    kind: 'Landing page',
    summary: 'Página de farmácia pensada para o celular, com tele-entrega e WhatsApp a um toque.',
    status: 'em-producao',
    links: { live: 'https://www.agafarmaassisbrasil.com.br' },
    imageAlt: 'TODO: descrever a imagem da landing page da Agafarma Assis Brasil',
    stack: ['React', 'TypeScript', 'Vite'],
  },
  {
    slug: 'isadora-fotografias',
    title: 'Isadora Fotografias',
    kind: 'Aplicação web',
    summary: 'Seleção e conversão automática de fotografias, tudo dentro do navegador.',
    status: 'em-producao',
    links: { live: 'https://isafotografias.vercel.app' },
    imageAlt: 'TODO: descrever a imagem da aplicação Isadora Fotografias',
    stack: ['React', 'TypeScript', 'WebAssembly'],
  },
  {
    slug: 'flowers-clinica',
    title: 'Flowers Clínica',
    kind: 'Sistema full-stack',
    status: 'em-desenvolvimento',
    links: { live: 'https://flowerclinica.vercel.app' },
    imageAlt: 'TODO: descrever a imagem do site da Flowers Clínica',
    summary:
      'Site, agendamento em tempo real e painel administrativo para uma clínica de estética.',
    sections: [
      {
        term: 'Arquitetura',
        list: [
          'Front-end React com back-end Supabase (PostgreSQL, Auth e Realtime)',
          'Modelagem relacional com migrations versionadas',
          'Conflitos de horário impedidos no próprio banco',
        ],
      },
      {
        term: 'Segurança e gestão',
        list: [
          'Autenticação e acesso ao painel por perfil',
          'Row Level Security em todas as tabelas e trilha de auditoria',
          'Gerenciamento de pacientes e agenda no painel',
        ],
      },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    slug: 'plataforma-rote-solution',
    title: 'Plataforma Rote Solution',
    kind: 'Plataforma empresarial',
    status: 'em-desenvolvimento',
    summary:
      'Plataforma modular de automação empresarial, com arquitetura multiempresa, segurança granular e monitoramento de eficiência operacional.',
    objective:
      'Reunir num só lugar o que a Rote Solution entrega a empresas e escritórios contábeis.',
    context: 'Em desenvolvimento, com ambiente de produção configurado no Supabase Cloud.',
    sections: [
      {
        term: 'Arquitetura',
        list: [
          'Multiempresa, com isolamento dos dados de cada empresa',
          'Row Level Security e controle de acesso por perfis (RBAC)',
          'Visibilidade de informações financeiras controlada por perfil',
        ],
      },
      {
        term: 'Operação',
        list: [
          'Autenticação, convite e ativação de usuários',
          'Telemetria e indicadores operacionais',
          'Migrations versionadas; ambientes de desenvolvimento e produção',
        ],
      },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'SQL', 'RLS', 'RBAC'],
  },
  {
    slug: 'rote-ofx-bot',
    title: 'Rote OFX Bot',
    kind: 'RPA com UiPath',
    status: 'em-validacao',
    summary:
      'Robô UiPath para importar extratos bancários em OFX no Domínio Contabilidade, com validação de contas e tratamento de duplicidades.',
    objective: 'Tirar da equipe contábil a importação e a conferência manual de extratos.',
    context:
      'Simulação concluída localmente, com arquivos OFX fictícios e cenários de teste. O pacote versionado foi publicado no UiPath Orchestrator. A execução em clientes ainda está em validação.',
    sections: [
      {
        term: 'Recursos',
        list: [
          'Validação das contas contábeis antes da importação',
          'Tratamento de lançamentos duplicados',
          'Configuração externa, sem alterar o robô',
        ],
      },
    ],
    stack: ['UiPath Studio', 'UiPath Orchestrator', 'VB.NET', '.NET', 'UI Automation'],
  },
  {
    slug: 'agentes-ia-prospeccao',
    title: 'Agentes de IA e prospecção automatizada',
    kind: 'Automação e agentes',
    status: 'em-validacao',
    summary:
      'Agentes especializados para descobrir, analisar e qualificar oportunidades comerciais, com CRM próprio e mecanismos de resiliência.',
    objective: 'Encontrar empresas com potencial e preparar a abordagem comercial.',
    context:
      'Protótipo funcional em validação, com execução em infraestrutura local e agentes organizados no OpenBot. O desenvolvimento e a publicação de sites continuam sob controle humano.',
    sections: [
      {
        term: 'Implementado',
        list: [
          'CRM próprio em SQLite, com WAL',
          'Descoberta de empresas com OpenStreetMap e Overpass API',
          'Classificação, qualificação e deduplicação de oportunidades',
          'Agendamento de tarefas e controle de cotas',
          'Cache, circuit breaker, retry com backoff e fallback',
          'Dashboard operacional e aprovação humana nas etapas críticas',
        ],
      },
      {
        term: 'Agentes definidos na arquitetura',
        list: [
          'Descoberta de empresas',
          'Análise de presença digital',
          'Qualificação de oportunidades',
          'Propostas visuais',
          'Propostas comerciais',
        ],
      },
    ],
    stack: ['OpenBot', 'Python', 'SQLite', 'Vite', 'OpenStreetMap', 'Overpass API'],
  },
  {
    slug: 'automacoes-fiscais-contabeis',
    title: 'Automações fiscais e contábeis',
    kind: 'Automação fiscal',
    summary:
      'Automação de rotinas fiscais e contábeis, com processamento de dados empresariais e medição de eficiência operacional.',
    objective: 'Reduzir o trabalho manual e repetitivo nas rotinas fiscais e contábeis.',
    // Estimativas do esforço manual que a automação assume (informadas pelo Victor):
    // não são resultados medidos de economia.
    metrics: [
      { value: '10 min', label: 'por CNPJ no levantamento de débitos' },
      { value: '4 h', label: 'por filial na unificação da EFD-Contribuições' },
    ],
    metricsNote: 'Esforço manual estimado por execução, hoje feito pelo robô.',
    sections: [
      {
        term: 'Módulos',
        list: [
          'Levantamento de débitos empresariais, a partir de informações do Calima Pro',
          'Unificador EFD-Contribuições, que junta os arquivos fiscais de várias filiais',
        ],
      },
      {
        term: 'Gerenciamento',
        text: 'Plataforma centralizada com telemetria de cada execução: duração, status e estimativa de eficiência.',
      },
    ],
    // Tecnologias dos executores a confirmar (pending.ts): aqui só a infraestrutura.
    stack: ['Supabase', 'PostgreSQL', 'SQL', 'Telemetria'],
  },
  {
    slug: 'rote-financeiro-pro',
    title: 'Rote Financeiro Pro',
    kind: 'Aplicativo desktop',
    summary:
      'Aplicativo de gestão financeira para Windows, com módulo comercial e dados guardados localmente.',
    stack: ['Tauri 2', 'Rust', 'SQLite', 'React', 'TypeScript'],
  },
] satisfies Project[]

/** Textos do capítulo 04 */
export const projectsCopy = {
  lead: 'Entregas para clientes primeiro; depois, os produtos da Rote Solution em desenvolvimento.',
}
