import { site } from '@/content/site'
import { scrollToId } from '@/lib/scroll'
import './footer.css'

// Calculado uma vez, fora do render (o ano não muda durante a visita)
const YEAR = new Date().getFullYear()

/**
 * Rodapé: o nome atravessa a largura inteira, com o mesmo contraste do hero,
 * e uma linha de serviço com o retorno ao início.
 */
export function Footer() {
  return (
    <footer className="border-t border-line">
      <div aria-hidden="true" className="@container overflow-hidden px-margin pt-12 md:pt-16">
        <p className="footer-name select-none" translate="no">
          <span className="footer-first">{site.name.first}</span>
          <span className="footer-last">{site.name.last}</span>
        </p>
      </div>
      <div className="flex flex-col gap-2 px-margin pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-caption text-silver md:flex-row md:items-center md:justify-between md:gap-8">
        <p>
          © {YEAR} {site.name.first} {site.name.last}
        </p>
        <p>{site.location}</p>
        <a
          href="#inicio"
          onClick={(event) => {
            event.preventDefault()
            scrollToId('inicio')
          }}
          className="text-link self-start text-caption md:self-auto"
        >
          Voltar ao início
        </a>
      </div>
    </footer>
  )
}
