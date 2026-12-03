import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import ProjectVisual from '../components/ProjectVisual'
import Reveal from '../components/Reveal'
import { PROJECTS } from '../data/projects'

export default function Projects() {
  return (
    <section id="work" className="relative border-b border-line/60 section-y">
      <div className="container-x">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <SectionHeading
              index="06"
              label="Selected work"
              title={
                <>
                  Work that shows the{' '}
                  <em className="text-display italic text-lime">process.</em>
                </>
              }
              intro="Academic, practice, and training projects. Each case study documents the objective, the problem, and the implementation — without invented traffic, ranking, or conversion numbers."
            />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-4">
            <div className="flex items-center justify-end gap-3">
              <span className="h-px flex-1 bg-line" />
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-mute-2">
                04 projects · 2019–2026
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 2) * 80}>
              <Link
                to={`/work/${project.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel/35 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/35 hover:bg-panel/60"
                aria-label={`Read case study: ${project.title}`}
              >
                <div className="p-3 pb-0">
                  <ProjectVisual variant={project.visual} />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tag border-lime/25 text-lime/85">{project.type}</span>
                      <span className="font-mono text-[9px] tracking-[0.08em] text-mute-2">
                        {project.year}
                      </span>
                    </div>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-mute transition-colors group-hover:border-lime/40 group-hover:text-lime">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>

                  <h3 className="mt-5 text-[1.35rem] leading-snug text-cream transition-colors group-hover:text-lime-soft">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-[13px] leading-relaxed text-mute">
                    {project.summary}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
                    {project.tools.slice(0, 3).map((tool) => (
                      <span key={tool} className="tag">
                        {tool}
                      </span>
                    ))}
                    {project.tools.length > 3 ? (
                      <span className="font-mono text-[8px] text-mute-2">
                        +{project.tools.length - 3}
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-line/70 pt-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-mute">
                      Read case study
                    </span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-mute-2">
                      {project.kind}
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-6 flex flex-col gap-3 rounded-xl border border-line bg-white/[0.018] px-5 py-4 text-[11.5px] leading-relaxed text-mute sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl">
              These are academic, practice, and training projects — not client engagements. Results
              are published only where they can be documented.
            </p>
            <Link to="/insights" className="link-arrow shrink-0 !text-lime hover:!text-lime-soft">
              Read the thinking
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
