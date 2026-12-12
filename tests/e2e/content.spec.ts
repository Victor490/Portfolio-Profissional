import type { Project } from '../../src/types/content.ts'
import { openPage } from './helpers.ts'
import { expect, test } from '@playwright/test'
import { chapters } from '../../src/content/chapters.ts'
import { projects } from '../../src/content/projects.ts'
import { stack } from '../../src/content/stack.ts'
import { hasDetails } from '../../src/sections/Projetos/projectDetails.ts'

const withDetails = projects.filter(hasDetails)

test('projetos aparecem na ordem do conteúdo, entregas primeiro', async ({ page }) => {
  await openPage(page, '/#projetos')
  const titles = page.locator('#projetos article[data-project] h3')
  await expect(titles).toHaveText(projects.map((p) => p.title))
  // Nenhum projeto em desenvolvimento ou validação antes de um em produção
  const order = (projects as Project[]).map((p) => p.status)
  const lastLive = order.lastIndexOf('em-producao')
  const firstWip = order.findIndex((s) => s === 'em-desenvolvimento' || s === 'em-validacao')
  expect(firstWip === -1 || lastLive < firstWip).toBe(true)
})

test('números em destaque ficam no card, fora dos detalhes técnicos', async ({ page }) => {
  const project = (projects as Project[]).find((p) => p.metrics?.length)
  test.skip(!project, 'nenhum projeto com números')
  await openPage(page, '/#projetos')
  const card = page.locator(`#projeto-${project!.slug}`)
  for (const m of project!.metrics!) {
    const value = card.locator('dd', { hasText: m.value }).first()
    await expect(value).toBeVisible()
    await expect(value.locator('xpath=ancestor::details')).toHaveCount(0)
  }
})

test('links de projeto só com URL e abrindo em nova aba', async ({ page }) => {
  await openPage(page, '/#projetos')
  for (const project of projects as Project[]) {
    const links = page.locator(`#projeto-${project.slug}`).getByRole('link')
    const expected = [project.links?.live, project.links?.repo].filter(Boolean).length
    await expect(links).toHaveCount(project.confidential ? 0 : expected)
  }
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

test('stack: áreas do conteúdo, sem barras de nível', async ({ page }) => {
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
