// ============================================================================
// npm run capture-previews [-- slug1 slug2]
//
// Opens every project's liveUrl in your installed Google Chrome, takes a real
// 1440×900 screenshot and saves it as public/images/projects/<slug>/preview.webp.
// Then set `image: '/images/projects/<slug>/preview.webp'` in src/data/projects.js.
//
// Requires Google Chrome on this computer (uses playwright-core, no extra download).
// ============================================================================
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { projects } from '../src/data/projects.js'

const only = process.argv.slice(2)
const targets = projects.filter((p) => /^https?:/.test(p.liveUrl) && (!only.length || only.includes(p.slug)))

if (!targets.length) {
  console.log('No projects with a liveUrl to capture. Add liveUrl values in src/data/projects.js first.')
  process.exit(0)
}

let browser
try {
  browser = await chromium.launch({ channel: 'chrome' })
} catch {
  console.error('Google Chrome was not found. Install Chrome, or run: npx playwright install chromium')
  process.exit(1)
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })

for (const project of targets) {
  try {
    await page.goto(project.liveUrl, { waitUntil: 'networkidle', timeout: 45000 })
    await page.waitForTimeout(2500) // let intro animations / WebGL scenes settle
    const png = await page.screenshot({ type: 'png' })

    const dir = new URL(`../public/images/projects/${project.slug}/`, import.meta.url)
    await mkdir(dir, { recursive: true })
    await sharp(png).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(new URL('preview.webp', dir).pathname)

    console.log(`✓ ${project.slug} → /images/projects/${project.slug}/preview.webp`)
  } catch (error) {
    console.log(`✗ ${project.slug}: ${error.message.split('\n')[0]}`)
  }
}

await browser.close()
console.log('\nSet `image` for each captured project in src/data/projects.js.')
