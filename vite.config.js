import { copyFileSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const reactForLigpit = () => react({ jsxImportSource: '/src/i18n' })

// The homepage is a finished page of its own, in two languages:
//   homepage/en.html -> ligpit.com/      homepage/de.html -> ligpit.com/de/
// All other pages are the React app, which is saved as app.html (see public/_redirects).
//
// Every page in public/sitemap.xml is also saved as a ready-made page with its full text,
// for example ligpit.com/pricing -> dist/pricing.html. Search engines and AI tools can read
// these without running any code. If a ready-made page is missing, app.html is used instead.
const homepages = {
  name: 'ligpit-homepages',
  apply: 'build',
  async closeBundle() {
    renameSync('dist/index.html', 'dist/app.html')
    mkdirSync('dist/de', { recursive: true })
    copyFileSync('homepage/en.html', 'dist/index.html')
    copyFileSync('homepage/de.html', 'dist/de/index.html')
    await readyMadePages()
  },
}

async function readyMadePages() {
  const temp = 'node_modules/.ligpit-pages'
  await build({
    configFile: false,
    logLevel: 'warn',
    plugins: [reactForLigpit()],
    build: { ssr: 'src/prerender.jsx', outDir: temp, emptyOutDir: true, copyPublicDir: false },
  })
  const { render } = await import(pathToFileURL(resolve(temp, 'prerender.js')).href)
  const template = readFileSync('dist/app.html', 'utf8')
  const sitemap = readFileSync('public/sitemap.xml', 'utf8')
  const paths = [...sitemap.matchAll(/<loc>https:\/\/ligpit\.com([^<]*)<\/loc>/g)]
    .map((m) => m[1])
    .filter((p) => p !== '/' && p !== '/de/')
  for (const path of paths) {
    const file = `dist${path}.html`
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, render(path, template))
  }
  rmSync(temp, { recursive: true, force: true })
  console.log(`Ready-made pages written: ${paths.length}`)
}

export default defineConfig({
  plugins: [reactForLigpit(), homepages],
})
