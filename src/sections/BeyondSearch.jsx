import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  Info,
  MessageSquareText,
  Search,
  Sparkles,
} from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

const AEO_POINTS = [
  'Answer-focused content',
  'Question-based search intent',
  'Structured and useful content',
  'Featured snippet opportunities',
  'Conversational search',
]

const GEO_POINTS = [
  'Generative AI search visibility',
  'Entity and topical relevance',
  'Content clarity and credibility',
  'AI-driven discovery',
  'Brand visibility in AI-generated answers',
]

function AnswerVisual() {
  return (
    <div className="rounded-xl border border-line bg-ink/55 p-3">
      <div className="flex items-center gap-2 rounded-md border border-line bg-white/[0.025] px-2.5 py-2">
        <Search size={11} className="text-mint" />
        <span className="text-[9px] text-cream/75">what does a junior seo executive do?</span>
      </div>

      <div className="mt-2.5 rounded-lg border border-mint/20 bg-mint/[0.035] p-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-mint">
            Direct answer
          </span>
          <Sparkles size={10} className="text-mint/70" />
        </div>
        <div className="mt-2 space-y-1.5">
          <span className="block h-1.5 w-full rounded-full bg-white/12" />
          <span className="block h-1.5 w-[88%] rounded-full bg-white/10" />
          <span className="block h-1.5 w-[62%] rounded-full bg-white/[0.07]" />
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1">
          {['definition', 'role', 'responsibilities'].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-mint/20 px-1.5 py-0.5 text-[6px] uppercase tracking-[0.08em] text-mint/80"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-2 space-y-1.5">
        {['How do I start in SEO?', 'What skills does the role need?'].map((question) => (
          <div
            key={question}
            className="flex items-center justify-between rounded border border-white/[0.07] px-2 py-1.5"
          >
            <span className="text-[7.5px] text-mute">{question}</span>
            <ChevronDown size={8} className="text-mute-2" />
          </div>
        ))}
      </div>
    </div>
  )
}

function GenerativeVisual() {
  return (
    <div className="rounded-xl border border-line bg-ink/55 p-3">
      <div className="flex items-center gap-2">
        <span className="grid h-6 w-6 place-items-center rounded-md border border-lime/25 bg-lime/[0.06]">
          <Bot size={11} className="text-lime" />
        </span>
        <div>
          <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-cream/75">
            Generative answer
          </p>
          <p className="text-[6px] text-mute-2">Synthesised from multiple sources</p>
        </div>
        <span className="ml-auto rounded-full border border-lime/25 px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-[0.1em] text-lime/80">
          entities
        </span>
      </div>

      <div className="mt-2.5 rounded-lg border border-line bg-white/[0.02] p-3">
        <div className="space-y-1.5">
          <span className="block h-1.5 w-full rounded-full bg-white/12" />
          <span className="block h-1.5 w-[92%] rounded-full bg-white/10" />
          <span className="block h-1.5 w-[76%] rounded-full bg-white/[0.07]" />
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1">
          {['Rijan Maharjan', 'SEO', 'Kathmandu', 'technical SEO'].map((entity) => (
            <span
              key={entity}
              className="rounded-full border border-lime/20 bg-lime/[0.04] px-1.5 py-0.5 text-[6px] text-lime/85"
            >
              {entity}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {['source 01', 'source 02'].map((source) => (
          <div key={source} className="rounded border border-white/[0.07] p-2">
            <div className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-white/10" />
              <span className="font-mono text-[6px] uppercase tracking-[0.1em] text-mute-2">
                {source}
              </span>
            </div>
            <div className="mt-1.5 space-y-1">
              <span className="block h-1 w-full rounded-full bg-white/10" />
              <span className="block h-1 w-2/3 rounded-full bg-white/[0.06]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DisciplineCard({ type, title, definition, points, children, accent }) {
  const isAeo = type === 'AEO'
  return (
    <Reveal className="h-full">
      <article
        className={`relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 sm:p-6 ${
          isAeo ? 'border-mint/20 bg-mint/[0.025]' : 'border-lime/20 bg-lime/[0.025]'
        }`}
      >
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full blur-3xl"
          style={{
            background: isAeo
              ? 'radial-gradient(circle, rgba(116,227,193,0.12), transparent 70%)'
              : 'radial-gradient(circle, rgba(201,242,107,0.12), transparent 70%)',
          }}
        />

        <div className="relative flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] ${
              isAeo ? 'border-mint/30 text-mint' : 'border-lime/30 text-lime'
            }`}
          >
            {isAeo ? <MessageSquareText size={10} /> : <Bot size={10} />}
            {type}
          </span>
          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-mute-2">
            Learning focus
          </span>
        </div>

        <h3 className="relative mt-6 text-[1.5rem] leading-tight text-cream">{title}</h3>
        <p className="relative mt-3 text-[13px] leading-relaxed text-mute">{definition}</p>

        <div className="relative mt-5">{children}</div>

        <ul className="relative mt-6 space-y-2.5 border-t border-line/70 pt-5">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-[12px] text-cream/75">
              <span
                className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border ${
                  isAeo ? 'border-mint/30 text-mint' : 'border-lime/30 text-lime'
                }`}
              >
                <Check size={9} strokeWidth={2.5} />
              </span>
              {point}
            </li>
          ))}
        </ul>

        <p className={`relative mt-auto border-t border-line/70 pt-5 text-[11px] text-mute-2`}>
          {accent}
        </p>
      </article>
    </Reveal>
  )
}

export default function BeyondSearch() {
  return (
    <section
      id="beyond-search"
      className="relative overflow-hidden border-b border-line/60 section-y"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 0%, rgba(116,227,193,0.05), transparent 70%)',
        }}
      />
      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            index="03"
            label="Beyond traditional search"
            title={
              <>
                Beyond traditional{' '}
                <em className="text-display italic text-lime">search.</em>
              </>
            }
            intro="Search is moving from a list of links to a set of answers. AEO and GEO are the emerging practices of making content clear, credible, and citable enough to be part of that answer."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <DisciplineCard
            type="AEO"
            title="Answer Engine Optimization"
            definition="Helping content become the clearest, most useful response to a question — in featured snippets, voice results, and conversational search."
            points={AEO_POINTS}
            accent="My focus: question-led structure, concise answers, and semantics that survive extraction."
          >
            <AnswerVisual />
          </DisciplineCard>

          <DisciplineCard
            type="GEO"
            title="Generative Engine Optimization"
            definition="Helping a person, brand, or piece of content appear accurately inside AI-generated answers — through clarity, relevance, and trust."
            points={GEO_POINTS}
            accent="My focus: entity clarity, topical depth, credible sourcing, and content that is easy to quote correctly."
          >
            <GenerativeVisual />
          </DisciplineCard>
        </div>

        <Reveal>
          <div className="mt-6 rounded-2xl border border-line bg-panel/45 p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <span className="eyebrow text-mute-2">Same intent, new surfaces</span>
              <span className="h-px flex-1 bg-line" />
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {[
                {
                  step: '01',
                  title: 'Query',
                  body: 'Someone asks a real question — typed, spoken, or prompted.',
                },
                {
                  step: '02',
                  title: 'Interpretation',
                  body: 'The engine identifies intent, entities, and the sources that can support an answer.',
                },
                {
                  step: '03',
                  title: 'Answer',
                  body: 'A snippet or generated response is assembled. The clearest, most credible source earns the mention.',
                },
              ].map((item, index) => (
                <div key={item.step} className="relative">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] text-lime">{item.step}</span>
                    <span className="h-px flex-1 bg-line" />
                    {index < 2 ? (
                      <ArrowRight size={11} className="hidden text-mute-2 sm:block" />
                    ) : null}
                  </div>
                  <h3 className="mt-3 text-sm font-medium text-cream">{item.title}</h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-mute">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-6 flex flex-col gap-3 rounded-xl border border-amber/20 bg-amber/[0.035] px-4 py-3.5 sm:flex-row sm:items-start">
            <Info size={14} className="mt-0.5 shrink-0 text-amber" />
            <p className="text-[11.5px] leading-relaxed text-cream/65">
              AEO and GEO are areas of active learning for me. I am studying the concepts and
              experimenting with the principles on this site — not claiming professional AEO or GEO
              experience, certifications, or results.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
