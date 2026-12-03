import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const ssrEntry = path.join(root, '.ssr', 'entry-server.js')

const escapeHtml = (value = '') =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const scriptSafeJson = (value) => JSON.stringify(value).replace(/</g, '\\u003c')

function buildMetaTags(seo) {
  const title = escapeHtml(seo.title)
  const description = escapeHtml(seo.description)
  const image = escapeHtml(seo.image)

  const jsonLd = seo.jsonLd
    .map((item) => `    <script type="application/ld+json">${scriptSafeJson(item)}</script>`)
    .join('\n')

  return `<!-- SEO_META_START -->
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${escapeHtml(seo.canonical)}" />
    <meta name="robots" content="${escapeHtml(seo.robots)}" />
    <meta name="author" content="Rijan Maharjan" />
    <meta property="og:type" content="${escapeHtml(seo.type)}" />
    <meta property="og:site_name" content="Rijan Maharjan" />
    <meta property="og:locale" content="en_NP" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${escapeHtml(seo.canonical)}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:alt" content="Rijan Maharjan — SEO portfolio" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
${jsonLd}
    <!-- SEO_META_END -->`
}

function routeToFile(route) {
  if (route === '/') return path.join(distDir, 'index.html')
  if (route === '/404') return path.join(distDir, '404.html')
  return path.join(distDir, route.replace(/^\//, ''), 'index.html')
}

function buildSitemap(origin, projects, posts, today) {
  const url = (loc, lastmod, changefreq, priority) => `  <url>
    <loc>${escapeHtml(`${origin}${loc}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`

  const entries = [
    url('/', today, 'monthly', '1.0'),
    url('/insights', posts[0]?.date ?? today, 'weekly', '0.8'),
    ...projects.map((project) => url(`/work/${project.slug}`, today, 'yearly', '0.8')),
    ...posts.map((post) => url(`/insights/${post.slug}`, post.date, 'yearly', '0.7')),
  ]

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`
}

function buildRobots(origin) {
  return `User-agent: *
Allow: /

# No private areas on this site. Keep the 404 out of the index.
Disallow: /404

Sitemap: ${origin}/sitemap.xml
`
}

async function main() {
  const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8')

  if (!template.includes('<!-- SEO_META_START -->') || !template.includes('<div id="root"></div>')) {
    throw new Error('dist/index.html is missing SEO markers or the root mount point.')
  }

  const { render, getSeo, getRoutes } = await import(
    pathToFileURL(ssrEntry).href
  )
  const [{ PROJECTS }, { POSTS }, { SITE }] = await Promise.all([
    import(pathToFileURL(path.join(root, 'src/data/projects.js')).href),
    import(pathToFileURL(path.join(root, 'src/data/posts.js')).href),
    import(pathToFileURL(path.join(root, 'src/data/site.js')).href),
  ])
  const routes = [...getRoutes(), '/404']
  const today = new Date().toISOString().slice(0, 10)

  for (const route of routes) {
    const seo = getSeo(route)
    const appHtml = render(route)

    let html = template.replace(
      /<!-- SEO_META_START -->[\s\S]*?<!-- SEO_META_END -->/,
      buildMetaTags(seo),
    )
    html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

    const file = routeToFile(route)
    await fs.mkdir(path.dirname(file), { recursive: true })
    await fs.writeFile(file, html, 'utf8')
  }

  console.log(`Prerendered ${routes.length} routes with per-page SEO metadata.`)

  const origin = SITE.url.replace(/\/$/, '')
  await Promise.all([
    fs.writeFile(path.join(distDir, 'sitemap.xml'), buildSitemap(origin, PROJECTS, POSTS, today), 'utf8'),
    fs.writeFile(path.join(distDir, 'robots.txt'), buildRobots(origin), 'utf8'),
  ])
  console.log(`Generated sitemap.xml (${routes.length - 1} URLs) and robots.txt.`)
}

main().catch((error) => {
  console.error('Prerender failed:', error)
  process.exit(1)
})
