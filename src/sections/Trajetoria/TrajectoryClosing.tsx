type Props = {
  lead: string
  build: string
}

/**
 * Encerramento: a última palavra se "constrói" enquanto a página rola
 * (largura 62 → 125, via GSAP). Sem animação, ela já está completa.
 */
export function TrajectoryClosing({ lead, build }: Props) {
  return (
    <div data-closing className="mt-chapter grid-page">
      <p className="col-span-4 text-statement md:col-span-7 md:col-start-2 lg:col-span-10 lg:col-start-3">
        <span className="closing-lead block">{lead}</span>
        <span data-closing-build className="closing-build block">
          {build}
        </span>
      </p>
    </div>
  )
}
