import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { NAV_LINKS, SITE } from '../data/site'

const MotionDiv = motion.div

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname, hash])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          scrolled || open
            ? 'border-line bg-ink/88 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="container-x flex h-[74px] items-center justify-between gap-6">
          <Link
            to="/"
            className="relative z-10 flex shrink-0 items-center gap-2.5"
            aria-label="Rijan Maharjan — home"
          >
            <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-lime font-serif text-[1.2rem] leading-none text-ink">
              R
            </span>
            <span>
              <span className="block font-serif text-[1.4rem] leading-none text-cream">
                Rijan<span className="text-lime">.</span>
              </span>
              <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.2em] text-mute-2">
                SEO · Kathmandu
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} to={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={`mailto:${SITE.email}`}
              className="font-mono text-[10px] uppercase tracking-[0.12em] text-mute transition-colors hover:text-cream"
            >
              {SITE.email}
            </a>
            <Link to="/#contact" className="btn btn-primary !px-4 !py-2.5">
              Let&apos;s connect
              <ArrowUpRight size={14} strokeWidth={2} />
            </Link>
          </div>

          <button
            type="button"
            className="relative z-10 grid h-10 w-10 place-items-center rounded-full border border-line text-cream lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <MotionDiv
            id="mobile-menu"
            className="fixed inset-0 z-40 overflow-y-auto bg-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(60% 40% at 80% 0%, rgba(201,242,107,0.10), transparent 70%)',
              }}
            />
            <div className="container-x relative flex min-h-full flex-col justify-between pb-10 pt-28">
              <nav aria-label="Mobile">
                <ul className="divide-y divide-line/70 border-y border-line/70">
                  {NAV_LINKS.map((item, index) => (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        className="group flex items-center justify-between py-4"
                        onClick={() => setOpen(false)}
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[9px] text-mute-2">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[1.85rem] leading-none tracking-[-0.04em] text-cream transition-colors group-hover:text-lime">
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight size={18} className="text-mute-2 group-hover:text-lime" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-12 space-y-5">
                <span className="level-pill level-practicing">{SITE.availability}</span>
                <div className="grid gap-3 text-sm text-mute">
                  <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5">
                    <Mail size={14} className="text-lime" />
                    {SITE.email}
                  </a>
                  <a href={`tel:${SITE.phoneHref}`} className="flex items-center gap-2.5">
                    <Phone size={14} className="text-lime" />
                    {SITE.phone}
                  </a>
                  <span className="flex items-center gap-2.5">
                    <MapPin size={14} className="text-lime" />
                    {SITE.location}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link to="/#contact" className="btn btn-primary">
                    Start a conversation
                    <ArrowUpRight size={14} />
                  </Link>
                  <a href={SITE.cv} className="btn btn-outline" download>
                    Download CV
                  </a>
                </div>
              </div>
            </div>
          </MotionDiv>
        ) : null}
      </AnimatePresence>
    </>
  )
}
