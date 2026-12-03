import { ArrowUpRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { FAQS } from '../data/faqs'
import { SITE } from '../data/site'

export default function Faq() {
  return (
    <section id="faq" className="theme-paper section-y relative overflow-hidden border-b border-[#12151b]/10">
      <div className="dot-grid-dark pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              tone="light"
              index="09"
              label="FAQ"
              title={
                <>
                  Straight{' '}
                  <em className="text-display italic text-[#2d4a35]">answers.</em>
                </>
              }
              intro="The questions recruiters, collaborators, and other SEO beginners tend to ask. If something is missing, ask directly."
            />

            <Link
              to="/#contact"
              className="link-arrow mt-8 !text-[#1f3f2c] hover:!text-[#12151b]"
            >
              Ask a different question
              <ArrowUpRight size={14} />
            </Link>

            <div className="mt-10 hidden rounded-xl border border-[#12151b]/12 bg-white/35 p-5 lg:block">
              <p className="font-serif text-[1.35rem] leading-[1.3] text-[#1b2419]">
                “A junior SEO should bring a process, not a list of promises.”
              </p>
              <p className="mt-3 text-[11px] text-[#5f6a5b]">
                That is the standard I am building toward.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <div className="border-t border-[#12151b]/15">
                {FAQS.map((faq, index) => (
                  <details
                    key={faq.question}
                    className="group border-b border-[#12151b]/15"
                    open={index === 0}
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                      <span className="flex items-start gap-4">
                        <span className="mt-0.5 font-mono text-[9px] tracking-[0.1em] text-[#5f6a5b]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[14.5px] font-medium leading-relaxed text-[#1a2019] transition-colors group-hover:text-[#2d4a35]">
                          {faq.question}
                        </span>
                      </span>
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[#12151b]/15 text-[#3b4638] transition-transform duration-300 group-open:rotate-45">
                        <Plus size={12} />
                      </span>
                    </summary>
                    <div className="pb-5 pl-9 pr-9">
                      <p className="text-[13px] leading-[1.75] text-[#5a6457]">{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <div className="mt-6 flex flex-col gap-3 rounded-xl border border-[#12151b]/12 bg-white/35 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11.5px] text-[#5c6658]">
                  Looking for something more specific? I&apos;m happy to talk through it.
                </p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#1f3f2c] transition-colors hover:text-[#12151b]"
                >
                  {SITE.email} ↗
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
