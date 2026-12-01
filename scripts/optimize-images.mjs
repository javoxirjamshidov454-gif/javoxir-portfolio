// Converts PNG/JPG images in public/images to resized WebP files next to them.
//   npm run images
// Then point `portrait` (src/data/site.js) or `cover` (src/data/projects.js) at the .webp file.
import { readdir, stat } from 'node:fs/promises'
import { join, extname, relative } from 'node:path'
import sharp from 'sharp'

const ROOT = new URL('../public/images/', import.meta.url).pathname
const MAX_WIDTH = { portrait: 1200, default: 1600 }
const QUALITY = 82

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(path)
    else yield path
  }
}

const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`
let count = 0

for await (const file of walk(ROOT)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue
  const output = file.slice(0, -extname(file).length) + '.webp'
  const width = file.includes('/portrait/') ? MAX_WIDTH.portrait : MAX_WIDTH.default

  await sharp(file)
    .rotate() // respect EXIF orientation
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: QUALITY, alphaQuality: 90, effort: 5 })
    .toFile(output)

  const [before, after] = await Promise.all([stat(file), stat(output)])
  console.log(`✓ ${relative(ROOT, output)}  ${kb(before.size)} → ${kb(after.size)}`)
  count++
}

console.log(count ? `\n${count} image(s) optimized.` : 'No PNG/JPG images found in public/images.')
