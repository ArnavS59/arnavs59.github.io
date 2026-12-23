import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base "./" makes the build work at any URL, including GitHub Pages project repos.
export default defineConfig({
  base: './',
  plugins: [react()],
})
