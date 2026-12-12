import type { ProjectStatus } from '@/types/content'
import { cn } from '@/lib/cn'
import { STATUS_LABEL } from './projectDetails'

type Props = { status?: ProjectStatus; className?: string }

/**
 * Status do projeto: o texto sempre presente (nunca só a cor) e um marcador que muda
 * de forma: tungstênio (em produção), cheio (concluído), meio cheio (em desenvolvimento),
 * vazado (em validação).
 * Sem status confirmado, nada aparece.
 */
export function StatusBadge({ status, className }: Props) {
  if (!status) return null
  return (
    <p data-status={status} className={cn('status-badge text-caption text-paper', className)}>
      <span aria-hidden="true" className="status-mark" />
      {STATUS_LABEL[status]}
    </p>
  )
}
