import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowUpRight, Download, GraduationCap, MapPin } from 'lucide-react'
import { HERO_TAGS, SITE } from '../data/site'
import HeroVisual from '../components/HeroVisual'

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line/60">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(116,227,193,0.12), transparent 70%)' }}
      />

      <div className="container-x relative pb-24 pt-32 sm:pt-36 lg:pb-36 lg:pt-40">
        <div className="grid items-center gap-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10 xl:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.025] px-3 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-lime" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/75">
                {SITE.availability}
              </span>
            </span>

            <p className="eyebrow mt-7 text-mute">
              Rijan Maharjan <span className="mx-1.5 text-mute-2">/</span> Kathmandu, Nepal
            </p>

            <h1 className="mt-4 text-[clamp(2.85rem,6.1vw,5.25rem)] leading-[0.97] tracking-[-0.055em] text-cream">
              Turning search
              <br className="hidden sm:block" /> intent into{' '}
              <span className="text-display italic text-lime">organic visibility.</span>
            </h1>

            <p className="mt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-mute">
              Junior SEO Executive
              <span className="mx-2 text-mute-2">|</span>
              SEO Intern
              <span className="mx-2 text-mute-2">|</span>
              Web Optimization Enthusiast
            </p>

            <p className="mt-6 max-w-xl text-[1.06rem] leading-[1.75] text-mute">
              I&apos;m Rijan Maharjan, an aspiring SEO professional from Kathmandu, Nepal, passionate
              about SEO, AEO, GEO, and building search-friendly digital experiences.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/#work" className="btn btn-primary">
                Explore my work
                <ArrowDownRight size={15} />
              </Link>
              <Link to="/#contact" className="btn btn-outline">
                Let&apos;s connect
                <ArrowUpRight size={15} />
              </Link>
              <a href={SITE.cv} download className="link-arrow ml-1 !text-mute hover:!text-cream">
                <Download size={13} />
                Download CV
              </a>
            </div>

            <div className="mt-10 flex flex-col gap-3 border-t border-line/70 pt-6 text-[12px] text-mute sm:flex-row sm:flex-wrap sm:gap-x-7">
              <span className="flex items-center gap-2">
                <MapPin size={13} className="text-mint" />
                Asan, Kathmandu, Nepal
              </span>
              <span className="flex items-center gap-2">
                <GraduationCap size={13} className="text-mint" />
                BCA, Trinity International College
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-mute-2">
                Focus
              </span>
              {HERO_TAGS.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pb-16 lg:pb-12">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
