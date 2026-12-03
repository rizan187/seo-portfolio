import { GraduationCap, MapPin, Search } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { CURRENTLY, JOURNEY } from '../data/site'

const facts = [
  {
    icon: MapPin,
    label: 'Based in',
    value: 'Asan, Kathmandu',
    note: 'Nepal · UTC+05:45',
  },
  {
    icon: GraduationCap,
    label: 'Studying',
    value: 'BCA, 2022–present',
    note: 'Trinity International College',
  },
  {
    icon: Search,
    label: 'Focused on',
    value: 'SEO, AEO & GEO',
    note: 'Search intent and technical SEO',
  },
]

export default function About() {
  return (
    <section id="about" className="theme-paper section-y relative overflow-hidden">
      <div className="grid-lines-dark pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                tone="light"
                index="01"
                label="About"
                title={
                  <>
                    A search-first mindset,{' '}
                    <em className="text-display italic text-[#2d4a35]">built on the web.</em>
                  </>
                }
              />
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-10 flex items-center gap-4 border-t border-[#12151b]/15 pt-6">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-[#12151b] font-serif text-lg text-lime">
                  RM
                </span>
                <div>
                  <p className="text-sm font-medium text-[#12151b]">Rijan Maharjan</p>
                  <p className="mt-0.5 text-xs text-[#5c6658]">
                    BCA student · SEO learner · Kathmandu
                  </p>
                </div>
              </div>

              <blockquote className="mt-10 max-w-md border-l border-[#12151b]/20 pl-5">
                <p className="font-serif text-[1.65rem] leading-[1.25] tracking-[-0.02em] text-[#1b2419]">
                  “Good SEO starts with a clear page, not a clever trick.”
                </p>
              </blockquote>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={60}>
              <div className="space-y-5 text-[1.01rem] leading-[1.8] text-[#4f584b]">
                <p className="text-[1.22rem] leading-[1.65] text-[#242d22]">
                  I&apos;m a Bachelor of Computer Application student with a strong interest in SEO and
                  digital marketing. My background in web development helps me understand how
                  websites are structured, optimized, and experienced by users.
                </p>
                <p>
                  I&apos;m interested in combining search intent, content relevance, technical website
                  optimization, and emerging AI search technologies to create better organic search
                  experiences.
                </p>
                <p>
                  I&apos;m continuously learning, experimenting, and developing practical skills to
                  become a well-rounded SEO professional. This site is where I document that
                  process — the structure, the reasoning, and the work behind each recommendation.
                </p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-9 grid gap-3 sm:grid-cols-3">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-[#12151b]/12 bg-white/35 p-4"
                  >
                    <fact.icon size={15} className="text-[#2d4a35]" />
                    <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.14em] text-[#5c6658]">
                      {fact.label}
                    </p>
                    <p className="mt-1.5 text-[13px] font-medium leading-snug text-[#171d16]">
                      {fact.value}
                    </p>
                    <p className="mt-1 text-[10px] leading-relaxed text-[#5f6a5b]">{fact.note}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 border-t border-[#12151b]/15 pt-7 lg:mt-20">
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow text-[#5f6a5b]">The path so far</p>
            <p className="font-mono text-[9px] tracking-[0.1em] text-[#5f6a5b]">2019 — Now</p>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-0">
            {JOURNEY.map((step, index) => (
              <Reveal key={step.year} delay={index * 70} className="relative sm:pr-8">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-[#2d4a35]">{step.year}</span>
                  <span className="h-px flex-1 bg-[#12151b]/15" />
                </div>
                <h3 className="mt-4 text-[1.02rem] font-medium text-[#171d16]">{step.title}</h3>
                <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-[#5c6658]">
                  {step.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-[#12151b]/12 bg-[#12151b] px-5 py-5 text-cream sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-lime">
                Currently
              </span>
              {CURRENTLY.map((item) => (
                <span key={item} className="flex items-center gap-2 text-[12px] text-cream/75">
                  <span className="h-1 w-1 rounded-full bg-lime/70" />
                  {item}
                </span>
              ))}
            </div>
            <a
              href="/rijan-maharjan-cv.pdf"
              download
              className="font-mono text-[9px] uppercase tracking-[0.14em] text-cream/60 transition-colors hover:text-lime"
            >
              Full CV ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
