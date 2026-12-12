import type { Business } from '@/types/content'

/**
 * Capítulo 05 — Empreendedorismo (Rote Solution).
 * Sem faturamento, número de clientes, economia ou crescimento: nada disso foi informado.
 */
export const business = {
  name: 'Rote Solution',
  statement: 'Tecnologia sob medida para o que a empresa realmente precisa.',
  // Papel exato (fundador? sócio?) a confirmar: enquanto vazio, não aparece.
  role: '',
  intro:
    'A Rote Solution é onde a engenharia vira negócio: automação, sistemas e inteligência artificial aplicados a problemas reais de empresas.',
  services: [
    {
      title: 'Automação de processos',
      text: 'Rotinas empresariais repetitivas executadas por robôs (RPA) e integrações.',
    },
    {
      title: 'Automação contábil',
      text: 'Processos contábeis automatizados, como a importação de extratos bancários.',
    },
    {
      title: 'Sistemas personalizados',
      text: 'Software desenhado em torno da operação de cada empresa.',
    },
    {
      title: 'IA aplicada a negócios',
      text: 'Agentes e modelos de inteligência artificial integrados ao trabalho de todo dia.',
    },
    {
      title: 'Integrações',
      text: 'Sistemas que conversam entre si, sem retrabalho manual.',
    },
    {
      title: 'Soluções web',
      text: 'Plataformas e sites que sustentam a transformação digital do negócio.',
    },
  ],
  // Site oficial a confirmar: enquanto vazio, o link não aparece.
  url: '',
} satisfies Business
