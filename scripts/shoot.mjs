/**
 * Capturas para revisão visual.
 *
 *   node scripts/shoot.mjs [url] [pasta-de-saída]
 *
 * Gera, para mobile (390×844, iPhone) e desktop (1440×900):
 *   - hero no estado final (após a abertura)
 *   - quadro intermediário da abertura (~450 ms)
 *   - página rolada até a transição do capítulo 02
 *   - menu aberto
 *   - hero com prefers-reduced-motion
 *   - capítulo 02: passagem hero → 02, manifesto, foto + ficha, frentes, página inteira
 * E imprime métricas: razão largura/corpo do nome, estouro horizontal e textos que
 * ultrapassam a margem direita.
 */
import { chromium, webkit, devices } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const url = process.argv[2] ?? 'http://127.0.0.1:5173/'
const out = process.argv[3] ?? 'docs/capturas/atual'
mkdirSync(out, { recursive: true })

const targets = [
  { name: 'mobile', browser: webkit, ctx: { ...devices['iPhone 15 Pro'] } },
  { name: 'desktop', browser: chromium, ctx: { viewport: { width: 1440, height: 900 } } },
]

for (const t of targets) {
  const browser = await t.browser.launch()
  for (const reduced of [false, true]) {
    const context = await browser.newContext({
      ...t.ctx,
      reducedMotion: reduced ? 'reduce' : 'no-preference',
    })
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

    await page.goto(url, { waitUntil: 'domcontentloaded' })
    const tag = reduced ? `${t.name}-reduced` : t.name

    if (!reduced) {
      await page.waitForTimeout(450)
      await page.screenshot({ path: join(out, `${tag}-01-intro.png`) })
    }
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(reduced ? 300 : 3000)
    await page.screenshot({ path: join(out, `${tag}-02-hero.png`) })
    if (reduced) {
      await page.evaluate(() =>
        document.querySelector('[data-manifesto]')?.scrollIntoView({ block: 'center' }),
      )
      await page.waitForTimeout(400)
      await page.screenshot({ path: join(out, `${tag}-07-manifesto.png`) })
      await page.evaluate(() =>
        document.querySelector('[data-front]')?.scrollIntoView({ block: 'start' }),
      )
      await page.waitForTimeout(400)
      await page.screenshot({ path: join(out, `${tag}-09-frentes.png`) })
    }

    if (!reduced) {
      const metrics = await page.evaluate(() => {
        const first = document.querySelector('[data-name-first]')
        const last = document.querySelector('[data-name-last]')
        const measure = (el) => {
          const r = document.createRange()
          r.selectNodeContents(el)
          const w = r.getBoundingClientRect().width
          return { width: Math.round(w), font: parseFloat(getComputedStyle(el).fontSize) }
        }
        const f = measure(first)
        const l = measure(last)
        return {
          first: f,
          last: l,
          kFirst: +(f.width / f.font).toFixed(3),
          container: Math.round(first.parentElement.getBoundingClientRect().width),
          overflowX: document.documentElement.scrollWidth > window.innerWidth,
          heroHeight: Math.round(document.querySelector('#inicio').getBoundingClientRect().height),
        }
      })
      console.log(t.name, JSON.stringify(metrics))

      // Meio do caminho e chegada à transição
      await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.5))
      await page.waitForTimeout(900)
      await page.screenshot({ path: join(out, `${tag}-03-scroll-mid.png`) })
      await page.evaluate(() =>
        document.getElementById('apresentacao')?.scrollIntoView({ block: 'start' }),
      )
      await page.waitForTimeout(1800)
      await page.screenshot({ path: join(out, `${tag}-04-chapter.png`) })

      // Capítulo 02, cena a cena
      const scenes = [
        ['06-passagem', '#apresentacao', 'start', -0.55],
        ['07-manifesto', '[data-manifesto]', 'center', 0],
        ['08-ficha', '[data-photo-frame]', 'center', 0.12],
        ['09-frentes', '[data-front]', 'start', -0.15],
        ['10-frentes-fim', '[data-front]:last-child', 'center', 0],
      ]
      for (const [name, sel, block, shift] of scenes) {
        await page.evaluate(
          ([s, b, k]) => {
            const el = document.querySelector(s)
            if (!el) return
            const r = el.getBoundingClientRect()
            const base = b === 'center' ? r.top + r.height / 2 - window.innerHeight / 2 : r.top
            window.scrollTo(0, window.scrollY + base + k * window.innerHeight)
          },
          [sel, block, shift],
        )
        await page.waitForTimeout(2000)
        await page.screenshot({ path: join(out, `${tag}-${name}.png`) })
      }
      const overflow = await page.evaluate(() => {
        const limit = window.innerWidth
        const bad = []
        for (const el of document.querySelectorAll(
          '#apresentacao h2, #apresentacao h3, #apresentacao p, #apresentacao dd, #apresentacao span',
        )) {
          const r = document.createRange()
          r.selectNodeContents(el)
          const right = r.getBoundingClientRect().right
          if (right > limit + 0.5)
            bad.push(`${el.tagName}.${el.className} ${Math.round(right)}/${limit}`)
        }
        return bad
      })
      console.log(t.name, 'texto além da tela:', overflow.length ? overflow : 'nenhum')
      await page.screenshot({ path: join(out, `${tag}-11-pagina-inteira.png`), fullPage: true })

      // Menu
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.waitForTimeout(600)
      await page.getByRole('button', { name: 'Índice' }).click()
      await page.waitForTimeout(1300)
      await page.screenshot({ path: join(out, `${tag}-05-menu.png`) })
      const focusInside = await page.evaluate(
        () => document.activeElement?.closest('dialog') !== null,
      )
      await page.keyboard.press('Escape')
      await page.waitForTimeout(700)
      const focusBack = await page.evaluate(() => document.activeElement?.textContent?.trim())
      console.log(t.name, 'menu focus inside:', focusInside, '| focus after close:', focusBack)
    }

    if (errors.length) console.log(tag, 'ERRORS', errors)
    await context.close()
  }
  await browser.close()
}
