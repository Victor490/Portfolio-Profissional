import { expect, type Page } from '@playwright/test'

/** Abre a página e espera o React montar tudo (o rodapé é o último elemento). */
export async function openPage(page: Page, path = '/') {
  await page.goto(path)
  await expect(page.locator('footer')).toBeAttached()
}
