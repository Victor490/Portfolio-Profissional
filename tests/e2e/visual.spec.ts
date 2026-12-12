import { expect, test } from '@playwright/test'
import { chapters } from '../../src/content/chapters.ts'
import { openPage } from './helpers.ts'

// Regressão visual: a abertura de cada capítulo, com movimento reduzido (estado final, sem
// animação). Linhas de base por plataforma: `npm run test:visual -- --update-snapshots`.
test.use({ reducedMotion: 'reduce' })

for (const chapter of chapters.filter((c) => c.available)) {
  test(`capítulo ${chapter.number} ${chapter.title} @visual`, async ({ page }, info) => {
    test.skip(
      !['mobile-android', 'desktop'].includes(info.project.name),
      'um celular e um desktop bastam',
    )
    await openPage(page, '/')
    await page.evaluate('document.fonts.ready')
    await page.evaluate(`window.scrollTo(0, document.getElementById('${chapter.id}').offsetTop)`)
    await page.waitForTimeout(300)
    await expect(page).toHaveScreenshot(`${chapter.id}.png`, {
      // A hora local muda a cada minuto
      mask: [page.locator('[data-clock]')],
    })
  })
}
