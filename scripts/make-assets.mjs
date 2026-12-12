// Gera os ícones (PNG + favicon.ico) e a imagem Open Graph a partir de arquivos do projeto:
// public/favicon.svg (monograma VG com os contornos reais da Archivo), a fonte
// auto-hospedada e o texto de src/content/profile.ts. Nada é baixado da internet.
//
// Uso: node scripts/make-assets.mjs   (rode de novo se o nome, o cargo ou a cidade mudarem)

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'
import { profile } from '../src/content/profile.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pub = join(root, 'public')
const fileUrl = (p) => pathToFileURL(p).href
const favicon = fileUrl(join(pub, 'favicon.svg'))
const font = fileUrl(join(pub, 'fonts', 'archivo-latin-var.woff2'))

const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;')

/** Ícone quadrado: o monograma com margem `pad` sobre obsidiana. */
const iconHtml = (size, pad) => `<!doctype html><html><body style="margin:0;background:#080808">
<img src="${favicon}" style="display:block;width:${size - 2 * pad}px;height:${size - 2 * pad}px;margin:${pad}px"></body></html>`

const icons = [
  { file: 'icons/icon-16.png', size: 16, pad: 0 },
  { file: 'icons/icon-32.png', size: 32, pad: 0 },
  { file: 'icons/icon-48.png', size: 48, pad: 0 },
  { file: 'icons/apple-touch-icon.png', size: 180, pad: 18 },
  { file: 'icons/icon-192.png', size: 192, pad: 12 },
  { file: 'icons/icon-512.png', size: 512, pad: 32 },
  // maskable: o conteúdo fica dentro da zona segura (80% central)
  { file: 'icons/icon-maskable-512.png', size: 512, pad: 80 },
]

/** Open Graph 1200×630: o nome como imagem, na mesma oposição de larguras do Hero. */
const ogHtml = `<!doctype html><html><head><style>
@font-face { font-family: Archivo; src: url('${font}') format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #080808; color: #f5f5f5; font-family: Archivo;
  padding: 64px 72px; display: flex; flex-direction: column; justify-content: space-between; }
.top { display: flex; justify-content: space-between; font-size: 26px; color: #a3a3a3; letter-spacing: -0.01em; }
.mark { color: #f5f5f5; font-size: 34px; line-height: 1; }
.mark b { font-weight: 900; font-stretch: 125%; letter-spacing: -0.04em; }
.mark i { font-style: normal; font-weight: 300; font-stretch: 62%; }
.name { line-height: 0.84; letter-spacing: -0.045em; }
.first { display: block; font-size: 222px; font-weight: 900; font-stretch: 125%; }
.last { display: block; font-size: 222px; font-weight: 300; font-stretch: 62%; color: #a3a3a3; letter-spacing: -0.03em; }
.role { display: flex; align-items: center; gap: 18px; font-size: 30px; letter-spacing: -0.01em; }
.dot { width: 14px; height: 14px; background: #f2b544; }
</style></head><body>
<div class="top"><span class="mark"><b>V</b><i>G</i></span><span>${escape(profile.location)}</span></div>
<div>
  <p class="name"><span class="first">${escape(profile.name.first)}</span><span class="last">${escape(profile.name.last)}</span></p>
  <p class="role" style="margin-top:36px"><span class="dot"></span>${escape(profile.role)}</p>
</div>
</body></html>`

/** favicon.ico com PNGs embutidos (formato aceito por todos os navegadores atuais). */
function ico(pngs) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(pngs.length, 4)
  let offset = 6 + 16 * pngs.length
  const entries = pngs.map(({ size, data }) => {
    const e = Buffer.alloc(16)
    e.writeUInt8(size >= 256 ? 0 : size, 0)
    e.writeUInt8(size >= 256 ? 0 : size, 1)
    e.writeUInt16LE(1, 4)
    e.writeUInt16LE(32, 6)
    e.writeUInt32LE(data.length, 8)
    e.writeUInt32LE(offset, 12)
    offset += data.length
    return e
  })
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)])
}

// Páginas locais (file://) para que a fonte e o SVG carreguem sem servidor
const tmp = join(tmpdir(), 'vg-make-assets.html')
async function render(page, html) {
  await writeFile(tmp, html)
  await page.goto(fileUrl(tmp), { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
}

const browser = await chromium.launch()
const page = await browser.newPage({ deviceScaleFactor: 1 })
await mkdir(join(pub, 'icons'), { recursive: true })
await mkdir(join(pub, 'og'), { recursive: true })

for (const icon of icons) {
  await page.setViewportSize({ width: icon.size, height: icon.size })
  await render(page, iconHtml(icon.size, icon.pad))
  await page.screenshot({ path: join(pub, icon.file), omitBackground: false })
}

await writeFile(
  join(pub, 'favicon.ico'),
  ico(
    await Promise.all(
      [16, 32, 48].map(async (size) => ({
        size,
        data: await readFile(join(pub, `icons/icon-${size}.png`)),
      })),
    ),
  ),
)

await page.setViewportSize({ width: 1200, height: 630 })
await render(page, ogHtml)
await page.screenshot({ path: join(pub, 'og', 'og-image.jpg'), type: 'jpeg', quality: 88 })

await browser.close()
console.log('ícones e og-image.jpg gerados em public/')
