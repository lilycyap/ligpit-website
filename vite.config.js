import { copyFileSync, mkdirSync, renameSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The homepage is a finished page of its own, in two languages:
//   homepage/en.html -> ligpit.com/      homepage/de.html -> ligpit.com/de/
// All other pages are the React app, which is saved as app.html (see public/_redirects).
const homepages = {
  name: 'ligpit-homepages',
  apply: 'build',
  closeBundle() {
    renameSync('dist/index.html', 'dist/app.html')
    mkdirSync('dist/de', { recursive: true })
    copyFileSync('homepage/en.html', 'dist/index.html')
    copyFileSync('homepage/de.html', 'dist/de/index.html')
  },
}

export default defineConfig({
  plugins: [react({ jsxImportSource: '/src/i18n' }), homepages],
})
