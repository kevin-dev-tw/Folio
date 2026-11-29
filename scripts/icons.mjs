import { mkdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import sharp from 'sharp'

const iconsDir = fileURLToPath(new URL('../public/icons/', import.meta.url))
const svg = readFileSync(join(iconsDir, 'icon.svg'))
mkdirSync(iconsDir, { recursive: true })

for (const size of [16, 48, 128]) {
  const file = join(iconsDir, `icon-${size}.png`)
  await sharp(svg, { density: 384 }).resize(size, size).png().toFile(file)
  console.log(`wrote icon-${size}.png`)
}
