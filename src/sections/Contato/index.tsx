import { useState } from 'react'
import { site } from '@/content/site'
import { ChapterOpening } from '@/components/layout/ChapterOpening'
import { Magnetic } from '@/components/motion/Magnetic'
import { TerminalPrompt } from '@/components/motion/TerminalPrompt'
import './contato.css'

type Channel = { label: string; value: string; href: string; external: boolean; download?: boolean }

/**
 * Capítulo 07 — Contato. A frase e os canais não têm animação de entrada: o contato
 * está disponível de imediato. Acima da frase, uma linha de terminal é digitada
 * (decorativa). E-mail e botão de copiar são magnéticos no desktop.
 * Só aparecem canais configurados em content/contact.ts.
 */
export function Contato() {
  const chapter = site.chapters[6]
  const { contact, business } = site
  const [copied, setCopied] = useState(false)

  if (!chapter) return null
  const titleId = `${chapter.id}-titulo`

  const channels: Channel[] = [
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
    contact.resume && {
      label: 'Currículo',
      value: 'Baixar PDF',
      href: contact.resume,
      external: false,
      download: true,
    },
  ].filter((c): c is Channel => Boolean(c))

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      // Sem permissão de área de transferência: o link mailto continua disponível
    }
  }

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

      {(contact.email || channels.length > 0) && (
        <div className="mt-16 grid-page md:mt-24">
          <div className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-4">
            {contact.email && (
              <div className="flex flex-col gap-3 border-t border-line py-8 md:flex-row md:items-baseline md:justify-between">
                <Magnetic strength={0.18} className="self-start">
                  <a
                    href={`mailto:${contact.email}`}
                    className="contact-email text-title text-paper"
                  >
                    {contact.email}
                  </a>
                </Magnetic>
                <Magnetic className="self-start">
                  <button type="button" onClick={copyEmail} className="text-link">
                    {copied ? 'E-mail copiado' : 'Copiar e-mail'}
                  </button>
                </Magnetic>
                <span className="sr-only" aria-live="polite">
                  {copied ? 'E-mail copiado para a área de transferência' : ''}
                </span>
              </div>
            )}
            {channels.length > 0 && (
              <ul className="flex flex-col">
                {channels.map((c) => (
                  <li key={c.label} className="border-t border-line">
                    <a
                      href={c.href}
                      {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                      {...(c.download ? { download: '' } : {})}
                      className="contact-row group flex min-h-16 items-baseline justify-between gap-6 py-5"
                    >
                      <span className="text-lead text-paper">{c.label}</span>
                      <span className="text-body text-silver group-hover:text-paper">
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

      {import.meta.env.DEV && !contact.email && channels.length === 0 && (
        <p className="mt-12 px-margin text-caption text-silver/70">
          Nenhum canal configurado: preencha src/content/contact.ts (só aparece em desenvolvimento).
        </p>
      )}
    </section>
  )
}

function prettyUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}
