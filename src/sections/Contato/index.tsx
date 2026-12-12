import { site } from '@/content/site'
import { cn } from '@/lib/cn'
import { ChapterOpening } from '@/components/layout/ChapterOpening'
import { TerminalPrompt } from '@/components/motion/TerminalPrompt'
import './contato.css'

type Channel = {
  label: string
  value: string
  href: string
  external: boolean
  download?: boolean
  /** E-mail e WhatsApp: em destaque, acima dos demais */
  primary?: boolean
}

/**
 * Capítulo 06 — Contato. A frase e os canais não têm animação de entrada: o contato
 * está disponível de imediato. Acima da frase, uma linha de terminal é digitada
 * (decorativa). E-mail e WhatsApp vêm primeiro, em destaque (o valor em tipo grande);
 * LinkedIn, GitHub, Rote Solution e currículo seguem em linhas menores.
 * Só aparecem canais configurados em content/contact.ts.
 */
export function Contato() {
  const chapter = site.chapters.find((c) => c.id === 'contato')
  const { contact, business } = site

  if (!chapter) return null
  const titleId = `${chapter.id}-titulo`

  const whatsapp = contact.whatsapp.number.replace(/\D/g, '')
  const candidates: (Channel | false | '')[] = [
    contact.email && {
      label: 'E-mail',
      value: contact.email,
      href: `mailto:${contact.email}`,
      external: false,
      primary: true,
    },
    whatsapp && {
      label: 'WhatsApp',
      value: formatPhone(whatsapp),
      href: `https://wa.me/${whatsapp}?text=${encodeURIComponent(contact.whatsapp.message)}`,
      external: true,
      primary: true,
    },
    contact.linkedin && {
      label: 'LinkedIn',
      value: prettyUrl(contact.linkedin),
      href: contact.linkedin,
      external: true,
    },
    contact.github && {
      label: 'GitHub',
      value: prettyUrl(contact.github),
      href: contact.github,
      external: true,
    },
    contact.instagram && {
      label: 'Instagram',
      value: prettyUrl(contact.instagram),
      href: contact.instagram,
      external: true,
    },
    business.url && {
      label: business.name,
      value: prettyUrl(business.url),
      href: business.url,
      external: true,
    },
    // Só com o arquivo em public/cv.pdf no build (ver vite.config.ts)
    contact.resume &&
      __HAS_CV__ && {
        label: 'Currículo',
        value: 'Baixar currículo (PDF)',
        href: contact.resume,
        external: false,
        download: true,
      },
  ]
  const channels = candidates.filter((c): c is Channel => Boolean(c))

  return (
    <section
      id={chapter.id}
      data-chapter
      aria-labelledby={titleId}
      className="relative pt-chapter pb-16 outline-none md:pb-24"
    >
      <ChapterOpening chapter={chapter} titleId={titleId} />

      <TerminalPrompt
        prompt={contact.terminal.prompt}
        command={contact.email ? `${contact.terminal.command} --email` : contact.terminal.command}
        className="mt-chapter px-margin"
      />

      <p className="contact-statement mt-6 px-margin md:mt-8">
        <span className="contact-lead block">{site.contact.statement.lead}</span>
        <span className="contact-key block">{site.contact.statement.key}</span>
      </p>

      {channels.length > 0 && (
        <div className="mt-16 grid-page md:mt-24">
          <div className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-4">
            {channels.length > 0 && (
              <ul className="flex flex-col">
                {channels.map((c) => (
                  <li key={c.label} className="border-t border-line">
                    <a
                      href={c.href}
                      {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                      {...(c.download ? { download: '' } : {})}
                      className={cn(
                        'contact-row group flex gap-x-6',
                        c.primary
                          ? 'contact-row-primary flex-col gap-y-1 py-6 md:flex-row md:items-baseline md:justify-between md:py-8'
                          : 'min-h-16 items-baseline justify-between py-5',
                      )}
                    >
                      <span
                        className={c.primary ? 'text-body text-silver' : 'text-lead text-paper'}
                      >
                        {c.label}
                      </span>
                      <span
                        className={
                          c.primary
                            ? 'contact-value text-paper group-hover:text-tungsten'
                            : 'text-body text-silver group-hover:text-paper'
                        }
                      >
                        {c.value}
                        {c.external && <span className="sr-only"> (abre em nova aba)</span>}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {import.meta.env.DEV && channels.length === 0 && (
        <p className="mt-12 px-margin text-caption text-silver/70">
          Nenhum canal configurado: preencha src/content/contact.ts (só aparece em desenvolvimento).
        </p>
      )}
    </section>
  )
}

/** 5551999999999 → +55 51 99999-9999 (outros formatos: só com o +) */
function formatPhone(digits: string): string {
  const br = /^55(\d{2})(\d{4,5})(\d{4})$/.exec(digits)
  return br ? `+55 ${br[1]} ${br[2]}-${br[3]}` : `+${digits}`
}

function prettyUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}
