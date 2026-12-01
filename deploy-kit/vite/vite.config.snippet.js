// Add `base` to the project's existing vite.config.js — keep its other options.
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue' // only if the project uses Vue

export default defineConfig({
  // Set by the GitHub Actions workflow; '/' for local dev
  base: process.env.BASE_PATH || '/',
  plugins: [vue()]
})

// ── Path checklist for sub-folder hosting (https://<user>.github.io/<repo>/) ──
// ✗ '/models/car.glb'                       absolute paths break under /<repo>/
// ✓ import.meta.env.BASE_URL + 'models/car.glb'   files in /public
// ✓ import carUrl from './assets/car.glb?url'      files Vite bundles
// ✓ createWebHistory(import.meta.env.BASE_URL)     vue-router
