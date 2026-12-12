import type { Stack } from '@/types/content'

/**
 * Capítulo 05 — Stack tecnológica. Categorias e tecnologias definidas pelo Victor em
 * 12/12/2026. Sem níveis, notas ou porcentagens: só o que ele usa.
 * Categorias em português; nomes de tecnologias como são.
 */
export const stack = {
  lead: 'Seis áreas, do sistema legado à inteligência artificial.',
  categories: [
    {
      id: 'software-engineering',
      title: 'Engenharia de software',
      items: ['Java', 'C#', 'Python', 'TypeScript', 'JavaScript', 'COBOL'],
    },
    {
      id: 'front-end',
      title: 'Front-end',
      items: ['React', 'Vite', 'Tailwind CSS', 'HTML', 'CSS'],
    },
    {
      id: 'cloud-infrastructure',
      title: 'Nuvem e infraestrutura',
      items: ['Supabase', 'Vercel', 'Linux', 'GitHub', 'Jenkins', 'Azure DevOps'],
    },
    {
      id: 'database-engineering',
      title: 'Bancos de dados',
      items: ['PostgreSQL', 'Oracle', 'IBM DB2', 'SQLite', 'PL/SQL'],
    },
    {
      id: 'automation-ai',
      title: 'Automação e IA',
      items: ['UiPath', 'Orchestrator', 'RPA', 'LLMs', 'Agentes de IA'],
    },
    {
      id: 'architecture-security',
      title: 'Arquitetura e segurança',
      items: ['REST APIs', 'RBAC', 'RLS', 'Multi-tenancy', 'Observability'],
    },
  ],
} satisfies Stack
