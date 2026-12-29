/**
 * Renders the PNG icons and favicon.ico from `public/favicon.svg`, in its
 * dark colours, on the page colour, as the sibling ryck.dev sites do:
 *
 *   pnpm --filter web run icons
 *
 * Run after changing the mark.
 */
import { readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"

const HERE = dirname(fileURLToPath(import.meta.url))
const PUBLIC = resolve(HERE, "../public")
const SVG = readFileSync(resolve(PUBLIC, "favicon.svg"), "utf8")

/**
 * [file, size, mark as a share of the size]. Tab icons fill the square, where
 * every pixel counts; the app icons keep to the 80% safe zone of a maskable
 * icon; iOS rounds its own corners.
 */
const PNGS = [
  ["apple-touch-icon.png", 180, 0.62],
  ["icon-192.png", 192, 0.5],
  ["icon-512.png", 512, 0.5],
]
const ICO = [16, 32]
const ICO_SHARE = 0.9

const browser = await chromium.launch()

/** The mark at `size` pixels, `share` of it, as a PNG. */
async function render(size, share) {
  // The dark scheme picks the SVG's light strokes, for the dark background
  const page = await browser.newPage({
    viewport: { width: size, height: size },
    colorScheme: "dark",
  })
  const mark = Math.round(size * share)
  const src = `data:image/svg+xml;base64,${Buffer.from(SVG).toString("base64")}`
  await page.setContent(
    `<body style="margin:0;width:${size}px;height:${size}px;background:#0a0a0a;display:grid;place-items:center">
      <img src="${src}" width="${mark}" height="${mark}">
    </body>`
  )
  await page.waitForFunction(() => document.images[0].complete)
  const png = await page.screenshot()
  await page.close()
  return png
}

/** An .ico of PNG images, smallest first. */
function ico(images) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = 6 + 16 * images.length
  const entries = images.map(({ size, png }) => {
    const entry = Buffer.alloc(16)
    entry.writeUInt8(size, 0)
    entry.writeUInt8(size, 1)
    entry.writeUInt16LE(1, 4)
    entry.writeUInt16LE(32, 6)
    entry.writeUInt32LE(png.length, 8)
    entry.writeUInt32LE(offset, 12)
    offset += png.length
    return entry
  })
  return Buffer.concat([header, ...entries, ...images.map(({ png }) => png)])
}

try {
  // One at a time: each renders its own page
  for (const [file, size, share] of PNGS) {
    // eslint-disable-next-line no-await-in-loop
    writeFileSync(resolve(PUBLIC, file), await render(size, share))
    console.log(`  ✓ ${file} (${size}x${size})`)
  }
  const images = []
  for (const size of ICO) {
    // eslint-disable-next-line no-await-in-loop
    images.push({ size, png: await render(size, ICO_SHARE) })
  }
  writeFileSync(resolve(PUBLIC, "favicon.ico"), ico(images))
  console.log(`  ✓ favicon.ico (${ICO.join(", ")})`)
} finally {
  await browser.close()
}
