import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Info,
  Lightbulb,
  MessageSquare,
  Wrench,
} from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import ProjectVisual from '../components/ProjectVisual'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'
import { PROJECTS, getProject } from '../data/projects'
import { SITE } from '../data/site'

function CaseSection({ number, title, children }) {
  return (
    <section>
      <div className="flex items-center gap-3">
        <span className="font-mono text-[9px] tracking-[0.12em] text-lime">{number}</span>
        <span className="h-px w-6 bg-line" />
        <h2 className="text-[1.45rem] leading-tight text-cream sm:text-[1.65rem]">{title}</h2>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) return <NotFound />

  const projectIndex = PROJECTS.findIndex((item) => item.slug === project.slug)
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length]

  return (
    <article>
      <header className="relative overflow-hidden border-b border-line/60">
        <div className="hero-glow pointer-events-none absolute inset-0" />
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

        <div className="container-x relative pb-10 pt-32 sm:pt-36">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Work', to: '/#work' },
              { label: project.title },
            ]}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="tag border-lime/30 bg-lime/[0.05] text-lime">{project.type}</span>
                <span className="tag">{project.year}</span>
              </div>

              <h1 className="mt-5 text-[clamp(2.5rem,5.4vw,4.4rem)] leading-[1.01] tracking-[-0.05em] text-cream">
                {project.title}
              </h1>

              <p className="mt-5 max-w-2xl text-[1.03rem] leading-[1.75] text-mute">
                {project.summary}
              </p>
            </div>

            <div className="lg:col-span-4">
              <dl className="grid grid-cols-2 gap-x-5 gap-y-4 border-t border-line pt-5">
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-mute-2">
                    Role
                  </dt>
                  <dd className="mt-1.5 text-[11.5px] leading-relaxed text-cream/80">
                    {project.role}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-mute-2">
                    Focus
                  </dt>
                  <dd className="mt-1.5 text-[11.5px] leading-relaxed text-cream/80">
                    {project.focus}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-mute-2">
                    Tools & methods
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span key={tool} className="tag">
                        {tool}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      <div className="container-x py-10">
        <Reveal>
          <ProjectVisual variant={project.visual} className="!p-4 sm:!p-6" />
        </Reveal>
      </div>

      <div className="container-x pb-16 pt-2">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-12 lg:col-span-8">
            <CaseSection number="01" title="Project overview">
              <div className="space-y-4 text-[14px] leading-[1.8] text-mute">
                {project.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 rounded-xl border border-lime/20 bg-lime/[0.035] p-5">
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-lime">
                  Objective
                </p>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-cream/80">
                  {project.objective}
                </p>
              </div>
            </CaseSection>

            <CaseSection number="02" title="The problem">
              <div className="space-y-4 text-[14px] leading-[1.8] text-mute">
                {project.problem.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </CaseSection>

            <CaseSection number="03" title="Approach">
              <div className="grid gap-3 sm:grid-cols-2">
                {project.approach.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-xl border border-line bg-white/[0.018] p-4"
                  >
                    <span className="font-mono text-[9px] tracking-[0.1em] text-lime">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-3 text-[13.5px] font-medium text-cream">{step.title}</h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-mute">{step.body}</p>
                  </div>
                ))}
              </div>
            </CaseSection>

            <CaseSection number="04" title="Implementation">
              <ul className="space-y-3">
                {project.implementation.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[13.5px] leading-relaxed text-mute">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-lime/25 text-lime">
                      <Check size={9} strokeWidth={2.5} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </CaseSection>

            <CaseSection number="05" title="Key learning">
              <div className="grid gap-3 sm:grid-cols-3">
                {project.learning.map((item, index) => (
                  <div
                    key={item}
                    className="flex h-full flex-col rounded-xl border border-line bg-panel/35 p-4"
                  >
                    <Lightbulb size={14} className="text-mint" />
                    <p className="mt-4 text-[12px] leading-relaxed text-cream/75">{item}</p>
                    <span className="mt-auto pt-4 font-mono text-[7px] uppercase tracking-[0.1em] text-mute-2">
                      Learning / {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                ))}
              </div>
            </CaseSection>

            <div className="rounded-2xl border border-amber/20 bg-amber/[0.035] p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Info size={14} className="text-amber" />
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-amber">
                  Results &amp; honesty note
                </p>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-cream/70">{project.results}</p>
              <p className="mt-3 border-t border-amber/15 pt-3 text-[10.5px] leading-relaxed text-mute-2">
                No client names, traffic increases, ranking improvements, or conversion claims are
                attached to this project. If measured results are documented in future, they will be
                added with context.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="panel p-5">
                <p className="eyebrow text-mute-2">Project snapshot</p>
                <dl className="mt-4 space-y-3.5">
                  <div className="flex items-start justify-between gap-4 border-b border-line/70 pb-3">
                    <dt className="text-[10.5px] text-mute-2">Type</dt>
                    <dd className="text-right text-[11px] text-cream/80">{project.type}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-line/70 pb-3">
                    <dt className="text-[10.5px] text-mute-2">Year</dt>
                    <dd className="text-right text-[11px] text-cream/80">{project.year}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-line/70 pb-3">
                    <dt className="text-[10.5px] text-mute-2">Role</dt>
                    <dd className="text-right text-[11px] text-cream/80">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 text-[10.5px] text-mute-2">
                      <Wrench size={10} />
                      Tools
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span key={tool} className="tag">
                          {tool}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-lime/20 bg-lime/[0.035] p-5">
                <MessageSquare size={15} className="text-lime" />
                <p className="mt-3 font-serif text-[1.35rem] leading-tight text-cream">
                  Have a similar problem?
                </p>
                <p className="mt-2 text-[11.5px] leading-relaxed text-mute">
                  I am looking for an SEO internship or junior role where I can keep learning on
                  real projects.
                </p>
                <Link to="/#contact" className="btn btn-primary mt-4 w-full">
                  Start a conversation
                  <ArrowUpRight size={13} />
                </Link>
                <a
                  href={SITE.cv}
                  download
                  className="mt-2 flex items-center justify-center font-mono text-[8px] uppercase tracking-[0.12em] text-mute-2 transition-colors hover:text-cream"
                >
                  Download CV
                </a>
              </div>

              <Link
                to="/#work"
                className="flex items-center gap-2 px-1 font-mono text-[9px] uppercase tracking-[0.1em] text-mute-2 transition-colors hover:text-lime"
              >
                <ArrowLeft size={11} />
                All selected work
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <section className="border-t border-line/60 bg-ink-2/40">
        <div className="container-x py-14">
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow text-mute-2">Next case study</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-mute-2">
              {String(((projectIndex + 1) % PROJECTS.length) + 1).padStart(2, '0')} / 04
            </span>
          </div>

          <Link
            to={`/work/${nextProject.slug}`}
            className="group mt-5 grid items-center gap-6 overflow-hidden rounded-2xl border border-line bg-panel/35 p-4 transition-colors hover:border-lime/35 sm:grid-cols-[1fr_0.7fr] sm:p-6"
          >
            <div>
              <span className="tag border-lime/25 text-lime/85">{nextProject.type}</span>
              <h2 className="mt-4 text-[1.5rem] leading-tight text-cream transition-colors group-hover:text-lime-soft sm:text-[1.8rem]">
                {nextProject.title}
              </h2>
              <p className="mt-2 max-w-lg text-[12.5px] leading-relaxed text-mute">
                {nextProject.summary}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-lime">
                Read case study
                <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
            <div className="hidden sm:block">
              <ProjectVisual variant={nextProject.visual} />
            </div>
          </Link>
        </div>
      </section>
    </article>
  )
}
