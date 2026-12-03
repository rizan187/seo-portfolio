import { useMemo, useState } from 'react'
import {
  Code2,
  Compass,
  Gauge,
  Link2,
  ListTree,
  MonitorSmartphone,
  PenLine,
  Search,
  Smartphone,
  Target,
  TrendingUp,
  Type,
  Wrench,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { LEVELS, SKILLS, SKILL_FILTERS } from '../data/skills'

const ICONS = {
  Search,
  Compass,
  Target,
  Type,
  ListTree,
  Link2,
  PenLine,
  Code2,
  Wrench,
  Gauge,
  Smartphone,
  MonitorSmartphone,
  TrendingUp,
}

const LEVEL_CLASS = {
  Practicing: 'level-practicing',
  Foundational: 'level-foundational',
  Learning: 'level-learning',
}

export default function Expertise() {
  const [filter, setFilter] = useState('all')

  const visibleSkills = useMemo(
    () => (filter === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === filter)),
    [filter],
  )

  return (
    <section id="expertise" className="relative border-b border-line/60 section-y">
      <div className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <SectionHeading
              index="02"
              label="SEO expertise"
              title={
                <>
                  Skills with a <em className="text-display italic text-lime">reason</em> behind them.
                </>
              }
              intro="Not a checklist of buzzwords — a working set of capabilities across content, on-page structure, and technical foundations. Levels reflect self-assessed practice, not certifications."
            />
          </Reveal>

          <Reveal delay={80} className="lg:col-span-4">
            <div className="panel p-5">
              <p className="eyebrow text-mute-2">How to read the levels</p>
              <ul className="mt-4 space-y-3">
                {LEVELS.map((level) => (
                  <li key={level.label} className="flex gap-3">
                    <span className={`level-pill mt-0.5 shrink-0 ${LEVEL_CLASS[level.label]}`}>
                      {level.label}
                    </span>
                    <span className="text-[11px] leading-relaxed text-mute">{level.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter SEO skills">
            {SKILL_FILTERS.map((item) => {
              const active = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? 'border-lime bg-lime text-ink'
                      : 'border-line text-mute hover:border-line-soft hover:text-cream'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-mute-2">
            {String(visibleSkills.length).padStart(2, '0')} capabilities
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill, index) => {
            const Icon = ICONS[skill.icon] || Search
            return (
              <Reveal key={skill.title} delay={(index % 3) * 55}>
                <article className="group flex h-full min-h-[235px] flex-col rounded-xl border border-line bg-panel/55 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/35 hover:bg-panel">
                  <div className="flex items-start justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-white/[0.025] text-lime transition-colors group-hover:border-lime/30 group-hover:bg-lime/[0.06]">
                      <Icon size={15} strokeWidth={1.7} />
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.1em] text-mute-2">
                      {String(SKILLS.indexOf(skill) + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[1.05rem] leading-snug text-cream">{skill.title}</h3>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-mute">{skill.description}</p>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-line/70 pt-4">
                    <span className={`level-pill ${LEVEL_CLASS[skill.level]}`}>{skill.level}</span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-mute-2">
                      {skill.categoryLabel}
                    </span>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal>
          <div className="mt-8 flex flex-col gap-4 rounded-xl border border-line bg-white/[0.018] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[12px] leading-relaxed text-mute">
              Foundational means I understand the concept and can apply the basics with guidance.
              Practicing means I have used it in academic or personal work. Learning means I am
              actively building experience — not claiming mastery.
            </p>
            <a
              href="/#beyond-search"
              className="link-arrow shrink-0 !text-lime hover:!text-lime-soft"
            >
              Explore AEO &amp; GEO
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
