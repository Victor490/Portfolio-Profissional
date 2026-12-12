import { expect, test } from '@playwright/test'

test('página carrega com título, idioma e h1', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Victor Gabriel/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
})

test('sem erros de console', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()))
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  expect(errors).toEqual([])
})

test('capítulo 02 tem título, manifesto, ficha e três frentes', async ({ page }) => {
  await page.goto('/')
  const chapter = page.locator('section#apresentacao')
  await expect(chapter.getByRole('heading', { level: 2, name: 'Apresentação' })).toBeVisible()
  await expect(chapter.locator('[data-manifesto]')).toContainText('problema da empresa')
  await expect(chapter.locator('dl > div')).toHaveCount(4)
  await expect(chapter.getByRole('heading', { level: 3 })).toHaveCount(3)
  // String: o tsconfig dos testes não inclui os tipos do DOM
  const overflow = await page.evaluate('document.documentElement.scrollWidth > window.innerWidth')
  expect(overflow).toBe(false)
})
