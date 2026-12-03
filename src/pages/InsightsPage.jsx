import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import PostCard, { FeaturedPost } from '../components/PostCard'
import Reveal from '../components/Reveal'
import { FEATURED_POSTS, POSTS, POST_CATEGORIES } from '../data/posts'
import { SITE } from '../data/site'

export default function InsightsPage() {
  const [filter, setFilter] = useState('All')
  const featured = FEATURED_POSTS[0]

  const isAll = filter === 'All'
  const visible = useMemo(
    () => (isAll ? POSTS.filter((post) => post.slug !== featured.slug) : POSTS.filter((post) => post.category === filter)),
    [filter, isAll, featured.slug],
  )

  const categories = ['All', ...POST_CATEGORIES]

  return (
    <>
      <section className="relative overflow-hidden border-b border-line/60">
        <div className="hero-glow pointer-events-none absolute inset-0" />
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />

        <div className="container-x relative pb-12 pt-32 sm:pt-36">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Insights' }]} />

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <p className="eyebrow text-mute">Insights / Index</p>
              <h1 className="mt-4 text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] tracking-[-0.055em] text-cream">
                Notes on search,
                <br className="hidden sm:block" /> written to{' '}
                <em className="text-display italic text-lime">be useful.</em>
              </h1>
              <p className="mt-6 max-w-2xl text-[1.02rem] leading-[1.75] text-mute">
                Practical writing on SEO, technical foundations, search intent, local search in
                Nepal, and the shift toward answer and generative engines.
              </p>
            </Reveal>

            <Reveal delay={80} className="lg:col-span-4">
              <div className="grid grid-cols-2 gap-3 border-t border-line pt-5">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-mute-2">
                    Articles
                  </p>
                  <p className="mt-2 font-serif text-3xl text-cream">
                    {String(POSTS.length).padStart(2, '0')}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-mute-2">
                    Categories
                  </p>
                  <p className="mt-2 font-serif text-3xl text-cream">
                    {String(POST_CATEGORIES.length).padStart(2, '0')}
                  </p>
                </div>
                <p className="col-span-2 mt-2 text-[10.5px] leading-relaxed text-mute-2">
                  New notes are added as I learn, test, and document the work.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x">
          {isAll ? (
            <Reveal>
              <FeaturedPost post={featured} />
            </Reveal>
          ) : null}

          <div
            className={`flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4 ${
              isAll ? 'mt-10' : ''
            }`}
          >
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles">
              {categories.map((category) => {
                const active = filter === category
                const count =
                  category === 'All'
                    ? POSTS.length
                    : POSTS.filter((post) => post.category === category).length
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFilter(category)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.08em] transition-colors ${
                      active
                        ? 'border-lime bg-lime text-ink'
                        : 'border-line text-mute hover:border-line-soft hover:text-cream'
                    }`}
                  >
                    {category}
                    <span className={active ? 'text-ink/55' : 'text-mute-2'}>{count}</span>
                  </button>
                )
              })}
            </div>
            <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-mute-2">
              {isAll ? 'Latest & featured' : filter}
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((post, index) => (
              <Reveal key={post.slug} delay={(index % 3) * 55}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </div>

          {visible.length === 0 ? (
            <div className="rounded-xl border border-line p-10 text-center">
              <p className="text-sm text-mute">No articles in this category yet.</p>
            </div>
          ) : null}

          <Reveal>
            <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-line bg-panel/40 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-serif text-[1.5rem] leading-tight text-cream">
                  This archive grows with the work.
                </p>
                <p className="mt-2 max-w-lg text-[12px] leading-relaxed text-mute">
                  If there is a search topic you would like explained, or a role you are hiring for,
                  send a note.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <Link to="/#contact" className="btn btn-primary">
                  Get in touch
                  <ArrowUpRight size={14} />
                </Link>
                <a href={`mailto:${SITE.email}`} className="btn btn-outline">
                  Email me
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
