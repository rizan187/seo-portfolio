import { ChevronRight, Gauge, Search } from 'lucide-react'

function Bar({ className = 'w-full', height = 'h-1.5', tone = 'bg-white/10' }) {
  return <span className={`block rounded-full ${height} ${tone} ${className}`} />
}

function Chrome({ children, url, className = '' }) {
  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-[#0a0e14] ${className}`}
    >
      <div className="flex shrink-0 items-center gap-2 border-b border-line px-3 py-2">
        <span className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-sm bg-white/[0.035] px-2 py-1 font-mono text-[7px] tracking-[0.05em] text-mute-2">
          {url}
        </span>
      </div>
      <div className="relative min-h-0 flex-1 p-3">{children}</div>
    </div>
  )
}

function StructureVisual() {
  return (
    <Chrome url="practice-site / index.html">
      <div className="flex h-full flex-col gap-2">
        <div className="flex items-center justify-between rounded border border-lime/30 bg-lime/[0.045] px-2 py-1.5">
          <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-lime/90">&lt;header&gt;</span>
          <span className="flex gap-1">
            <Bar className="w-6" height="h-1" />
            <Bar className="w-4" height="h-1" />
            <Bar className="w-5" height="h-1" />
          </span>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[0.55fr_1.8fr] gap-2">
          <div className="flex flex-col justify-between rounded border border-dashed border-white/10 p-2">
            <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-mint/80">&lt;nav&gt;</span>
            <div className="space-y-1.5">
              <Bar className="w-full" height="h-1" />
              <Bar className="w-4/5" height="h-1" />
              <Bar className="w-3/4" height="h-1" />
            </div>
            <span className="font-mono text-[6px] text-mute-2">landmarks</span>
          </div>

          <div className="flex min-h-0 flex-col gap-2">
            <div className="rounded border border-lime/30 bg-lime/[0.04] p-2">
              <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-lime/90">
                &lt;main&gt; · h1
              </span>
              <div className="mt-1.5 space-y-1">
                <Bar className="w-4/5" height="h-1.5" tone="bg-white/20" />
                <Bar className="w-2/3" height="h-1" />
              </div>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-1.5">
              {[0, 1, 2].map((item) => (
                <div key={item} className="rounded border border-white/10 bg-white/[0.025] p-1.5">
                  <Bar className="w-5" height="h-1" tone="bg-mint/40" />
                  <div className="mt-1.5 space-y-1">
                    <Bar height="h-1" />
                    <Bar className="w-4/5" height="h-1" />
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded border border-dashed border-white/10 px-2 py-1.5">
              <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-mute">h2 → h3 outline</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between rounded border border-white/10 px-2 py-1.5">
          <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-mute-2">&lt;footer&gt;</span>
          <span className="flex gap-1">
            <Bar className="w-4" height="h-1" />
            <Bar className="w-6" height="h-1" />
          </span>
        </div>
      </div>
    </Chrome>
  )
}

function KeywordsVisual() {
  const columns = [
    { label: 'Seed', tone: 'text-mint', chips: ['SEO', 'search', 'website'] },
    { label: 'Related', tone: 'text-cream', chips: ['technical seo', 'local seo', 'search intent', 'seo tools'] },
  ]

  return (
    <Chrome url="research / keyword-clusters">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 rounded-md border border-line bg-white/[0.025] px-2 py-1.5">
          <Search size={10} className="text-lime" />
          <span className="font-mono text-[8px] text-cream/75">expand: seo nepal</span>
          <span className="ml-auto rounded-sm bg-lime/10 px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-[0.1em] text-lime">
            intent first
          </span>
        </div>

        <div className="mt-3 grid min-h-0 flex-1 grid-cols-[1fr_auto_1.1fr_auto_1fr] gap-1.5">
          {columns.map((column, index) => (
            <div key={column.label} className="contents">
              <div className="flex min-w-0 flex-col rounded border border-white/10 bg-white/[0.02] p-2">
                <span className={`font-mono text-[7px] uppercase tracking-[0.12em] ${column.tone}`}>
                  {column.label}
                </span>
                <div className="mt-2 flex flex-wrap gap-1">
                  {column.chips.map((chip) => (
                    <span
                      key={chip}
                      className="max-w-full truncate rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-0.5 text-[7px] text-mute"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
              <ChevronRight size={10} className="self-center text-mute-2" />
              {index === 0 ? null : null}
            </div>
          ))}

          <div className="flex min-w-0 flex-col rounded border border-lime/25 bg-lime/[0.035] p-2">
            <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-lime">Intent</span>
            <div className="mt-2 space-y-1.5">
              {['Informational', 'Commercial', 'Local'].map((intent) => (
                <div
                  key={intent}
                  className="flex items-center justify-between rounded border border-white/10 px-1.5 py-1"
                >
                  <span className="text-[7px] text-cream/80">{intent}</span>
                  <span className="h-1 w-1 rounded-full bg-lime" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between rounded border border-white/10 px-2 py-1.5">
          <span className="font-mono text-[6px] uppercase tracking-[0.12em] text-mute-2">
            one cluster → one page
          </span>
          <span className="font-mono text-[6px] text-mint/80">map, don&apos;t repeat</span>
        </div>
      </div>
    </Chrome>
  )
}

function PerformanceVisual() {
  return (
    <Chrome url="audit / mobile-performance">
      <div className="grid h-full grid-cols-[1.25fr_0.85fr] gap-2.5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 rounded border border-white/10 bg-white/[0.02] p-2">
            <span className="relative grid h-10 w-10 shrink-0 place-items-center">
              <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full -rotate-90">
                <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                <circle
                  cx="20"
                  cy="20"
                  r="16"
                  fill="none"
                  stroke="#c9f26b"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="68 100"
                  opacity="0.8"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="11"
                  fill="none"
                  stroke="#74e3c1"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="30 100"
                  opacity="0.55"
                />
              </svg>
              <Gauge size={10} className="text-mute" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-cream/80">
                Core Web Vitals
              </p>
              <p className="mt-0.5 font-mono text-[6px] text-mute-2">audit, don&apos;t chase a score</p>
            </div>
          </div>

          <div className="flex-1 space-y-1.5 rounded border border-white/10 p-2">
            <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-mute">
              Diagnostics
            </span>
            {['Largest asset', 'Render blocking', 'Layout stability'].map((item, index) => (
              <div key={item} className="flex items-center gap-1.5">
                <span
                  className={`h-1 w-1 rounded-full ${
                    index === 0 ? 'bg-amber' : index === 1 ? 'bg-mint' : 'bg-lime'
                  }`}
                />
                <span className="text-[7px] text-mute">{item}</span>
                <span className="ml-auto h-1 w-8 rounded-full bg-white/10" />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded border border-lime/25 bg-lime/[0.035] px-2 py-1.5">
            <span className="font-mono text-[6px] uppercase tracking-[0.1em] text-lime">Measure</span>
            <ChevronRight size={8} className="text-mute-2" />
            <span className="font-mono text-[6px] uppercase tracking-[0.1em] text-cream/70">Fix</span>
            <ChevronRight size={8} className="text-mute-2" />
            <span className="font-mono text-[6px] uppercase tracking-[0.1em] text-cream/70">Re-test</span>
          </div>
        </div>

        <div className="mx-auto flex h-full w-full max-w-[72px] flex-col rounded-[10px] border border-line bg-[#0c1119] p-1.5">
          <span className="mx-auto mb-1 h-0.5 w-4 rounded-full bg-white/15" />
          <div className="flex-1 rounded-sm border border-white/[0.07] p-1">
            <div className="h-5 rounded-sm bg-white/[0.05]" />
            <div className="mt-1 space-y-1">
              <Bar height="h-1" />
              <Bar className="w-4/5" height="h-1" />
              <Bar className="w-2/3" height="h-1" />
            </div>
            <div className="mt-1.5 grid grid-cols-2 gap-1">
              <span className="h-4 rounded-sm bg-white/[0.04]" />
              <span className="h-4 rounded-sm bg-white/[0.04]" />
            </div>
          </div>
          <span className="mt-1 text-center font-mono text-[5px] uppercase tracking-[0.1em] text-mute-2">
            mobile
          </span>
        </div>
      </div>
    </Chrome>
  )
}

function ResponsiveVisual() {
  return (
    <Chrome url="build / responsive-layout">
      <div className="flex h-full items-end gap-2">
        <div className="flex h-[94%] flex-1 flex-col rounded-md border border-line bg-[#0c1119] p-1.5">
          <div className="flex gap-1">
            <span className="h-1 w-1 rounded-full bg-white/15" />
            <span className="h-1 w-1 rounded-full bg-white/15" />
          </div>
          <div className="mt-1 flex flex-1 gap-1.5">
            <div className="w-1/4 rounded-sm border border-white/[0.07] p-1">
              <Bar className="w-full" height="h-1" />
              <div className="mt-1 space-y-1">
                <Bar height="h-0.5" />
                <Bar className="w-4/5" height="h-0.5" />
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <div className="h-4 rounded-sm bg-white/[0.05]" />
              <div className="grid flex-1 grid-cols-3 gap-1">
                <span className="rounded-sm border border-white/[0.07]" />
                <span className="rounded-sm border border-white/[0.07]" />
                <span className="rounded-sm border border-white/[0.07]" />
              </div>
            </div>
          </div>
          <span className="mt-1 font-mono text-[6px] uppercase tracking-[0.12em] text-lime/80">lg</span>
        </div>

        <div className="flex h-[74%] w-[24%] flex-col rounded-md border border-line bg-[#0c1119] p-1.5">
          <Bar className="w-full" height="h-3" tone="bg-white/[0.06]" />
          <div className="mt-1 flex-1 space-y-1 rounded-sm border border-white/[0.07] p-1">
            <Bar height="h-1" />
            <Bar className="w-4/5" height="h-1" />
            <div className="mt-1 grid grid-cols-2 gap-0.5">
              <span className="h-3 rounded-sm bg-white/[0.04]" />
              <span className="h-3 rounded-sm bg-white/[0.04]" />
            </div>
          </div>
          <span className="mt-1 font-mono text-[6px] uppercase tracking-[0.12em] text-mint/80">md</span>
        </div>

        <div className="flex h-[58%] w-[15%] flex-col rounded-md border border-line bg-[#0c1119] p-1">
          <span className="mx-auto mb-0.5 h-0.5 w-2.5 rounded-full bg-white/15" />
          <div className="flex-1 space-y-1 rounded-sm border border-white/[0.07] p-1">
            <Bar height="h-0.5" />
            <Bar className="w-3/4" height="h-0.5" />
            <span className="block h-2 rounded-sm bg-white/[0.05]" />
            <Bar height="h-0.5" />
          </div>
          <span className="mt-1 text-center font-mono text-[5px] uppercase tracking-[0.1em] text-lime/80">
            sm
          </span>
        </div>
      </div>
    </Chrome>
  )
}

const VISUALS = {
  structure: StructureVisual,
  keywords: KeywordsVisual,
  performance: PerformanceVisual,
  responsive: ResponsiveVisual,
}

export default function ProjectVisual({ variant = 'structure', className = '' }) {
  const Visual = VISUALS[variant] || StructureVisual
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-line bg-[#090d13] p-3 sm:p-4 ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
      <div className="relative aspect-[16/10] w-full">
        <Visual />
      </div>
    </div>
  )
}
