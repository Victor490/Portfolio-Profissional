import type { CapabilityArea } from '@/types/content'

/**
 * Capítulo 06 — Competências. Sem níveis, notas ou porcentagens.
 *
 * `usedIn` liga a competência a onde ela aparece de fato (trajetória ou projetos do
 * levantamento). Itens sem `usedIn` foram informados pelo Victor e não têm projeto
 * público associado ainda: aparecem, mas não são interativos.
 */
export const capabilities = [
  {
    id: 'engenharia',
    title: 'Engenharia de software',
    practice:
      'Sistemas corporativos no setor bancário e produtos próprios, do navegador ao desktop.',
    items: [
      { name: 'Java', usedIn: ['Banrisul'] },
      { name: 'C#', usedIn: ['Banrisul'] },
      { name: 'JavaScript', usedIn: ['Banrisul', 'Projetos web'] },
      {
        name: 'TypeScript',
        usedIn: ['Plataforma Rote Solution', 'Rote Financeiro Pro', 'Flowers Clínica'],
      },
      {
        name: 'React',
        usedIn: ['Plataforma Rote Solution', 'Flowers Clínica', 'Isadora Fotografias'],
      },
      { name: 'HTML e CSS', usedIn: ['Projetos web'] },
    ],
  },
  {
    id: 'dados',
    title: 'Dados e infraestrutura',
    practice: 'Bancos corporativos no setor bancário e PostgreSQL nas plataformas web.',
    items: [
      { name: 'Oracle', usedIn: ['Banrisul'] },
      { name: 'IBM DB2', usedIn: ['Banrisul'] },
      { name: 'SQL' },
      { name: 'PostgreSQL', usedIn: ['Plataforma Rote Solution', 'Flowers Clínica'] },
      { name: 'Supabase', usedIn: ['Plataforma Rote Solution', 'Flowers Clínica'] },
      { name: 'Linux' },
    ],
  },
  {
    id: 'automacao',
    title: 'Automação e integração',
    practice: 'Robôs RPA, integração contínua e APIs para tirar trabalho repetitivo das pessoas.',
    items: [
      { name: 'UiPath', usedIn: ['Automação de importação OFX'] },
      { name: 'RPA', usedIn: ['Rote Solution', 'Automação de importação OFX'] },
      { name: 'APIs', usedIn: ['Prospecção comercial'] },
      { name: 'Jenkins', usedIn: ['Banrisul'] },
      { name: 'Azure DevOps' },
      { name: 'Agentes de IA' },
    ],
  },
  {
    id: 'modernizacao',
    title: 'Modernização tecnológica',
    practice: 'Migração de sistemas COBOL para Java em ambiente bancário.',
    items: [
      { name: 'COBOL', usedIn: ['Banrisul'] },
      { name: 'Sistemas legados', usedIn: ['Banrisul'] },
      { name: 'Integrações corporativas' },
      { name: 'Migração de sistemas', usedIn: ['Banrisul'] },
    ],
  },
  {
    id: 'negocios',
    title: 'Negócios e produtos digitais',
    practice: 'Produtos próprios e soluções sob medida pela Rote Solution.',
    items: [
      { name: 'Desenvolvimento de produtos', usedIn: ['Rote Financeiro Pro'] },
      { name: 'Automação empresarial', usedIn: ['Rote Solution'] },
      { name: 'Soluções SaaS', usedIn: ['Plataforma Rote Solution'] },
      { name: 'Desenvolvimento web', usedIn: ['Flowers Clínica', 'Agafarma Assis Brasil'] },
    ],
  },
] satisfies CapabilityArea[]
