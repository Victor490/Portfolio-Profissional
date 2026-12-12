import { openPage } from './helpers.ts'
import { expect, type Page, test } from '@playwright/test'
import { chapters } from '../../src/content/chapters.ts'

const available = chapters.filter((c) => c.available)

/** Topo do capítulo perto do topo da janela (logo abaixo do header, que tem 72 px). */
async function expectAtTop(page: Page, id: string) {
  await expect
    .poll(
      async () =>
        page.evaluate<number>(
          `Math.round(document.getElementById('${id}').getBoundingClientRect().top)`,
        ),
      {
        message: `capítulo ${id} no topo`,
        timeout: 6000,
      },
    )
    .toBeLessThanOrEqual(160)
  const top = await page.evaluate<number>(
    `document.getElementById('${id}').getBoundingClientRect().top`,
  )
  // Tolerância para a barra de endereço do Safari, que muda a altura da janela
  expect(top).toBeGreaterThanOrEqual(-32)
}

test('o índice leva a cada capítulo e devolve o foco', async ({ page }) => {
  await openPage(page, '/')
  const menuButton = page.getByRole('button', { name: 'Índice' })

  for (const chapter of available) {
    await menuButton.click()
    const dialog = page.getByRole('dialog', { name: 'Índice' })
    await expect(dialog).toBeVisible()
    await dialog.getByRole('link', { name: new RegExp(chapter.title) }).click()
    await expect(dialog).toBeHidden()
    await expectAtTop(page, chapter.id)
  }
})

test('Esc fecha o índice e o foco volta ao botão', async ({ page }) => {
  await openPage(page, '/')
  const menuButton = page.getByRole('button', { name: 'Índice' })
  await menuButton.click()
  await expect(page.getByRole('dialog', { name: 'Índice' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog', { name: 'Índice' })).toBeHidden()
  await expect(menuButton).toBeFocused()
})

test('"Voltar ao início" leva ao topo', async ({ page }) => {
  await openPage(page, '/')
  await page.evaluate('window.scrollTo(0, document.documentElement.scrollHeight)')
  await page.getByRole('link', { name: 'Voltar ao início', exact: true }).click()
  await expect
    .poll(() => page.evaluate<number>('window.scrollY'), { timeout: 6000 })
    .toBeLessThan(10)
})

test('link direto para um capítulo abre na posição certa', async ({ page }) => {
  await openPage(page, '/#competencias')
  await expectAtTop(page, 'competencias')
})

test('rolagem rápida, para baixo e para cima, mantém o capítulo atual coerente', async ({
  page,
}, info) => {
  await openPage(page, '/')
  const ids = available.map((c) => c.id)
  const order = [...ids, ...ids.slice(0, -1).reverse()]
  for (const id of order) {
    // Saltos instantâneos simulam o "flick" do celular e a barra de rolagem arrastada
    await page.evaluate(`window.scrollTo(0, document.getElementById('${id}').offsetTop + 40)`)
    await page.waitForTimeout(120)
  }
  // Volta ao início: nenhum conteúdo pode ter ficado escondido por uma animação interrompida
  await page.evaluate('window.scrollTo(0, 0)')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  if (info.project.name === 'desktop') {
    // No desktop, o header mostra o capítulo atual
    await page.evaluate(`window.scrollTo(0, document.getElementById('projetos').offsetTop + 200)`)
    await expect(page.locator('header')).toContainText('Projetos', { timeout: 4000 })
  }
})

test('trajetória: o trilho acompanha a experiência em foco (desktop)', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'projetor e trilho existem só a partir de 64rem')
  await openPage(page, '/')
  const rail = page.getByRole('navigation', { name: 'Etapas da trajetória' })
  const scenes = page.locator('#trajetoria [data-scene]')
  const count = await scenes.count()
  expect(count).toBeGreaterThan(1)

  for (const index of [...Array(count).keys(), ...[...Array(count).keys()].reverse()]) {
    await page.evaluate(
      `(() => { const s = document.querySelectorAll('#trajetoria [data-scene]')[${index}];
        window.scrollTo(0, s.getBoundingClientRect().top + window.scrollY + s.offsetHeight / 2 - innerHeight / 2) })()`,
    )
    const sceneId = await scenes.nth(index).getAttribute('id')
    // O estado ativo vem de um IntersectionObserver (assíncrono): espera a troca
    await expect(rail.locator('[aria-current="step"]')).toHaveAttribute('href', `#${sceneId}`)
  }

  // Clicar numa etapa leva à experiência
  const first = rail.getByRole('link').first()
  await first.click()
  const target = (await first.getAttribute('href'))!.slice(1)
  await expect
    .poll(() =>
      page.evaluate<number>(
        `(() => { const r = document.getElementById('${target}').getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - innerHeight / 2) })()`,
      ),
    )
    .toBeLessThan(450)
})
