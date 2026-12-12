import { expect, type Page } from '@playwright/test'

/**
 * Abre a página e espera o React montar tudo e cada capítulo ter sua altura real medida
 * (content-visibility: ver src/lib/chapterLayout.ts).
 */
export async function openPage(page: Page, path = '/') {
  await page.goto(path)
  await expect(page.locator('footer')).toBeAttached()
  await expect(page.locator('html')).toHaveAttribute('data-layout-ready', 'true', {
    timeout: 10_000,
  })
}
