import type { Stack } from '@/types/content'

/**
 * Capítulo 05 — Stack tecnológica. Categorias e tecnologias definidas pelo Victor em
 * 12/12/2026. Sem níveis, notas ou porcentagens: só o que ele usa.
 * Os nomes das categorias ficam em inglês, como no mercado (`lang="en"` no HTML).
 */
export const stack = {
  lead: 'Seis áreas, do sistema legado à inteligência artificial.',
  categories: [
    {
      id: 'software-engineering',
      title: 'Software Engineering',
      items: ['Java', 'C#', 'Python', 'TypeScript', 'JavaScript', 'COBOL'],
    },
    {
      id: 'front-end',
      title: 'Front-end',
      items: ['React', 'Vite', 'Tailwind CSS', 'HTML', 'CSS'],
    },
    {
      id: 'cloud-infrastructure',
      title: 'Cloud & Infrastructure',
      items: ['Supabase', 'Vercel', 'Linux', 'GitHub', 'Jenkins', 'Azure DevOps'],
    },
    {
      id: 'database-engineering',
      title: 'Database Engineering',
      items: ['PostgreSQL', 'Oracle', 'IBM DB2', 'SQLite', 'PL/SQL'],
    },
    {
      id: 'automation-ai',
      title: 'Automation & AI',
      items: ['UiPath', 'Orchestrator', 'RPA', 'LLMs', 'AI Agents'],
    },
    {
      id: 'architecture-security',
      title: 'Architecture & Security',
      items: ['REST APIs', 'RBAC', 'RLS', 'Multi-tenancy', 'Observability'],
    },
  ],
} satisfies Stack
