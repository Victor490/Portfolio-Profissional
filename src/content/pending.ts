import type { PendingItem } from '@/types/content'

/**
 * O que ainda precisa de confirmação do Victor.
 *
 * - `required: true` bloqueia `npm run check:publish` (e, com ele, o deploy).
 * - Os demais são opcionais: a informação fica fora da versão pública até ser
 *   confirmada, e o check só os lista como aviso.
 *
 * Remova o item ao confirmar. Revisado em 12/12/2026.
 */
export const pending = [
  // Trajetória
  {
    field: 'trajectory.foxter',
    note: 'TODO: período (mês/ano – mês/ano) e cargo exato na Foxter; o marcador da timeline passa de "Início" para o ano real.',
  },
  {
    field: 'trajectory.banrisul',
    note: 'TODO: período do desenvolvedor terceirizado no Banrisul (mês/ano – mês/ano, ou "atual").',
  },

  // Projetos
  {
    field: 'projects.status',
    note: 'TODO: status de Automações fiscais e contábeis e Rote Financeiro Pro (hoje sem selo).',
  },
  {
    field: 'projects.fiscais',
    note: 'Tecnologias dos executores do Levantamento de débitos e do Unificador EFD-Contribuições.',
  },
  {
    field: 'projects.images',
    note: 'TODO: enviar imagens/GIFs reais em public/projects/<slug>.webp (16:10) e descrever cada uma em imageAlt. Faltam todas: djsul, sulgas, agafarma-assis-brasil, isadora-fotografias, flowers-clinica, plataforma-rote-solution, rote-ofx-bot, agentes-ia-prospeccao, automacoes-fiscais-contabeis, rote-financeiro-pro.',
  },
  {
    field: 'projects.djsul-sulgas',
    note: 'TODO: tecnologias, link e resultado comprovado de DjSul e SulGas (hoje só a descrição do trabalho).',
  },
  {
    field: 'projects.repo',
    note: 'Links "Código": os repositórios são privados. Informe quais podem ser públicos.',
  },
  {
    field: 'projects.results',
    note: 'Resultados comprovados, se quiser exibi-los (ex.: o "10% de aumento no faturamento" da Agafarma citado no site da Rote).',
  },
  {
    field: 'projects.role',
    note: 'Sua participação em cada projeto, se quiser exibi-la nos detalhes técnicos.',
  },

  // Contato
  {
    field: 'contact',
    note: 'TODO: enviar o currículo em public/cv.pdf (o link "Baixar currículo (PDF)" aparece sozinho no próximo build). Instagram, se quiser exibi-lo.',
  },
] satisfies PendingItem[]
