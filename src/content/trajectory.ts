import type { Trajectory } from '@/types/content'

/**
 * Capítulo 04 — Trajetória.
 *
 * Fonte: informações enviadas pelo Victor em 12/12/2026. Nada aqui foi deduzido. O que
 * falta está marcado com "TODO: preencher": aparece em desenvolvimento e some em
 * produção (ver lib/todo.ts). Cada fase deve ter início e fim (ou "atual").
 *
 * Confidencialidade: sem nomes de sistemas, clientes, áreas internas ou dados.
 *
 * Para adicionar uma experiência, acrescente um objeto ao array, na ordem cronológica.
 * A seção se reorganiza sozinha (cena, índice e período).
 */
export const trajectory = {
  lead: 'Uma trajetória em constante evolução.',

  experiences: [
    {
      id: 'foxter',
      company: 'Foxter',
      area: 'Suporte de TI',
      roles: [],
      // TODO: trocar 'Início' pelo ano de entrada quando o período for informado
      period: { display: 'Início', detail: 'TODO: preencher período (mês/ano – mês/ano)' },
      summary:
        'O primeiro contato com a tecnologia corporativa, resolvendo problemas técnicos no dia a dia.',
      responsibilities: [
        'Suporte de TI em ambiente corporativo',
        'Resolução de problemas técnicos',
      ],
      skills: ['Tecnologia corporativa', 'Resolução de problemas'],
      technologies: [],
    },
    {
      id: 'banrisul',
      company: 'Banrisul',
      area: 'Engenharia de software bancário',
      roles: [
        { title: 'Estágio em desenvolvimento', period: 'mar. 2022 — mar. 2024' },
        {
          title: 'Desenvolvedor terceirizado',
          period: 'TODO: preencher (mês/ano – mês/ano, ou "atual")',
        },
      ],
      period: { display: '2022', detail: 'A partir de março de 2022' },
      summary:
        'A entrada no setor bancário. Do estágio à atuação como desenvolvedor terceirizado, em sistemas corporativos.',
      challenge: 'Modernizar sistemas COBOL para Java.',
      responsibilities: [
        'Desenvolvimento de sistemas corporativos',
        'Modernização de sistemas legados',
        'Integração contínua e automação com Jenkins',
      ],
      skills: ['Modernização de legados', 'Integração contínua', 'Metodologias ágeis'],
      technologies: ['Java', 'COBOL', 'C#', 'JavaScript', 'Oracle', 'IBM DB2', 'Jenkins'],
      // COBOL → Java em tipografia (sem código: nada de sistema real é mostrado)
      shift: { from: 'COBOL', to: 'Java' },
    },
    {
      id: 'rote-solution',
      company: 'Rote Solution',
      area: 'Atuação empresarial',
      // Confirmado pelo Victor em 12/12/2026 (em inglês: Software Engineer & Partner)
      roles: [{ title: 'Desenvolvedor de Software & Sócio', period: 'set. 2026 — atual' }],
      period: { display: '2026', detail: 'Desde setembro de 2026, em Porto Alegre' },
      summary:
        'Desenvolvimento de soluções, arquitetura de sistemas, infraestrutura cloud, automação e inteligência artificial nos processos de negócio. Como sócio, participo das decisões estratégicas e da evolução dos produtos.',
      responsibilities: [
        'Automação de processos empresariais e contábeis',
        'Desenvolvimento de plataformas web',
        'Integrações e inteligência artificial',
      ],
      skills: ['Automação de processos', 'RPA', 'Integrações', 'Inteligência artificial'],
      // Sem lista de tecnologias (decisão do Victor, 12/12/2026): os clientes dizem mais.
      technologies: [],
      // Informados pelo Victor em 12/12/2026, com autorização para exibir os nomes.
      clients: [
        {
          name: 'DjSul',
          work: 'Site, tráfego pago e atendimento por robô com IA',
          project: 'djsul',
        },
        { name: 'SulGas', work: 'Tráfego pago e gerenciamento', project: 'sulgas' },
      ],
    },
  ],

  closing: { lead: 'O próximo capítulo está sendo', build: 'construído.' },
} satisfies Trajectory
