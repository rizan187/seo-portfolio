import { MapPin, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

function PortraitArt() {
  return (
    <svg
      viewBox="0 0 520 650"
      className="h-full w-full"
      role="img"
      aria-label="Portrait placeholder for Rijan Maharjan"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="portrait-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#151c26" />
          <stop offset="0.55" stopColor="#0e141c" />
          <stop offset="1" stopColor="#090d13" />
        </linearGradient>
        <linearGradient id="portrait-bust" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2b3646" />
          <stop offset="0.6" stopColor="#202a38" />
          <stop offset="1" stopColor="#151d28" />
        </linearGradient>
        <linearGradient id="portrait-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9f26b" stopOpacity="0.3" />
          <stop offset="1" stopColor="#74e3c1" stopOpacity="0" />
        </linearGradient>
        <pattern id="portrait-grid" width="34" height="34" patternUnits="userSpaceOnUse">
          <path d="M34 0H0V34" fill="none" stroke="#ffffff" strokeOpacity="0.045" />
        </pattern>
        <radialGradient id="portrait-vignette" cx="50%" cy="42%" r="72%">
          <stop offset="0.55" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.55" />
        </radialGradient>
      </defs>

      <rect width="520" height="650" fill="url(#portrait-bg)" />
      <rect width="520" height="650" fill="url(#portrait-grid)" />
      <circle cx="330" cy="138" r="190" fill="url(#portrait-glow)" opacity="0.55" />

      <circle cx="260" cy="268" r="172" fill="none" stroke="#c9f26b" strokeOpacity="0.18" />
      <circle
        cx="260"
        cy="268"
        r="214"
        fill="none"
        stroke="#c9f26b"
        strokeOpacity="0.1"
        strokeDasharray="2 10"
      />
      <path
        d="M76 268h28M428 268h28M260 60v28M260 476v28"
        stroke="#c9f26b"
        strokeOpacity="0.22"
      />

      <path
        d="M118 650c9-104 61-176 142-194 81 18 133 90 142 194H118z"
        fill="url(#portrait-bust)"
      />
      <rect x="231" y="302" width="58" height="66" rx="22" fill="url(#portrait-bust)" />
      <circle cx="260" cy="242" r="83" fill="url(#portrait-bust)" />
      <path
        d="M314 176c25 20 41 51 41 86 0 53-37 96-87 105 41 0 76-35 84-80 7-42-8-83-38-111z"
        fill="#c9f26b"
        opacity="0.16"
      />
      <path
        d="M187 190c13-30 41-51 73-51 29 0 55 17 70 42-17-11-37-18-58-18-34 0-64 10-85 27z"
        fill="#ffffff"
        opacity="0.05"
      />

      <g stroke="#ffffff" strokeOpacity="0.055">
        <path d="M0 356h520M0 386h520M0 416h520M0 446h520M0 476h520" />
      </g>
      <rect width="520" height="650" fill="url(#portrait-vignette)" />

      <g fill="#c9f26b" opacity="0.7">
        <circle cx="104" cy="104" r="2.4" />
        <circle cx="424" cy="520" r="2.4" />
      </g>
    </svg>
  )
}

function SerpPreview() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-[#0c1119]/95 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur">
      <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5">
        <span className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff9382]/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#ffc978]/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#74e3c1]/60" />
        </span>
        <span className="ml-1 flex-1 truncate rounded bg-white/[0.04] px-2 py-1 font-mono text-[8px] tracking-[0.06em] text-mute-2">
          google.com/search?q=junior+seo+executive+nepal
        </span>
        <Search size={11} className="text-mute-2" />
      </div>

      <div className="p-4">
        <div className="flex items-center gap-2 rounded-lg border border-line bg-white/[0.025] px-3 py-2">
          <Search size={12} className="text-lime" />
          <span className="text-[11px] text-cream/85">junior seo executive nepal</span>
          <span className="ml-auto h-3.5 w-px bg-line" />
        </div>

        <div className="mt-4 flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-lime font-mono text-[8px] font-semibold text-ink">
            R
          </span>
          <span className="text-[9px] font-medium text-cream/80">Rijan Maharjan</span>
          <span className="font-mono text-[8px] text-mute-2">rijanmaharjan.com.np</span>
        </div>
        <p className="mt-2 text-[12px] font-medium leading-snug text-[#8fb8ff]">
          Rijan Maharjan — SEO Portfolio &amp; Insights
        </p>
        <p className="mt-1 text-[10px] leading-relaxed text-mute">
          Aspiring SEO professional in Kathmandu. Technical SEO, search intent, AEO and GEO —
          documented through academic and practice projects.
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-line/70 pt-2.5">
          <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-mute-2">
            SERP preview
          </span>
          <span className="flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.1em] text-lime/80">
            <span className="h-1 w-1 rounded-full bg-lime" />
            Design concept
          </span>
        </div>
      </div>
    </div>
  )
}

export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[470px] lg:mr-0">
      <div
        className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(201,242,107,0.2), transparent 70%)' }}
      />

      <div className="relative">
        <div className="relative overflow-hidden rounded-[1.15rem] border border-line bg-panel">
          <div className="aspect-[4/5]">
            <PortraitArt />
          </div>

          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-5">
            <span className="eyebrow text-cream/60">Portrait / 01</span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/10 bg-ink/40 px-2 py-1 backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-lime" />
              <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-cream/75">
                Open to work
              </span>
            </span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/75 to-transparent px-5 pb-5 pt-24">
            <p className="eyebrow text-lime">Rijan Maharjan</p>
            <p className="mt-2 font-serif text-[1.75rem] leading-none text-cream">
              Aspiring SEO professional
            </p>
            <p className="mt-2.5 flex items-center gap-1.5 text-[11px] text-mute">
              <MapPin size={11} className="text-mint" />
              Asan, Kathmandu · Nepal
            </p>
          </div>

          <span className="pointer-events-none absolute bottom-4 right-4 h-7 w-7 border-b border-r border-lime/40" />
          <span className="pointer-events-none absolute left-4 top-16 h-7 w-7 border-l border-t border-white/10" />
        </div>

        <div className="mt-5 lg:absolute lg:-bottom-16 lg:-left-16 lg:mt-0 lg:w-[330px]">
          <SerpPreview />
        </div>
      </div>

      <Link
        to="/#work"
        className="mt-6 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-mute-2 transition-colors hover:text-lime lg:absolute lg:-right-4 lg:top-1/2 lg:mt-0 lg:rotate-90 lg:origin-center"
      >
        Scroll to explore
        <span className="h-px w-8 bg-current" />
      </Link>
    </div>
  )
}
