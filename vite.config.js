import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' lets the site work on GitHub Pages (https://username.github.io/repo-name/)
export default defineConfig({
  plugins: [react()],
  base: './',
})
