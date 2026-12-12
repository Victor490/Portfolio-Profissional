import { openPage } from './helpers.ts'
import { expect, test } from '@playwright/test'
import { chapters } from '../../src/content/chapters.ts'
import { contact } from '../../src/content/contact.ts'
import { profile } from '../../src/content/profile.ts'

// Os testes rodam sem os tipos do DOM: o código de página vai como string em evaluate().

test('os seis capítulos existem, na ordem, com o título do conteúdo', async ({ page }) => {
  await openPage(page, '/')
  const ids = await page.evaluate<string[]>(
    `[...document.querySelectorAll('main section[data-chapter], main > section')].map(s => s.id).filter(Boolean)`,
  )
  const expected = chapters.filter((c) => c.available).map((c) => c.id)
  expect(ids.filter((id) => expected.includes(id))).toEqual(expected)

  for (const chapter of chapters.filter((c) => c.available && c.id !== 'inicio')) {
    await expect(
      page.locator(`section#${chapter.id}`).getByRole('heading', { level: 2, name: chapter.title }),
    ).toHaveCount(1)
  }
})

test('hierarquia de títulos sem saltos e um único h1', async ({ page }) => {
  await openPage(page, '/')
  const levels = await page.evaluate<number[]>(
    `[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')]
      .filter(h => !h.closest('dialog:not([open])'))
      .map(h => Number(h.tagName[1]))`,
  )
  expect(levels.filter((l) => l === 1)).toHaveLength(1)
  expect(levels[0]).toBe(1)
  for (let i = 1; i < levels.length; i++) {
    expect(
      levels[i]! - levels[i - 1]!,
      `salto de h${levels[i - 1]} para h${levels[i]}`,
    ).toBeLessThanOrEqual(1)
  }
})

test('landmarks e link para pular ao conteúdo', async ({ page, browserName }) => {
  await openPage(page, '/')
  await expect(page.locator('header')).toHaveCount(1)
  await expect(page.locator('main')).toHaveCount(1)
  await expect(page.locator('footer')).toHaveCount(1)
  const skip = page.getByRole('link', { name: 'Pular para o conteúdo' })
  await expect(skip).toHaveAttribute('href', '#conteudo')
  // No Safari, Tab só percorre links com a opção do sistema ativada
  if (browserName === 'webkit') return
  await page.keyboard.press('Tab')
  await expect(skip).toBeFocused()
})

test('nenhum link vazio, fictício ou quebrado', async ({ page }) => {
  await openPage(page, '/')
  const links = await page.evaluate<{ href: string; text: string; target: string; rel: string }[]>(
    `[...document.querySelectorAll('a')].map(a => ({
      href: a.getAttribute('href') ?? '', text: (a.getAttribute('aria-label') || a.textContent || '').trim(),
      target: a.target, rel: a.rel }))`,
  )
  expect(links.length).toBeGreaterThan(0)
  for (const link of links) {
    expect(link.href, `link sem destino: "${link.text}"`).not.toMatch(/^(|#|javascript:.*)$/)
    expect(link.text, `link sem nome acessível: ${link.href}`).not.toBe('')
    if (link.href.startsWith('#')) {
      const exists = await page.evaluate<boolean>(
        `!!document.getElementById(${JSON.stringify(link.href.slice(1))})`,
      )
      expect(exists, `âncora inexistente: ${link.href}`).toBe(true)
    }
    if (link.target === '_blank') expect(link.rel).toMatch(/noreferrer|noopener/)
  }
})

test('nenhum marcador de pendência visível ao visitante', async ({ page }) => {
  await openPage(page, '/')
  const text = await page.evaluate<string>('document.body.innerText')
  for (const word of [
    'TODO',
    'pendente',
    'Pendente',
    'placeholder',
    'Lorem',
    'undefined',
    'null',
    'NaN',
  ]) {
    expect(text, `texto proibido na página: ${word}`).not.toContain(word)
  }
})

test('metadados de SEO vêm do conteúdo e respeitam o domínio', async ({ page }) => {
  await openPage(page, '/')
  await expect(page).toHaveTitle(`${profile.name.first} ${profile.name.last} — ${profile.role}`)
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    profile.description,
  )
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1)
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content',
    'summary_large_image',
  )

  const person = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}',
  ) as { '@type'?: string; name?: string; url?: string }
  expect(person['@type']).toBe('Person')
  expect(person.name).toBe(`${profile.name.first} ${profile.name.last}`)

  // Sem domínio confirmado, nada pode apontar para um endereço
  const gated = page.locator(
    'link[rel="canonical"], meta[property="og:url"], meta[property="og:image"], meta[name="twitter:image"]',
  )
  if (profile.url) {
    await expect(gated).toHaveCount(4)
    expect(person.url).toBe(`${profile.url}/`)
  } else {
    await expect(gated).toHaveCount(0)
    expect(person.url).toBeUndefined()
  }

  for (const asset of [
    '/favicon.svg',
    '/favicon.ico',
    '/site.webmanifest',
    '/og/og-image.jpg',
    '/robots.txt',
  ]) {
    expect((await page.request.get(asset)).status(), asset).toBe(200)
  }
})

test('texto duplicado só para efeito visual fica fora da árvore de acessibilidade', async ({
  page,
}) => {
  await openPage(page, '/')
  // Capítulos fora da tela usam content-visibility; aqui todos precisam existir
  await page.addStyleTag({ content: '[data-chapter]{content-visibility:visible!important}' })
  const tree = await page.locator('body').ariaSnapshot()
  // A frase do hero (camada animada + texto real) é lida uma única vez
  expect(tree.split(profile.hero.statement).length - 1).toBe(1)
  // As fitas do odômetro (0–9) nunca são lidas
  expect(tree).not.toContain('0123456789')
})

test('JSON-LD Person com nome, cargo, cidade e perfis', async ({ page }) => {
  await openPage(page, '/')
  const raw = await page.locator('script[type="application/ld+json"]').textContent()
  const person = JSON.parse(raw ?? '{}')
  expect(person['@type']).toBe('Person')
  expect(person.name).toBe(`${profile.name.first} ${profile.name.last}`)
  expect(person.jobTitle).toBe(profile.role)
  expect(person.address.addressLocality).toBe('Porto Alegre')
  expect(person.sameAs).toEqual(expect.arrayContaining([contact.linkedin, contact.github]))
})
