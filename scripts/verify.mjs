/**
 * Post-build sanity checks: titles, descriptions, canonicals, headings,
 * structured data, internal links, duplicate ids, and sitemap coverage.
 * Run with `npm run verify` after `npm run build`.
 */
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

const problems = []
const seenTitles = new Map()
let checked = 0

const fileForRoute = (route) =>
  route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.replace(/^\/|\/$/g, ''), 'index.html')

async function listRoutes() {
  const routes = ['/', '/insights']
  for (const group of ['insights', 'work']) {
    let entries = []
    try {
      entries = await fs.readdir(path.join(dist, group), { withFileTypes: true })
    } catch {
      continue
    }
    for (const entry of entries) {
      if (entry.isDirectory()) routes.push(`/${group}/${entry.name}`)
    }
  }
  return routes
}

function hrefs(html) {
  return [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1])
}

function ids(html) {
  return [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])
}

async function exists(target) {
  try {
    await fs.access(target)
    return true
  } catch {
    return false
  }
}

const routes = await listRoutes()
const sitemap = await fs.readFile(path.join(dist, 'sitemap.xml'), 'utf8')

for (const route of routes) {
  const file = fileForRoute(route)
  const html = await fs.readFile(file, 'utf8')
  checked += 1

  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
  if (!title) problems.push(`${route}: missing title`)
  else if (seenTitles.has(title)) problems.push(`${route}: duplicate title with ${seenTitles.get(title)}`)
  else seenTitles.set(title, route)

  if (!/<meta name="description" content="[^"]+"/.test(html)) {
    problems.push(`${route}: missing meta description`)
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  if (!canonical || !canonical.startsWith('https://')) {
    problems.push(`${route}: missing or non-absolute canonical`)
  }

  const h1Count = (html.match(/<h1[\s>]/g) || []).length
  if (h1Count !== 1) problems.push(`${route}: ${h1Count} h1 elements`)

  if (!html.includes(`<div id="root"><`)) {
    problems.push(`${route}: root is not prerendered`)
  }

  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  if (route !== '/404' && jsonLd.length === 0) problems.push(`${route}: no JSON-LD`)
  for (const [, json] of jsonLd) {
    try {
      JSON.parse(json.replace(/\\u003c/g, '<'))
    } catch {
      problems.push(`${route}: invalid JSON-LD`)
    }
  }

  const duplicateIds = ids(html).filter((id, index, all) => all.indexOf(id) !== index)
  if (duplicateIds.length > 0) {
    problems.push(`${route}: duplicate ids ${[...new Set(duplicateIds)].join(', ')}`)
  }

  for (const href of hrefs(html)) {
    if (/^(https?:)?\/\//.test(href) || /^(mailto:|tel:|#)/.test(href)) continue
    if (/\.(svg|png|jpg|jpeg|webp|avif|pdf|xml|webmanifest|css|js|ico)$/.test(href)) continue
    const base = href.split('#')[0].split('?')[0]
    if (!base) continue
    const target = fileForRoute(base.endsWith('/') ? base : base)
    if (!(await exists(target))) problems.push(`${route}: broken link ${href}`)
  }

  if (route !== '/404' && !sitemap.includes(`https://rijanmaharjan0.com.np${route === '/' ? '/' : route}`)) {
    problems.push(`${route}: missing from sitemap`)
  }
}

const notFoundHtml = await fs.readFile(path.join(dist, '404.html'), 'utf8')
if (!/name="robots" content="noindex/.test(notFoundHtml)) {
  problems.push('/404: missing noindex')
}
if (sitemap.includes('/404')) problems.push('sitemap: should not list /404')

if (problems.length > 0) {
  console.error(`✗ ${problems.length} problem(s) across ${checked} routes:\n`)
  problems.forEach((problem) => console.error(`  - ${problem}`))
  process.exit(1)
}

console.log(`✓ ${checked} routes checked: unique titles, valid metadata, one h1, valid JSON-LD, no broken internal links.`)
