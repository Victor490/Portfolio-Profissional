import { openPage } from './helpers.ts'
import { expect, test } from '@playwright/test'
import { chapters } from '../../src/content/chapters.ts'
import { projects } from '../../src/content/projects.ts'
import { hasCaseStudy } from '../../src/sections/Projetos/projectDetails.ts'

const withCase = projects.filter(hasCaseStudy)

test('estudo de caso: abre, atualiza o endereço, fecha com Esc e devolve o foco', async ({
  page,
}) => {
  test.skip(withCase.length === 0, 'nenhum projeto com estudo de caso')
  const project = withCase[0]!
  await openPage(page, '/#projetos')
  const opener = page
    .locator(`article[aria-labelledby="projeto-${project.slug}-titulo"]`)
    .getByRole('button', { name: 'Ver estudo de caso' })
  await opener.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('heading', { name: project.title })).toBeVisible()
  await expect(page).toHaveURL(new RegExp(`#projeto-${project.slug}$`))

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(page).toHaveURL(/#projetos$/)
  await expect(opener).toBeFocused()
})

test('estudo de caso: link direto abre o projeto', async ({ page }) => {
  test.skip(withCase.length === 0, 'nenhum projeto com estudo de caso')
  const project = withCase.at(-1)!
  await openPage(page, `/#projeto-${project.slug}`)
  await expect(page.getByRole('dialog').getByRole('heading', { name: project.title })).toBeVisible()
})

test('projetos confidenciais não exibem imagem nem link', async ({ page }) => {
  await openPage(page, '/#projetos')
  for (const project of projects.filter((p) => p.confidential)) {
    const item = page.locator(`article[aria-labelledby="projeto-${project.slug}-titulo"]`)
    await expect(item.locator('img')).toHaveCount(0)
    await expect(item.getByRole('link')).toHaveCount(0)
  }
})

test('competências: tocar num item mostra onde ele foi usado', async ({ page }) => {
  await openPage(page, '/#competencias')
  const item = page.locator('#competencias button[aria-pressed]').first()
  const name = (await item.textContent())!.trim()
  await item.click()
  await expect(item).toHaveAttribute('aria-pressed', 'true')
  const footer = page.locator(`[id="${await item.getAttribute('aria-describedby')}"]`)
  await expect(footer).toContainText(`${name} na prática`)
  await item.click()
  await expect(item).toHaveAttribute('aria-pressed', 'false')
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
