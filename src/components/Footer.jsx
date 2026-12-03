import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react'
import { SITE } from '../data/site'
import { LinkedInIcon } from './SocialIcons'

const explore = [
  { label: 'About', href: '/#about' },
  { label: 'Expertise', href: '/#expertise' },
  { label: 'Beyond SEO', href: '/#beyond-search' },
  { label: 'Selected work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Insights', href: '/insights' },
]

const focus = [
  { label: 'Technical SEO', href: '/insights/technical-seo-fundamentals' },
  { label: 'Search intent', href: '/insights/search-intent-content-optimization' },
  { label: 'Local SEO Nepal', href: '/insights/local-seo-for-nepali-businesses' },
  { label: 'AEO & GEO', href: '/insights/seo-vs-aeo-vs-geo' },
  { label: 'SEO careers', href: '/insights/become-junior-seo-executive-nepal' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5" aria-label="Rijan Maharjan — home">
              <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-lime font-serif text-[1.2rem] leading-none text-ink">
                R
              </span>
              <span className="font-serif text-[1.6rem] leading-none text-cream">
                Rijan<span className="text-lime">.</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-mute">
              A search-focused portfolio built on structure, intent, and evidence — documenting the
              work behind the recommendations.
            </p>
            <span className="level-pill level-practicing mt-6">{SITE.availability}</span>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-mute transition-colors hover:border-lime/40 hover:text-lime"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon size={15} />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-mute transition-colors hover:border-lime/40 hover:text-lime"
                aria-label="Email Rijan Maharjan"
              >
                <Mail size={15} />
              </a>
              <a
                href={SITE.cv}
                download
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-mute transition-colors hover:border-lime/40 hover:text-lime"
                aria-label="Download CV"
              >
                <Download size={15} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-mute-2">Explore</p>
            <ul className="mt-5 space-y-3">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-[13px] text-mute transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-mute-2">Focus</p>
            <ul className="mt-5 space-y-3">
              {focus.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-[13px] text-mute transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-mute-2">Connect</p>
            <ul className="mt-5 space-y-3.5 text-[13px] text-mute">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start gap-2.5 break-all transition-colors hover:text-cream"
                >
                  <Mail size={14} className="mt-0.5 shrink-0 text-lime" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.phoneHref}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-cream"
                >
                  <Phone size={14} className="shrink-0 text-lime" />
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="mt-0.5 shrink-0 text-lime" />
                {SITE.location}
              </li>
            </ul>
            <Link to="/#contact" className="link-arrow mt-6">
              Let&apos;s build something
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 text-[11px] text-mute-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {SITE.year} {SITE.name}. Built and maintained in Kathmandu, Nepal.
          </p>
          <div className="flex items-center gap-5">
            <span className="hidden sm:inline">No invented metrics. Just documented work.</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 font-mono uppercase tracking-[0.12em] text-mute transition-colors hover:text-lime"
            >
              Back to top
              <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
