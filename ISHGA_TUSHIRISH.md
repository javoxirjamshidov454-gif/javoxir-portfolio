# Saytni ishga tushirish

> **Muhim:** `index.html` faylini ikki marta bosib ochmang — bu Vite loyihasi,
> brauzer uni to‘g‘ridan-to‘g‘ri ocha olmaydi (oq sahifa chiqadi).

## 1. Kompyuterda ko‘rish

1. **Node.js 22** ni o‘rnating: https://nodejs.org (LTS versiyasi). Tekshirish: `node -v` → `v22...`
   (kamida 20.19 bo‘lishi kerak).
2. Loyiha papkasida terminal oching (VS Code: *Terminal → New Terminal*).
3. Bir marta: `npm install`
4. Har safar: `npm run dev`
5. Brauzerda oching: **http://localhost:5173**

To‘xtatish: terminalda `Ctrl + C`.

## 2. GitHub Pages’ga joylash

1. GitHub’da yangi repo yarating (masalan `portfolio`).
2. Loyihani **git** orqali yuklang (brauzerdagi “Upload files” `.github` papkasini
   tashlab ketishi mumkin):
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. Repo → **Settings → Pages → Build and deployment → Source: “GitHub Actions”**.
   (“Deploy from a branch” tanlansa sayt oq sahifa ko‘rsatadi.)
4. **Actions** bo‘limida “Deploy to GitHub Pages” yashil ✓ bo‘lishini kuting.
5. Sayt manzili: `https://<username>.github.io/<repo>/`

## Muammo bo‘lsa

| Belgi | Sabab | Yechim |
| --- | --- | --- |
| Oq sahifa, kompyuterda | index.html to‘g‘ridan-to‘g‘ri ochilgan | `npm run dev` |
| `Vite requires Node.js version 20.19+` | Node eski | Node 22 o‘rnating |
| `'npm' is not recognized` | Node o‘rnatilmagan | nodejs.org dan o‘rnating, terminalni qayta oching |
| GitHub’da oq sahifa | Pages Source = “Deploy from a branch” | Source = “GitHub Actions” |
| Actions ishlamadi | `.github` papkasi yuklanmagan | git orqali push qiling |
| Actions’da qizil ✗ | Pages yoqilmagan | 3-qadamni bajaring, so‘ng *Re-run jobs* |
