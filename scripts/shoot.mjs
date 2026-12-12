/**
 * Capturas para revisão visual de todo o site.
 *
 *   node scripts/shoot.mjs [url] [pasta-de-saída] [dispositivos]
 *
 * dispositivos: lista separada por vírgula (iphone,android,tablet,desktop). Padrão: todos.
 *
 * Para cada dispositivo: hero, cada capítulo (início da seção), cenas da trajetória,
 * um estudo de caso aberto, o menu, a página inteira e o hero com movimento reduzido.
 * Imprime: estouro horizontal, textos além da margem direita e erros de console.
 */
import { chromium, webkit, devices } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const url = process.argv[2] ?? 'http://127.0.0.1:5173/'
const out = process.argv[3] ?? 'docs/capturas/atual'
const only = (process.argv[4] ?? 'iphone,android,tablet,desktop').split(',')
mkdirSync(out, { recursive: true })

const targets = [
  { name: 'iphone', browser: webkit, ctx: { ...devices['iPhone 15 Pro'] } },
  { name: 'android', browser: chromium, ctx: { ...devices['Pixel 7'] } },
  {
    name: 'tablet',
    browser: chromium,
    ctx: { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2, hasTouch: true },
  },
  { name: 'desktop', browser: chromium, ctx: { viewport: { width: 1440, height: 900 } } },
].filter((t) => only.includes(t.name))

const chapters = ['sobre', 'trajetoria', 'projetos', 'stack', 'contato']
const wait = (page, ms) => page.waitForTimeout(ms)

async function scrollToSelector(page, selector, block = 'start', shift = 0) {
  await page.evaluate(
    ([s, b, k]) => {
      const el = document.querySelector(s)
      if (!el) return
      const r = el.getBoundingClientRect()
      const base = b === 'center' ? r.top + r.height / 2 - innerHeight / 2 : r.top
      window.scrollTo(0, scrollY + base + k * innerHeight)
    },
    [selector, block, shift],
  )
}

for (const t of targets) {
  const browser = await t.browser.launch()

  // ---------- Movimento normal ----------
  const context = await browser.newContext({ ...t.ctx, reducedMotion: 'no-preference' })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.goto(url, { waitUntil: 'domcontentloaded' })
  await page.evaluate(() => document.fonts.ready)
  await wait(page, 2600)
  await page.screenshot({ path: join(out, `${t.name}-01-inicio.png`) })

  for (const [i, id] of chapters.entries()) {
    await scrollToSelector(page, `#${id}`)
    await wait(page, 1700)
    await page.screenshot({ path: join(out, `${t.name}-0${i + 2}-${id}.png`) })
  }

  // Cenas específicas
  const scenes = [
    ['02b-manifesto', '[data-manifesto]', 'center', 0],
    ['03b-trajetoria-cena-1', '#exp-foxter', 'center', 0],
    ['03c-trajetoria-cena-2', '#exp-banrisul', 'start', 0.05],
    ['03d-trajetoria-cena-3', '#exp-rote-solution', 'center', 0],
    ['03e-trajetoria-fim', '[data-closing]', 'center', 0],
    ['04b-projeto-1', '[data-project]', 'center', 0],
    ['04c-projeto-2', 'li:nth-child(2) > [data-project]', 'center', 0],
    ['04e-outros-projetos', '[data-other-projects]', 'start', -0.1],
    ['05b-stack-areas', '[data-stack-row]', 'start', -0.1],
    ['06b-contato', '.contact-statement', 'center', 0],
    ['08-rodape', 'footer', 'start', 0],
  ]
  for (const [name, sel, block, shift] of scenes) {
    await scrollToSelector(page, sel, block, shift)
    await wait(page, 1600)
    await page.screenshot({ path: join(out, `${t.name}-${name}.png`) })
  }

  // Detalhes técnicos do primeiro projeto, abertos
  const toggle = page.locator('.project-details-toggle').first()
  if (await toggle.count()) {
    await scrollToSelector(page, '.project-details', 'center', 0)
    await toggle.click()
    await wait(page, 900)
    await page.screenshot({ path: join(out, `${t.name}-04d-detalhes-tecnicos.png`) })
    await toggle.click()
  }

  // Textos além da margem direita, em toda a página
  const overflow = await page.evaluate(() => {
    // Texto só para leitor de tela (.sr-only) é recortado: não conta como estouro
    const hide = document.createElement('style')
    hide.textContent = '.sr-only{display:none!important}'
    document.head.append(hide)
    const limit = innerWidth
    const bad = []
    for (const el of document.querySelectorAll(
      'main h1, main h2, main h3, main h4, main p, main a, main button, main li, main dd, footer p',
    )) {
      if (el.closest('[aria-hidden="true"]')) continue
      // Texto cortado de propósito por um contêiner não é estouro
      let clipped = false
      for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        if (/(hidden|clip)/.test(getComputedStyle(a).overflowX)) clipped = true
      }
      if (clipped) continue
      const r = document.createRange()
      r.selectNodeContents(el)
      const right = r.getBoundingClientRect().right
      if (right > limit + 0.5)
        bad.push(`${el.tagName}.${String(el.className).slice(0, 40)} ${Math.round(right)}/${limit}`)
    }
    hide.remove()
    return { scroll: document.documentElement.scrollWidth > innerWidth, bad }
  })
  console.log(
    t.name,
    'estouro horizontal:',
    overflow.scroll,
    '| textos além da tela:',
    overflow.bad.length ? overflow.bad : 'nenhum',
  )

  // Menu
  await page.evaluate(() => window.scrollTo(0, 0))
  await wait(page, 600)
  await page.getByRole('button', { name: 'Índice' }).click()
  await wait(page, 1300)
  await page.screenshot({ path: join(out, `${t.name}-09-menu.png`) })
  await page.keyboard.press('Escape')
  await wait(page, 700)

  // Página inteira (depois de percorrer tudo, as revelações já aconteceram)
  // A captura de página inteira não "rola": capítulos com content-visibility: auto fora da
  // janela sairiam em branco. Só aqui, força a renderização de todos.
  await page.addStyleTag({ content: 'main > section { content-visibility: visible !important; }' })
  await wait(page, 400)
  // O WebKit recusa capturas muito altas; nesse caso a página inteira fica de fora
  await page
    .screenshot({
      path: join(out, `${t.name}-10-pagina-inteira.png`),
      fullPage: true,
      timeout: 60000,
    })
    .catch(() => console.log(t.name, 'página inteira: captura não suportada neste navegador'))
  if (errors.length) console.log(t.name, 'ERROS', errors)
  await context.close()

  // ---------- Movimento reduzido ----------
  const reduced = await browser.newContext({ ...t.ctx, reducedMotion: 'reduce' })
  const rp = await reduced.newPage()
  await rp.goto(url, { waitUntil: 'domcontentloaded' })
  await rp.evaluate(() => document.fonts.ready)
  await wait(rp, 400)
  await rp.screenshot({ path: join(out, `${t.name}-reduzido-01-inicio.png`) })
  for (const id of ['trajetoria', 'projetos', 'stack']) {
    await scrollToSelector(rp, `#${id}`, 'start', 0.6)
    await wait(rp, 400)
    await rp.screenshot({ path: join(out, `${t.name}-reduzido-${id}.png`) })
  }
  await reduced.close()
  await browser.close()
}
