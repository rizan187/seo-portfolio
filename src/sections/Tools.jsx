import { BarChart3, LayoutDashboard, Search, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { TOOL_GROUPS } from '../data/tools'

const GROUP_ICONS = {
  performance: BarChart3,
  keywords: Search,
  technical: Wrench,
  management: LayoutDashboard,
}

const STATUS_STYLE = {
  practicing: {
    label: 'Practicing',
    className: 'border-[#2d4a35]/30 bg-[#2d4a35]/5 text-[#24553a]',
    dot: 'bg-[#2d7a4f]',
    description: 'Used in personal or academic work',
  },
  familiar: {
    label: 'Familiar',
    className: 'border-[#7a5a20]/30 bg-[#7a5a20]/5 text-[#6b4d18]',
    dot: 'bg-[#a87a2c]',
    description: 'Recognised and used at a basic level',
  },
  learning: {
    label: 'Learning',
    className: 'border-[#12151b]/18 bg-[#12151b]/[0.03] text-[#5d665b]',
    dot: 'bg-[#5f6a5b]',
    description: 'Actively building hands-on experience',
  },
}

export default function Tools() {
  return (
    <section id="tools" className="theme-paper section-y relative overflow-hidden border-b border-[#12151b]/10">
      <div className="dot-grid-dark pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <div className="container-x relative">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <SectionHeading
              tone="light"
              index="04"
              label="Tools & technologies"
              title={
                <>
                  The stack I&apos;m <em className="text-display italic text-[#2d4a35]">learning with.</em>
                </>
              }
              intro="A small, honest toolkit for research, diagnostics, and reporting. The goal is not to collect tools — it is to ask better questions of the data."
            />
          </Reveal>

          <Reveal delay={80} className="lg:col-span-4">
            <div className="rounded-xl border border-[#12151b]/12 bg-white/40 p-5">
              <p className="eyebrow text-[#5f6a5b]">Familiarity key</p>
              <ul className="mt-4 space-y-3">
                {Object.values(STATUS_STYLE).map((status) => (
                  <li key={status.label} className="flex items-center gap-3">
                    <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                    <span className="w-20 text-[11px] font-medium text-[#252d23]">{status.label}</span>
                    <span className="text-[11px] text-[#5f6a5b]">{status.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {TOOL_GROUPS.map((group, groupIndex) => {
            const GroupIcon = GROUP_ICONS[group.id] || Wrench
            return (
              <Reveal key={group.id} delay={(groupIndex % 2) * 70}>
                <div className="h-full rounded-2xl border border-[#12151b]/12 bg-white/40 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#12151b] text-lime">
                        <GroupIcon size={15} strokeWidth={1.7} />
                      </span>
                      <div>
                        <h3 className="text-[15px] font-medium text-[#171d16]">{group.title}</h3>
                        <p className="mt-0.5 text-[11px] text-[#5f6a5b]">{group.note}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[8px] tracking-[0.1em] text-[#616c5b]">
                      0{groupIndex + 1}
                    </span>
                  </div>

                  <ul className="mt-5 divide-y divide-[#12151b]/10">
                    {group.tools.map((tool) => {
                      const status = STATUS_STYLE[tool.status]
                      return (
                        <li
                          key={tool.name}
                          className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                        >
                          <span className="grid h-8 w-10 shrink-0 place-items-center rounded-md border border-[#12151b]/12 bg-[#12151b] font-mono text-[8px] font-medium uppercase tracking-[0.04em] text-cream/85">
                            {tool.mark}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[12.5px] font-medium text-[#1a2019]">
                              {tool.name}
                            </p>
                            <p className="truncate text-[10.5px] text-[#5f6a5b]">{tool.use}</p>
                          </div>
                          <span
                            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-1 font-mono text-[7px] uppercase tracking-[0.08em] ${status.className}`}
                          >
                            <span className={`h-1 w-1 rounded-full ${status.dot}`} />
                            {status.label}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal>
          <div className="mt-8 flex flex-col gap-4 rounded-xl border border-[#12151b]/12 bg-white/30 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[11.5px] leading-relaxed text-[#5c6658]">
              Familiarity levels are self-assessed from coursework and personal practice. No paid
              certifications or advanced proficiency are claimed. I use free and entry-level plans
              while building experience.
            </p>
            <Link
              to="/insights/seo-tools-for-beginners"
              className="link-arrow shrink-0 !text-[13px] !text-[#1f3f2c] hover:!text-[#12151b]"
            >
              How I think about tools
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
