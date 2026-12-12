import type { Stack } from '@/types/content'

/**
 * Capítulo 05 — Stack tecnológica. Categorias e tecnologias definidas pelo Victor em
 * 12/12/2026. Sem níveis, notas ou porcentagens: só o que ele usa.
 * Categorias em português; nomes de tecnologias como são.
 * Só ferramentas e linguagens (Victor, 12/12/2026): conceitos como RBAC, RLS,
 * multiempresa e observabilidade aparecem nos projetos onde foram aplicados.
 */
export const stack = {
  lead: 'Cinco áreas, do sistema legado à inteligência artificial.',
  categories: [
    {
      id: 'linguagens',
      title: 'Linguagens',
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
  ],
} satisfies Stack
