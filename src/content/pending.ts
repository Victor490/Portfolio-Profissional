import type { PendingItem } from '@/types/content'

/**
 * Tudo o que precisa de confirmação do Victor antes de publicar.
 * `npm run check:publish` falha enquanto esta lista (ou as verificações automáticas
 * de scripts/check-publish.mjs) não estiver vazia. Remova o item ao confirmar.
 */
export const pending = [
  // Perfil

  // Trajetória
  { field: 'trajectory.foxter', note: 'Informar período (início e fim) e cargo exato na Foxter.' },
  {
    field: 'trajectory.banrisul',
    note: 'Informar início e fim do vínculo como desenvolvedor terceirizado e se ainda é atual (a empresa contratante só aparece se você quiser).',
  },
  {
    field: 'trajectory.rote',
    note: 'Informar ano de início da Rote Solution e seu papel (fundador, sócio…). O site exibe "Hoje" como período.',
  },
  {
    field: 'trajectory.completeness',
    note: 'Confirmar se há outras experiências profissionais a incluir.',
  },

  // Projetos
  {
    field: 'projects.authorization',
    note: 'Confirmar autorização para exibir os projetos de clientes: Flowers Clínica, Isadora Fotografias e Agafarma Assis Brasil.',
  },
  {
    field: 'projects.status',
    note: 'Informar o status de cada projeto (concluído, em desenvolvimento ou em validação). Hoje só a automação RPA e a Flowers Clínica têm selo ("em desenvolvimento", conforme os READMEs).',
  },
  {
    field: 'projects.links',
    note: 'Confirmar links públicos: rotesolution.com.br e agafarmaassisbrasil.com.br aparecem nos repositórios, mas não foram verificados.',
  },
  {
    field: 'projects.role',
    note: 'Descrever sua participação em cada projeto (a plataforma Rote Solution tem contribuições de outra pessoa no repositório).',
  },
  {
    field: 'projects.names',
    note: 'Confirmar o nome do produto: o repositório usa "Rote Financeiro Pro" (no briefing aparece "Rote Finance Pro").',
  },
  {
    field: 'projects.prospeccao',
    note: 'Agentes de IA: o código levantado faz a prospecção por mapa, sem agentes. Descrever o que os agentes fazem e com quais tecnologias (hoje: "AI Agents" e "LLMs", genéricos).',
  },
  {
    field: 'projects.fiscais',
    note: 'Automações fiscais e contábeis: informar tecnologias, o que automatizam e detalhes técnicos (não havia repositório para levantar).',
  },
  {
    field: 'projects.results',
    note: 'Resultados só com comprovação. Ex.: o site da Rote cita "10% de aumento no faturamento" da Agafarma: confirmar fonte e autorização para publicar.',
  },
  {
    field: 'projects.images',
    note: 'Enviar capturas reais e autorizadas (16:10) de cada projeto. Existem capturas em RoteSolution/design-preview e no anúncio do Rote Financeiro Pro: confirme se podem ser usadas.',
  },

  // Rote Solution
  {
    field: 'business.url',
    note: 'Confirmar o site oficial da Rote Solution (o repositório indica https://rotesolution.com.br/).',
  },

  // Contato
  {
    field: 'contact',
    note: 'Informar e-mail profissional, LinkedIn, GitHub (os repositórios usam o usuário Victor490), Instagram e o PDF do currículo.',
  },

  // Publicação
  { field: 'profile.url', note: 'Definir o domínio definitivo (canonical, Open Graph, sitemap).' },
] satisfies PendingItem[]
