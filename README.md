# Javoxir — Developer Portfolio

A minimalist, editorial-style portfolio built with **Vue 3** (Composition API), **Vite**, **GSAP** and **Swiper.js**.
Three languages (UZ / RU / EN), light and dark themes, a live GitHub section and a validated contact form.

> Uzbek quick-start: **ISHGA_TUSHIRISH.md**. Requires Node.js 20.19+ (22 recommended).

```bash
npm install
npm run dev       # development server
npm run build     # production build → dist/
npm run preview   # preview the production build
npm run images            # convert PNG/JPG in public/images to optimized WebP
npm run check-previews    # check which live sites allow iframe embedding
npm run capture-previews  # real screenshots of every liveUrl (needs Chrome)
```

---

## 1. Personal configuration (required)

Everything personal lives in **`src/data/site.js`**. Nothing is invented — empty values are placeholders:
in production they are hidden automatically, in `npm run dev` they appear as dashed "not configured" hints.

| Constant | Example | Used by |
| --- | --- | --- |
| `EMAIL` | `'name@example.com'` | Contact page, footer, mobile menu, mailto form |
| `TELEGRAM_NAME`, `TELEGRAM_URL` | `'Name'`, `'https://t.me/username'` | Contact page, footer socials |
| `GITHUB_USERNAME` | `'username'` | GitHub page (hidden until set), contact page, socials |
| `FORM_ENDPOINT` *(optional)* | `'https://formspree.io/f/xxxx'` | Contact form delivery |

**Contact form delivery:** with `FORM_ENDPOINT` set, messages are sent as a JSON POST (works with Formspree and similar
services). Without it, the form opens the visitor's email app with the message prefilled (`mailto:`), which needs `EMAIL`.

`available: true` controls the green "open to new projects" badge in the hero.

## 2. Portrait

`portrait` in `src/data/site.js` points at `public/images/portrait/javoxir.webp`.
`portraitStyle: 'photo'` fills the frame (normal photo with background);
use `'cutout'` for a transparent PNG/WebP that should stand on the bottom edge.
To replace it: put the new image in `public/images/portrait/`, run `npm run images`, update the path.

## 3. Projects

All projects are defined in **`src/data/projects.js`** — add an object and the cards, filters, counts, home carousel
(`featured: true`) and the detail page `/projects/<slug>` are generated automatically.

- `technologies` and `categories` marked `// TODO` are initial guesses — confirm them.
- `liveUrl` / `repoUrl`: empty → the buttons are shown as unavailable.
- `image`: a real screenshot (see *Live project previews*); without one a typographic placeholder is shown.
- Categories: `web`, `vue`, `javascript`, `3d`, `ai`, `other`.

## 4. Live project previews

Every project card has a **Live Preview** button that opens the deployed site inside a modal
(iframe) with desktop / tablet / mobile widths, fullscreen, reload and *Open in new tab*.

- Set `liveUrl` in `src/data/projects.js` — only URLs you have opened yourself and seen working.
  Without it the card shows **"Preview not available yet"** (disabled).
- **Embedding check:** `npm run check-previews` reads each site's `X-Frame-Options` and
  CSP `frame-ancestors` headers and writes `src/data/preview-status.json`. The deploy workflow runs
  it automatically before every build (with `SITE_URL`).
  - allowed → the site loads in the modal (green dot)
  - blocked → no iframe; a clear message with an **Open live website** button
  - unknown → the modal tries, shows a notice, and falls back after 15 s without a response
- Force the fallback for a project with `embed: false`.
- **Real card images:** `npm run capture-previews` screenshots every `liveUrl` with your installed
  Chrome into `public/images/projects/<slug>/preview.webp`; then set `image` to that path.
- Security: sandboxed iframe (`allow-scripts allow-same-origin allow-forms allow-popups`),
  no proxies or header stripping — a site's own embedding rules are always respected.
  Don't embed third-party code hosted on the portfolio's own origin.

Deployment templates for the projects themselves are in **`deploy-kit/`**.

## 5. Tech stack levels

`src/data/techStack.js` — set `level` to `'learning'`, `'familiar'` or `'proficient'` per technology.

## 6. Translations

`src/i18n/locales/{uz,ru,en}.js`. Default language is Uzbek; the choice is stored in `localStorage`.
In components: `const { t, tp, tm } = useI18n()` (text · plurals · `{ uz, ru, en }` data objects).

---

## Deployment — GitHub Pages

The repository includes **`.github/workflows/deploy.yml`**, which builds and publishes the site on every push to `main`.
It sets the Vite base path automatically:

- repository named `<username>.github.io` → site at `https://<username>.github.io/` (base `/`)
- any other name, e.g. `portfolio` → site at `https://<username>.github.io/portfolio/` (base `/portfolio/`)

### Steps

1. Create a repository on GitHub (e.g. `portfolio`, or `<username>.github.io` for a root site).
2. Push the project:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab, wait for *Deploy to GitHub Pages* to finish, then open the URL it shows.

Every later `git push` redeploys automatically.

### Manual build for a sub-folder

```bash
BASE_PATH=/portfolio/ SITE_URL=https://<username>.github.io/portfolio/ npm run build
```

### How routing works on Pages

The app uses clean URLs (`/projects/autolab`). GitHub Pages has no rewrite rules, so the build copies `index.html`
to `404.html`; any deep link loads the app, which then shows the right page. `public/.nojekyll` disables Jekyll processing.

---

## Project structure

```
src/
├── main.js · App.vue           App entry, fonts, page transitions, translated titles
├── router/                     Routes + scroll behaviour
├── data/                       site.js (config) · navigation · projects · techStack
├── i18n/                       Lightweight i18n + uz/ru/en dictionaries
├── styles/                     tokens (light + dark) · reset · base · typography · layout · utilities
├── composables/                useTheme · useReveal · useGitHub · useProjectFilters · useScrollState …
├── services/github.js          GitHub REST API client (errors, rate limits, cache)
├── components/
│   ├── layout/                 Header, mobile menu, footer
│   ├── ui/                     Buttons, links, tags, chips, search, theme & language switches …
│   ├── sections/               Hero, About, Tech stack, Featured carousel, GitHub
│   ├── projects/ · github/ · contact/
└── views/                      One file per page (+ /styleguide in development only)
```

**Performance:** self-hosted fonts (no third-party requests), route-level code splitting, lazy-loaded project images,
GSAP and Swiper loaded only on pages that use them, reduced-motion support throughout.
