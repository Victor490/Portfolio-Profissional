import type { Trajectory } from '@/types/content'

/**
 * Capítulo 03 — Trajetória.
 *
 * Fonte: informações preliminares enviadas pelo Victor em 12/12/2026. Nada aqui foi
 * deduzido: o que não foi informado (datas da Foxter, fim do vínculo terceirizado, início
 * da Rote Solution, cargos exatos) fica de fora e está listado em pending.ts.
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
      area: 'Desenvolvimento de sistemas',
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
      // Exemplo genérico escrito para o site (soma com desconto). Não vem de nenhum
      // sistema do banco: a legenda deixa isso explícito.
      showcase: {
        caption:
          'Exemplo ilustrativo, escrito para este site. Não é código de nenhum sistema real.',
        from: {
          language: 'COBOL',
          syntax: 'cobol',
          lines: [
            'CALCULAR-TOTAL.',
            '    MOVE ZERO TO WS-TOTAL',
            '    PERFORM VARYING WS-I FROM 1 BY 1',
            '            UNTIL WS-I > WS-QTD',
            '        ADD WS-VALOR(WS-I) TO WS-TOTAL',
            '    END-PERFORM',
            '    IF WS-TOTAL > WS-LIMITE',
            '        MULTIPLY WS-FATOR BY WS-TOTAL',
            '    END-IF.',
          ],
        },
        to: {
          language: 'Java',
          syntax: 'java',
          lines: [
            'BigDecimal calcularTotal(List<BigDecimal> valores) {',
            '    BigDecimal total = valores.stream()',
            '        .reduce(BigDecimal.ZERO, BigDecimal::add);',
            '    if (total.compareTo(limite) > 0) {',
            '        total = total.multiply(fator);',
            '    }',
            '    return total;',
            '}',
          ],
        },
      },
    },
    {
      id: 'rote-solution',
      company: 'Rote Solution',
      area: 'Empreendedorismo',
      // Papel na empresa (fundador? sócio?) não informado.
      roles: [],
      period: { display: 'Hoje' },
      summary: 'Empreendedorismo e desenvolvimento de soluções tecnológicas para empresas.',
      responsibilities: [
        'Automação de processos empresariais e contábeis',
        'Desenvolvimento de plataformas web',
        'Integrações e inteligência artificial',
      ],
      skills: ['Automação de processos', 'RPA', 'Integrações', 'Inteligência artificial'],
      technologies: ['UiPath'],
    },
  ],

  closing: { lead: 'O próximo capítulo está sendo', build: 'construído.' },
} satisfies Trajectory
