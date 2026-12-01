# Deploy kit — for the other projects (not part of the portfolio build)

Ready-made deployment files for projects shown in the portfolio. Pick by project type:

| Project type | Detect by | Host | Files |
| --- | --- | --- | --- |
| Vite (Vue / vanilla / Three.js) | `vite` in package.json | GitHub Pages | `vite/deploy.yml`, `vite/vite.config.snippet.js` |
| Plain HTML / CSS / JS | `index.html`, no package.json | GitHub Pages | `static/deploy.yml` |
| Node.js / Express / database / secret API keys | `express`, `mongoose`, `pg`, server folder | Render (or similar) + Pages for the frontend | `backend/render.yaml`, `backend/express-checklist.md` |

## After a project is live

1. Open the live URL yourself and confirm it works.
2. In the portfolio's `src/data/projects.js` set `liveUrl` and `repoUrl`.
3. `npm run check-previews` — reports whether the site can be shown inside the preview modal
   (GitHub Pages sites allow it by default).
4. `npm run capture-previews -- <slug>` — saves a real screenshot as the card image, then set `image`.
5. Commit and push — the portfolio redeploys itself.
