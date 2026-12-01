# Express backend — hosting checklist

GitHub Pages serves static files only. Anything that runs on a server
(Express routes, databases, AI API calls with secret keys) needs a separate host.
The frontend can still live on GitHub Pages and call the API over HTTPS.

1. **Listen on the platform port:** `app.listen(process.env.PORT || 3000)`
2. **CORS:** allow only the frontend origin, e.g.
   `app.use(cors({ origin: process.env.CORS_ORIGIN }))`
3. **Secrets in environment variables** (`DATABASE_URL`, API keys) — never in the repo
   or in frontend code. An API key used in browser JavaScript is public.
4. **Database:** a hosted database (MongoDB Atlas, Neon/Supabase PostgreSQL); local
   `mongodb://localhost` will not work on a server.
5. **Frontend → API URL:** read it from `import.meta.env.VITE_API_URL` and set it in the
   Pages workflow (`env: VITE_API_URL: https://my-api.onrender.com`).
6. **Health route:** `app.get('/health', (_, res) => res.send('ok'))` for uptime checks.
7. **Free tiers sleep** when idle; the first request after a pause can take 30–60 s.
   Show a loading state in the frontend.

Template: `render.yaml` in this folder (Render). Railway, Fly.io and Koyeb work similarly.
