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
    note: 'Período e cargo exato na Foxter (hoje o site mostra só a área: Suporte de TI).',
  },
  {
    field: 'trajectory.banrisul',
    note: 'Início e fim do vínculo como desenvolvedor terceirizado (hoje: "Após o estágio").',
  },

  // Projetos
  {
    field: 'projects.status',
    note: 'Status de Automações fiscais e contábeis, Rote Financeiro Pro, Isadora Fotografias e Agafarma Assis Brasil (hoje sem selo).',
  },
  {
    field: 'projects.fiscais',
    note: 'Tecnologias dos executores do Levantamento de débitos e do Unificador EFD-Contribuições.',
  },
  {
    field: 'projects.images',
    note: 'Capturas reais e autorizadas (16:10) para o preview dos projetos. Sem elas, o preview é tipográfico.',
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
    note: 'TODO: enviar o currículo em public/cv.pdf (o link \"Baixar currículo (PDF)\" aparece sozinho no próximo build). Instagram, se quiser exibi-lo.',
  },
] satisfies PendingItem[]
