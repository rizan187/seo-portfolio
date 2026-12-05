import { Search } from 'lucide-react'

export default function SerpPreview() {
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
          <span className="font-mono text-[8px] text-mute-2">rijanmaharjan0.com.np</span>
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
