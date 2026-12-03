import { Braces, Code2, Gauge, MessagesSquare, MonitorSmartphone, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import SerpPreview from '../components/SerpPreview'

const SKILL_GROUPS = [
  {
    label: 'Markup & styling',
    icon: Code2,
    skills: ['HTML5', 'CSS3', 'Responsive design'],
  },
  {
    label: 'Scripting & data',
    icon: Braces,
    skills: ['JavaScript', 'React', 'SQL'],
  },
  {
    label: 'Design & analysis',
    icon: MonitorSmartphone,
    skills: ['UI/UX fundamentals', 'Excel'],
  },
]

const BRIDGES = [
  {
    icon: Code2,
    title: 'Semantic structure',
    body: 'Markup that describes the content, not just the layout.',
  },
  {
    icon: Gauge,
    title: 'Performance awareness',
    body: 'Understanding what makes a page slow before recommending a fix.',
  },
  {
    icon: Users,
    title: 'User experience',
    body: 'Accessible, responsive pages that people can actually use.',
  },
  {
    icon: MessagesSquare,
    title: 'Developer collaboration',
    body: 'Translating an SEO recommendation into an implementable change.',
  },
]

function CodePanel() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[#090d13]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff9382]/50" />
          <span className="h-2 w-2 rounded-full bg-[#ffc978]/50" />
          <span className="h-2 w-2 rounded-full bg-[#74e3c1]/50" />
        </span>
        <span className="ml-2 flex items-center gap-2 rounded border border-line bg-white/[0.025] px-2.5 py-1">
          <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-mute">index.html</span>
        </span>
        <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.12em] text-mute-2">
          semantic
        </span>
      </div>

      <div className="overflow-x-auto p-4 sm:p-5">
        <pre className="min-w-[430px] font-mono text-[11px] leading-[1.9] text-mute">
          <code>
            <span className="text-mute-2">&lt;!doctype html&gt;</span>
            {'\n'}
            <span className="text-[#8fb8ff]">&lt;html</span>{' '}
            <span className="text-mint">lang</span>=
            <span className="text-amber">&quot;en&quot;</span>
            <span className="text-[#8fb8ff]">&gt;</span>
            {'\n'}
            <span className="text-[#8fb8ff]">&lt;head&gt;</span>
            {'\n  '}
            <span className="text-[#8fb8ff]">&lt;title&gt;</span>
            <span className="text-cream/80">SEO-friendly structure</span>
            <span className="text-[#8fb8ff]">&lt;/title&gt;</span>
            {'\n  '}
            <span className="text-[#8fb8ff]">&lt;meta</span>{' '}
            <span className="text-mint">name</span>=
            <span className="text-amber">&quot;description&quot;</span>{' '}
            <span className="text-mint">content</span>=
            <span className="text-amber">&quot;A clear summary.&quot;</span>
            <span className="text-[#8fb8ff]"> /&gt;</span>
            {'\n'}
            <span className="text-[#8fb8ff]">&lt;/head&gt;</span>
            {'\n'}
            <span className="text-[#8fb8ff]">&lt;body&gt;</span>
            {'\n  '}
            <span className="text-[#8fb8ff]">&lt;main&gt;</span>
            {'\n    '}
            <span className="text-[#8fb8ff]">&lt;article&gt;</span>
            {'\n      '}
            <span className="text-[#8fb8ff]">&lt;h1&gt;</span>
            <span className="text-cream/80">One clear topic</span>
            <span className="text-[#8fb8ff]">&lt;/h1&gt;</span>
            {'\n      '}
            <span className="text-[#8fb8ff]">&lt;p&gt;</span>
            <span className="text-cream/80">One useful answer.</span>
            <span className="text-[#8fb8ff]">&lt;/p&gt;</span>
            {'\n\n      '}
            <span className="text-[#8fb8ff]">&lt;section</span>{' '}
            <span className="text-mint">aria-labelledby</span>=
            <span className="text-amber">&quot;intent&quot;</span>
            <span className="text-[#8fb8ff]">&gt;</span>
            {'\n        '}
            <span className="text-[#8fb8ff]">&lt;h2</span>{' '}
            <span className="text-mint">id</span>=
            <span className="text-amber">&quot;intent&quot;</span>
            <span className="text-[#8fb8ff]">&gt;</span>
            <span className="text-cream/80">Search intent</span>
            <span className="text-[#8fb8ff]">&lt;/h2&gt;</span>
            {'\n        '}
            <span className="text-[#8fb8ff]">&lt;p&gt;</span>
            <span className="text-cream/80">Match the format to the question.</span>
            <span className="text-[#8fb8ff]">&lt;/p&gt;</span>
            {'\n      '}
            <span className="text-[#8fb8ff]">&lt;/section&gt;</span>
            {'\n    '}
            <span className="text-[#8fb8ff]">&lt;/article&gt;</span>
            {'\n  '}
            <span className="text-[#8fb8ff]">&lt;/main&gt;</span>
            {'\n'}
            <span className="text-[#8fb8ff]">&lt;/body&gt;</span>
            {'\n'}
            <span className="text-mute-2">&lt;/html&gt;</span>
          </code>
        </pre>
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-2.5">
        <span className="flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.1em] text-mute-2">
          <span className="h-1 w-1 rounded-full bg-lime" />
          Structure before styling
        </span>
        <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-mute-2">
          UTF-8 · HTML5
        </span>
      </div>
    </div>
  )
}

export default function TechnicalEdge() {
  return (
    <section id="technical" className="relative border-b border-line/60 section-y">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              index="05"
              label="Technical background"
              title={
                <>
                  My technical{' '}
                  <em className="text-display italic text-lime">edge.</em>
                </>
              }
              intro="A development background changes how I approach SEO. I can read the page, understand the constraint, and have a more useful conversation with the person implementing the fix."
            />

            <div className="mt-9 space-y-5">
              {SKILL_GROUPS.map((group) => (
                <div key={group.label} className="border-t border-line pt-4">
                  <div className="flex items-center gap-2">
                    <group.icon size={13} className="text-mint" />
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-mute">
                      {group.label}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <Link to="/#work" className="link-arrow mt-8 !text-lime hover:!text-lime-soft">
              See the work behind the skills
              <span aria-hidden="true">→</span>
            </Link>

            <figure className="mt-10 max-w-[360px]">
              <figcaption className="eyebrow mb-3 text-mute-2">
                Same page, as a searcher sees it
              </figcaption>
              <SerpPreview />
            </figure>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <CodePanel />
            </Reveal>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {BRIDGES.map((bridge, index) => (
                <Reveal key={bridge.title} delay={(index % 2) * 60}>
                  <div className="flex h-full gap-3 rounded-xl border border-line bg-white/[0.018] p-4 transition-colors hover:border-lime/25">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md border border-line text-lime">
                      <bridge.icon size={13} />
                    </span>
                    <div>
                      <h3 className="text-[12.5px] font-medium text-cream">{bridge.title}</h3>
                      <p className="mt-1 text-[11px] leading-relaxed text-mute">{bridge.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-panel/40 px-4 py-3">
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-mute-2">
                  How it connects
                </span>
                {['Semantic HTML', 'Crawlability', 'Performance', 'UX', 'Visibility'].map(
                  (item, index) => (
                    <span key={item} className="flex items-center gap-2">
                      {index > 0 ? <span className="text-mute-2">→</span> : null}
                      <span className="text-[10.5px] text-cream/70">{item}</span>
                    </span>
                  ),
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
