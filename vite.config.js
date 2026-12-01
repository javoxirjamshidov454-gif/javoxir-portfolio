import { fileURLToPath, URL } from 'node:url'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

// ---------------------------------------------------------------------------
// Deployment settings (see README → Deployment)
//   BASE_PATH — '/' for https://<user>.github.io
//               '/<repo>/' for https://<user>.github.io/<repo>/
//   SITE_URL  — full public URL, used for canonical + social preview tags
// Both are set automatically by .github/workflows/deploy.yml.
// ---------------------------------------------------------------------------

/** Adds canonical / og:url / og:image with absolute URLs when SITE_URL is known. */
function seoUrls(siteUrl, base) {
  return {
    name: 'seo-urls',
    transformIndexHtml(html) {
      const image = siteUrl ? `${siteUrl}og-image.png` : `${base}og-image.png`
      const tags = [
        siteUrl && `<link rel="canonical" href="${siteUrl}" />`,
        siteUrl && `<meta property="og:url" content="${siteUrl}" />`,
        `<meta property="og:image" content="${image}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta name="twitter:image" content="${image}" />`
      ]
        .filter(Boolean)
        .join('\n    ')
      return html.replace('<!--SEO_URLS-->', tags)
    }
  }
}

/** GitHub Pages has no SPA rewrites: serving index.html as 404.html makes deep links work. */
function spaFallback() {
  let outDir = 'dist'
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    }
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const normalize = (value) => (value ? value.replace(/\/?$/, '/') : '')

  const base = normalize(env.BASE_PATH) || '/'
  const siteUrl = normalize(env.SITE_URL)

  return {
    base,
    plugins: [vue(), seoUrls(siteUrl, base), spaFallback()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      assetsInlineLimit: 2048
    }
  }
})
