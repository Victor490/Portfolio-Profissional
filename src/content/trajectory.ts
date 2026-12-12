import type { Trajectory } from '@/types/content'

/**
 * Capítulo 03 — Trajetória.
 *
 * Fonte: informações enviadas pelo Victor em 12/12/2026. Nada aqui foi deduzido: o que
 * não foi informado (datas e cargo na Foxter, datas do vínculo terceirizado) fica de fora
 * e está listado em pending.ts como opcional.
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
      // Datas não informadas: o período gráfico marca o ponto de partida.
      period: { display: 'Início' },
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
        // Início e fim do vínculo terceirizado não informados.
        { title: 'Desenvolvedor terceirizado', period: 'Após o estágio' },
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
        { name: 'DjSul', work: 'Site, tráfego pago e atendimento por robô com IA' },
        { name: 'SulGas', work: 'Tráfego pago e gerenciamento' },
      ],
    },
  ],

  closing: { lead: 'O próximo capítulo está sendo', build: 'construído.' },
} satisfies Trajectory
