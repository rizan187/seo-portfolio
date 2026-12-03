import { Link } from 'react-router-dom'

function PortraitPhoto() {
  return (
    <picture className="block h-full w-full">
      <source srcSet="/portrait/rijan-maharjan-880.avif" type="image/avif" />
      <source srcSet="/portrait/rijan-maharjan-880.webp" type="image/webp" />
      <img
        src="/portrait/rijan-maharjan-880.jpg"
        alt="Rijan Maharjan, aspiring SEO professional from Kathmandu, Nepal"
        width="880"
        height="1100"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </picture>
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
            <PortraitPhoto />
          </div>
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
