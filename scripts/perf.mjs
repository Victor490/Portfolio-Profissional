/**
 * Métricas de carregamento num celular emulado (build de produção).
 *
 *   npm run build && npx vite preview --port 4173 &
 *   node scripts/perf.mjs [url]
 *
 * Perfil: viewport 390×844, CPU 4× mais lenta, rede "4G lenta"
 * (1,6 Mbps / 750 kbps, RTT 150 ms). Mede LCP, CLS, FCP, TBT aproximado
 * (soma do excesso de 50 ms das long tasks) e bytes transferidos.
 */
import { chromium, devices } from '@playwright/test'

const url = process.argv[2] ?? 'http://127.0.0.1:4173/'
const runs = 3

const browser = await chromium.launch()
const results = []

for (let i = 0; i < runs; i++) {
  const context = await browser.newContext({ ...devices['Pixel 7'] })
  const page = await context.newPage()
  const cdp = await context.newCDPSession(page)
  await cdp.send('Network.enable')
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 150,
    downloadThroughput: (1.6 * 1024 * 1024) / 8,
    uploadThroughput: (750 * 1024) / 8,
  })
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })

  let bytes = 0
  cdp.on('Network.loadingFinished', (e) => (bytes += e.encodedDataLength))

  await page.addInitScript(() => {
    window.__m = { lcp: 0, cls: 0, tbt: 0, fcp: 0 }
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) window.__m.lcp = e.startTime
    }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__m.cls += e.value
    }).observe({ type: 'layout-shift', buffered: true })
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) window.__m.tbt += Math.max(0, e.duration - 50)
    }).observe({ type: 'longtask', buffered: true })
    new PerformanceObserver((l) => {
      for (const e of l.getEntries())
        if (e.name === 'first-contentful-paint') window.__m.fcp = e.startTime
    }).observe({ type: 'paint', buffered: true })
  })

  await page.goto(url, { waitUntil: 'load' })
  await page.waitForTimeout(5000)
  const m = await page.evaluate(() => {
    const lcpEl = performance.getEntriesByType('largest-contentful-paint').at(-1)?.element
    return { ...window.__m, lcpElement: lcpEl ? lcpEl.tagName + '.' + lcpEl.className : null }
  })
  results.push({ ...m, kb: Math.round(bytes / 1024) })
  await context.close()
}
await browser.close()

const med = (k) => results.map((r) => r[k]).sort((a, b) => a - b)[Math.floor(runs / 2)]
console.log(JSON.stringify(results, null, 1))
console.log(
  `MEDIANA  FCP ${Math.round(med('fcp'))} ms · LCP ${Math.round(med('lcp'))} ms · CLS ${med('cls').toFixed(3)} · TBT ${Math.round(med('tbt'))} ms · ${med('kb')} kB transferidos`,
)
