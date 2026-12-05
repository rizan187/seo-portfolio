/**
 * Builds the downloadable CV from documented facts only.
 * Run with `npm run cv` after editing src/data/site.js or this file.
 */
import { createWriteStream, promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import PDFDocument from 'pdfkit'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const output = path.join(root, 'public', 'rijan-maharjan-cv.pdf')

const INK = '#111820'
const MUTED = '#4d5866'
const ACCENT = '#1f4a35'
const RULE = '#d7d9d2'

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 38, bottom: 34, left: 46, right: 46 },
  info: {
    Title: 'Rijan Maharjan — SEO CV',
    Author: 'Rijan Maharjan',
    Subject: 'Aspiring SEO professional — CV',
    Keywords: 'SEO, technical SEO, search intent, AEO, GEO, Kathmandu, Nepal',
    CreationDate: new Date('2026-12-03T00:00:00Z'),
  },
})

const stream = createWriteStream(output)
doc.pipe(stream)

let pageCount = 1
doc.on('page', () => {
  pageCount += 1
})

const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right
const left = doc.page.margins.left

function section(title) {
  doc.moveDown(0.8)
  doc
    .font('Helvetica-Bold')
    .fontSize(7.8)
    .fillColor(ACCENT)
    .text(title.toUpperCase(), { characterSpacing: 1.5 })
  doc.moveDown(0.15)
  doc
    .strokeColor(RULE)
    .lineWidth(0.7)
    .moveTo(left, doc.y)
    .lineTo(left + pageWidth, doc.y)
    .stroke()
  doc.moveDown(0.4)
}

function role(title, meta, dates) {
  const top = doc.y
  doc.font('Helvetica-Bold').fontSize(9.6).fillColor(INK).text(title, { width: pageWidth - 140 })
  doc
    .font('Helvetica')
    .fontSize(8)
    .fillColor(MUTED)
    .text(dates, left, top, { width: pageWidth, align: 'right' })
  doc.font('Helvetica-Oblique').fontSize(8.4).fillColor(ACCENT).text(meta)
  doc.moveDown(0.15)
}

function bullets(items, size = 8.4) {
  items.forEach((item) => {
    const y = doc.y
    doc.font('Helvetica').fontSize(size).fillColor(MUTED)
    doc.text('•', left + 4, y, { width: 8 })
    doc.text(item, left + 16, y, { width: pageWidth - 16, lineGap: 1.1 })
    doc.moveDown(0.1)
  })
}

function paragraph(text, size = 8.6) {
  doc.font('Helvetica').fontSize(size).fillColor(MUTED).text(text, { lineGap: 1.4 })
}

function project(title, description) {
  const top = doc.y
  doc.font('Helvetica-Bold').fontSize(8.7).fillColor(INK).text(title, left, top, { width: 170 })
  doc
    .font('Helvetica')
    .fontSize(8.2)
    .fillColor(MUTED)
    .text(description, left + 178, top, { width: pageWidth - 178, lineGap: 1.1 })
  doc.moveDown(0.22)
}

// Header
doc.font('Helvetica-Bold').fontSize(21).fillColor(INK).text('Rijan Maharjan')
doc.moveDown(0.1)
doc
  .font('Helvetica')
  .fontSize(9.4)
  .fillColor(ACCENT)
  .text('Aspiring SEO Professional  ·  Junior SEO Executive / SEO Intern')
doc.moveDown(0.25)
doc
  .font('Helvetica')
  .fontSize(8.1)
  .fillColor(MUTED)
  .text(
    'Asan, Kathmandu, Nepal  ·  contact@rijanmaharjan0.com.np  ·  +977-9863482063  ·  rijanmaharjan0.com.np',
    { lineGap: 1.2 },
  )

// Profile
section('Profile')
paragraph(
  'BCA student with a strong interest in SEO and digital marketing, and a web development background that helps me understand how pages are structured, optimized, and experienced by users. Building practical skills in search intent, content relevance, technical website optimization, and emerging AI search through academic and personal projects. Seeking an SEO internship or junior SEO executive role where I can contribute to organic visibility and learn inside a real team.',
)

// Education
section('Education')
role('Bachelor in Computer Application (BCA)', 'Trinity International College', '2022 — Present')
bullets(['Coursework in programming, databases, web technologies, and information systems.'])
role('+2 Management (Computer Science)', 'Trinity International College', '2019 — 2021')
bullets(['Foundation in computer science and business management.'])

// Experience
section('Experience')
role('Web Design Trainee', 'IT Training Nepal', '2019')
bullets([
  'Developed responsive websites using HTML, CSS, and JavaScript.',
  'Learned UI/UX principles and applied them to page layouts.',
  'Explored website optimization techniques and accessibility basics.',
])

// Skills
section('Skills')
const skillRows = [
  ['SEO', 'On-page SEO, technical SEO fundamentals, keyword research, search intent, content relevance, internal linking, local SEO basics.'],
  ['Emerging search', 'AEO and GEO — active learning, not claimed professional expertise.'],
  ['Web', 'HTML5, CSS3, JavaScript, React, SQL, responsive design, UI/UX fundamentals.'],
  ['Analysis', 'Search Console and Analytics (familiar), Google Trends, PageSpeed Insights, Excel; entry-level SEO tools.'],
]
skillRows.forEach(([label, value]) => {
  const y = doc.y
  doc.font('Helvetica-Bold').fontSize(8.4).fillColor(INK).text(`${label}: `, left, y, { width: 84 })
  doc
    .font('Helvetica')
    .fontSize(8.4)
    .fillColor(MUTED)
    .text(value, left + 88, y, { width: pageWidth - 88, lineGap: 1.2 })
  doc.moveDown(0.22)
})

// Projects
section('Academic & Practice Projects')
project(
  'SEO-Friendly Website Structure',
  'Rebuilt page structure with semantic landmarks, a logical heading outline, and descriptive internal links. Documented process and learning only.',
)
project(
  'Keyword Research & Content Relevance',
  'Grouped research into intent-led clusters, mapped each cluster to one page, and reviewed titles, headings, and body copy for relevance.',
)
project(
  'Website Performance & UX Review',
  'Identified render-blocking resources, oversized assets, and layout stability issues in a practice build; applied fixes and re-measured.',
)
project(
  'Responsive Website Development',
  'Built mobile-first layouts across small, medium, and large screens with attention to readability, touch targets, and content parity.',
)

// Additional
section('Additional')
paragraph(
  'Portfolio: rijanmaharjan0.com.np — case studies, SEO insights, and a documented learning archive. Skill levels are self-assessed and labelled honestly; no certifications, client results, rankings, or traffic figures are claimed.',
)

doc.end()

const finished = new Promise((resolve, reject) => {
  stream.on('finish', resolve)
  stream.on('error', reject)
})

await finished
const stats = await fs.stat(output)
console.log(`rijan-maharjan-cv.pdf: ${Math.round(stats.size / 1024)} KB, ${pageCount} page(s)`)
if (pageCount > 1) {
  console.warn('CV spilled onto more than one page — trim content or spacing.')
}
