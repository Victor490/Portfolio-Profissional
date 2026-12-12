import type { Project } from '../../src/types/content.ts'
import { openPage } from './helpers.ts'
import { expect, test } from '@playwright/test'
import { chapters } from '../../src/content/chapters.ts'
import { projects } from '../../src/content/projects.ts'
import { stack } from '../../src/content/stack.ts'
import { hasDetails } from '../../src/sections/Projetos/projectDetails.ts'

const featured = projects.filter((p) => p.featured)
const withDetails = featured.filter(hasDetails)

test('projetos prioritários aparecem em destaque, na ordem do conteúdo', async ({ page }) => {
  await openPage(page, '/#projetos')
  const titles = page.locator('#projetos article[data-project] h3')
  await expect(titles).toHaveText(featured.map((p) => p.title))
})

test('detalhes técnicos: fechados por padrão, abrem pelo teclado', async ({ page }) => {
  test.skip(withDetails.length === 0, 'nenhum projeto com detalhes técnicos')
  const project = withDetails[0]!
  await openPage(page, '/#projetos')
  const details = page.locator(`#projeto-${project.slug}-detalhes`)
  await expect(details).not.toHaveAttribute('open', '')
  const toggle = details.locator('summary')
  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(details).toHaveAttribute('open', '')
  await expect(details.locator('dl')).toBeVisible()
})

test('link direto para um projeto abre os detalhes dele', async ({ page }) => {
  test.skip(withDetails.length === 0, 'nenhum projeto com detalhes técnicos')
  const project = withDetails.at(-1)!
  await openPage(page, `/#projeto-${project.slug}`)
  await expect(page.locator(`#projeto-${project.slug}-detalhes`)).toHaveAttribute('open', '')
  await expect(page.locator(`#projeto-${project.slug}-titulo`)).toBeInViewport()
})

test('projetos confidenciais não exibem imagem nem link', async ({ page }) => {
  await openPage(page, '/#projetos')
  for (const project of (projects as Project[]).filter((p) => p.confidential)) {
    const item = page.locator(`#projeto-${project.slug}`)
    await expect(item.locator('img')).toHaveCount(0)
    await expect(item.getByRole('link')).toHaveCount(0)
  }
})

test('stack: seis áreas, sem barras de nível', async ({ page }) => {
  await openPage(page, '/#stack')
  const areas = page.locator('#stack h3')
  await expect(areas).toHaveText(stack.categories.map((c) => c.title))
  await expect(
    page.locator('#stack [role="progressbar"], #stack progress, #stack meter'),
  ).toHaveCount(0)
})

test('sem estouro horizontal em nenhum capítulo', async ({ page }) => {
  await openPage(page, '/')
  for (const chapter of chapters.filter((c) => c.available)) {
    await page.evaluate(`document.getElementById('${chapter.id}').scrollIntoView()`)
    await page.waitForTimeout(150)
    const overflow = await page.evaluate<boolean>(
      'document.documentElement.scrollWidth > window.innerWidth',
    )
    expect(overflow, `estouro em ${chapter.id}`).toBe(false)
  }
})

test.describe('movimento reduzido', () => {
  test.use({ reducedMotion: 'reduce' })

  test('todo o conteúdo aparece sem depender de animação', async ({ page }) => {
    await openPage(page, '/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    for (const chapter of chapters.filter((c) => c.available && c.id !== 'inicio')) {
      const heading = page
        .locator(`#${chapter.id}`)
        .getByRole('heading', { level: 2, name: chapter.title })
      await heading.scrollIntoViewIfNeeded()
      await expect(heading).toBeVisible()
      // Nada fica transparente nem recortado esperando um gatilho de rolagem
      const hidden = await page.evaluate<string[]>(
        `[...document.querySelectorAll('#${chapter.id} h2, #${chapter.id} h3, #${chapter.id} p')]
          .filter(el => {
            const s = getComputedStyle(el)
            // Cenas fora de foco da trajetória ficam esmaecidas de propósito (estado, não animação)
            return Number(s.opacity) < 0.99 && !el.closest('[aria-hidden="true"]') && !el.closest('dialog')
              && !el.closest('[data-scene]:not([data-active])')
          })
          .map(el => el.textContent.trim().slice(0, 40))`,
      )
      expect(hidden, `transparente em ${chapter.id}`).toEqual([])
    }
  })
})

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('o HTML entregue já tem título e descrição', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'o WebKit móvel do Playwright não abre contexto sem JS')
    await page.goto('/')
    await expect(page).toHaveTitle(/Victor Gabriel/)
    await expect(page.locator('meta[name="description"]')).toHaveCount(1)
  })
})
