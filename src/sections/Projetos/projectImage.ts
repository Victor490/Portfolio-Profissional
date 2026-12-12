import type { Project } from '@/types/content'

/** Há imagem em public/projects/<slug>.webp neste build? (confidencial: nunca) */
export function hasProjectImage(project: Project): boolean {
  return !project.confidential && __PROJECT_IMAGES__.includes(project.slug)
}
