import type { Plugin } from 'vite'
import { capabilities } from '../src/content/capabilities.ts'
import { contact } from '../src/content/contact.ts'
import { profile } from '../src/content/profile.ts'

/**
 * Metadados de SEO gerados a partir de src/content (fonte única).
 *
 * Tudo o que depende do domínio (canonical, og:url, og:image, twitter:image, url do
 * JSON-LD, sitemap.xml e a linha Sitemap do robots.txt) só é gerado quando
 * `profile.url` estiver preenchido. Sem domínio confirmado, nada aponta para um
 * endereço errado.
 */

const OG_IMAGE = '/og/og-image.jpg'

const escapeHtml = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

export function seoMeta() {
  const name = `${profile.name.first} ${profile.name.last}`
  const title = `${name} — ${profile.role}`
  const url = profile.url.replace(/\/+$/, '')
  const sameAs = [contact.linkedin, contact.github, contact.instagram].filter(Boolean)

  const meta: Record<string, string>[] = [
    { name: 'description', content: profile.description },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'pt_BR' },
    { property: 'og:site_name', content: name },
    { property: 'og:title', content: title },
    { property: 'og:description', content: profile.description },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: profile.description },
  ]
  if (url) {
    meta.push(
      { property: 'og:url', content: `${url}/` },
      { property: 'og:image', content: `${url}${OG_IMAGE}` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: `${name}, ${profile.role}` },
      { name: 'twitter:image', content: `${url}${OG_IMAGE}` },
    )
  }

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle: profile.role,
    description: profile.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location.split(',')[0]?.trim(),
      addressRegion: profile.location.split(',')[1]?.trim(),
      addressCountry: 'BR',
    },
    knowsAbout: capabilities.flatMap((area) => area.items.map((item) => item.name)),
    ...(url && { url: `${url}/`, image: `${url}${OG_IMAGE}` }),
    ...(sameAs.length > 0 && { sameAs }),
  }

  return { title, url, meta, person }
}

export function seo(): Plugin {
  return {
    name: 'portfolio-seo',
    transformIndexHtml() {
      const { title, url, meta, person } = seoMeta()
      return [
        { tag: 'title', children: escapeHtml(title), injectTo: 'head' },
        ...meta.map((attrs) => ({ tag: 'meta', attrs, injectTo: 'head' as const })),
        ...(url
          ? [
              {
                tag: 'link',
                attrs: { rel: 'canonical', href: `${url}/` },
                injectTo: 'head' as const,
              },
            ]
          : []),
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          // "<" escapado para que nenhum texto feche a tag <script>
          children: JSON.stringify(person).replaceAll('<', '\\u003c'),
          injectTo: 'head',
        },
      ]
    },
    generateBundle() {
      const { url } = seoMeta()
      const robots = [
        'User-agent: *',
        'Allow: /',
        ...(url ? ['', `Sitemap: ${url}/sitemap.xml`] : []),
      ]
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${robots.join('\n')}\n` })
      if (url) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}/</loc></url>
</urlset>
`,
        })
      }
    },
  }
}
