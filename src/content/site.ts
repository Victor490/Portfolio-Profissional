import { business } from './business'
import { capabilities } from './capabilities'
import { chapters } from './chapters'
import { contact } from './contact'
import { pending } from './pending'
import { presentation } from './presentation'
import { profile } from './profile'
import { projects } from './projects'
import { trajectory } from './trajectory'

/**
 * Ponto único de leitura do conteúdo. Cada assunto mora no próprio arquivo
 * (ver docs/conteudo.md); este módulo só os reúne.
 */
export const site = {
  ...profile,
  presentation,
  trajectory,
  projects,
  business,
  capabilities,
  contact,
  chapters,
  pending,
}
