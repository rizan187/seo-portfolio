/**
 * Generates the static social-share image and app icon.
 * Run with `npm run assets` after changing the brand palette or copy.
 */
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.045" />
    </pattern>
    <radialGradient id="glow" cx="82%" cy="8%" r="62%">
      <stop offset="0" stop-color="#c9f26b" stop-opacity="0.16" />
      <stop offset="0.55" stop-color="#c9f26b" stop-opacity="0.03" />
      <stop offset="1" stop-color="#080a0f" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="card" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#151c26" />
      <stop offset="1" stop-color="#0c1119" />
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="#080a0f" />
  <rect width="1200" height="630" fill="url(#grid)" />
  <rect width="1200" height="630" fill="url(#glow)" />

  <circle cx="1035" cy="290" r="236" fill="none" stroke="#c9f26b" stroke-opacity="0.13" />
  <circle cx="1035" cy="290" r="176" fill="none" stroke="#74e3c1" stroke-opacity="0.12" />
  <circle cx="1035" cy="290" r="116" fill="none" stroke="#c9f26b" stroke-opacity="0.18" stroke-dasharray="2 8" />

  <g>
    <rect x="72" y="64" width="42" height="42" rx="10" fill="#c9f26b" />
    <text x="93" y="93" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="28" fill="#080a0f">R</text>
    <text x="130" y="82" font-family="Arial, Helvetica, sans-serif" font-size="15" letter-spacing="4" fill="#faf9f5">RIJAN MAHARJAN</text>
    <text x="130" y="103" font-family="Arial, Helvetica, sans-serif" font-size="10" letter-spacing="3" fill="#98a2b1">SEO / AEO / GEO - KATHMANDU, NEPAL</text>
  </g>

  <text x="72" y="248" font-family="Georgia, 'Times New Roman', serif" font-size="74" letter-spacing="-2.5" fill="#faf9f5">Turning search</text>
  <text x="72" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="74" letter-spacing="-2.5" fill="#faf9f5">intent into</text>
  <text x="72" y="412" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="74" letter-spacing="-2.5" fill="#c9f26b">organic visibility.</text>

  <line x1="72" y1="466" x2="520" y2="466" stroke="#232c39" />

  <text x="72" y="506" font-family="Arial, Helvetica, sans-serif" font-size="16" fill="#98a2b1">Technical SEO, search intent, and the shift toward</text>
  <text x="72" y="530" font-family="Arial, Helvetica, sans-serif" font-size="16" fill="#98a2b1">answer and generative engines.</text>

  <text x="72" y="582" font-family="Arial, Helvetica, sans-serif" font-size="11" letter-spacing="2.6" fill="#7a8698">RIJANMAHARJAN0.COM.NP</text>

  <g transform="translate(742 214)">
    <rect x="0" y="0" width="384" height="230" rx="18" fill="url(#card)" stroke="#232c39" />
    <rect x="26" y="24" width="120" height="22" rx="11" fill="#c9f26b" fill-opacity="0.12" stroke="#c9f26b" stroke-opacity="0.35" />
    <text x="86" y="39" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="9" letter-spacing="1.6" fill="#c9f26b">SEARCH INTENT</text>
    <circle cx="338" cy="35" r="5" fill="#c9f26b" />

    <rect x="26" y="70" width="250" height="10" rx="5" fill="#ffffff" fill-opacity="0.16" />
    <rect x="26" y="92" width="312" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.09" />
    <rect x="26" y="108" width="276" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.07" />
    <rect x="26" y="124" width="186" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.05" />

    <line x1="26" y1="152" x2="358" y2="152" stroke="#232c39" />
    <text x="26" y="176" font-family="Arial, Helvetica, sans-serif" font-size="8" letter-spacing="1.8" fill="#7a8698">SERP - ANSWER - CITATION</text>

    <g transform="translate(26 190)">
      <circle cx="6" cy="6" r="3" fill="#74e3c1" />
      <text x="18" y="9" font-family="Arial, Helvetica, sans-serif" font-size="9" fill="#74e3c1">Understand</text>
      <text x="98" y="9" font-family="Arial, Helvetica, sans-serif" font-size="9" fill="#7a8698">-&gt;</text>
      <text x="118" y="9" font-family="Arial, Helvetica, sans-serif" font-size="9" fill="#98a2b1">Structure</text>
      <text x="182" y="9" font-family="Arial, Helvetica, sans-serif" font-size="9" fill="#7a8698">-&gt;</text>
      <text x="202" y="9" font-family="Arial, Helvetica, sans-serif" font-size="9" fill="#c9f26b">Publish</text>
    </g>
  </g>
</svg>
`

const iconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" rx="38" fill="#080a0f" />
  <rect x="5" y="5" width="170" height="170" rx="34" fill="none" stroke="#c9f26b" stroke-opacity="0.22" stroke-width="2" />
  <text x="90" y="124" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="102" fill="#c9f26b">R</text>
  <circle cx="132" cy="50" r="7" fill="#74e3c1" />
</svg>
`

async function main() {
  await Promise.all([
    sharp(Buffer.from(ogSvg)).png().toFile(path.join(publicDir, 'og-image.png')),
    sharp(Buffer.from(iconSvg)).png().toFile(path.join(publicDir, 'apple-touch-icon.png')),
  ])

  const [og, icon] = await Promise.all([
    fs.stat(path.join(publicDir, 'og-image.png')),
    fs.stat(path.join(publicDir, 'apple-touch-icon.png')),
  ])

  console.log(`og-image.png: ${Math.round(og.size / 1024)} KB`)
  console.log(`apple-touch-icon.png: ${Math.round(icon.size / 1024)} KB`)
}

main().catch((error) => {
  console.error('Asset generation failed:', error)
  process.exit(1)
})
