import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Compass } from 'lucide-react'

export default function NotFound() {
  const { pathname } = useLocation()

  return (
    <section className="relative overflow-hidden">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />

      <div className="container-x relative flex min-h-[78vh] flex-col items-center justify-center py-32 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3 py-1.5">
          <Compass size={11} className="text-lime" />
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-mute">
            404 / Off the map
          </span>
        </span>

        <p className="mt-10 font-serif text-[clamp(5rem,16vw,11rem)] leading-none text-cream/10">
          404
        </p>

        <h1 className="mt-2 max-w-2xl text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.03] text-cream">
          This page went missing from the{' '}
          <em className="text-display italic text-lime">index.</em>
        </h1>

        <p className="mt-5 max-w-lg text-[13.5px] leading-relaxed text-mute">
          The link may be old, the URL may have changed, or the page was never published. The
          homepage is a good place to pick up the trail.
        </p>

        {pathname ? (
          <p className="mt-4 max-w-full truncate rounded-md border border-line bg-white/[0.02] px-3 py-1.5 font-mono text-[9px] text-mute-2">
            {pathname}
          </p>
        ) : null}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={14} />
            Back home
          </Link>
          <Link to="/insights" className="btn btn-outline">
            Browse insights
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
