import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Clock, Mail } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import PostCard from '../components/PostCard'
import RichText from '../components/RichText'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'
import { POSTS, getPost } from '../data/posts'
import { SITE } from '../data/site'
import { formatDate, getHeadings, slugify } from '../lib/utils'

function ContentBlock({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2 id={slugify(block.text)}>{block.text}</h2>
    case 'h3':
      return <h3>{block.text}</h3>
    case 'p':
      return (
        <p>
          <RichText text={block.text} />
        </p>
      )
    case 'ul':
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      )
    case 'quote':
      return (
        <blockquote>
          <RichText text={block.text} />
        </blockquote>
      )
    case 'callout':
      return (
        <div className="callout">
          <p>
            <RichText text={block.text} />
          </p>
        </div>
      )
    default:
      return null
  }
}

export default function ArticlePage() {
  const { slug } = useParams()
  const post = getPost(slug)

  if (!post) return <NotFound />

  const headings = getHeadings(post.content)
  const related = POSTS.filter((item) => item.slug !== post.slug)
    .sort(
      (a, b) =>
        Number(b.category === post.category) - Number(a.category === post.category),
    )
    .slice(0, 3)

  return (
    <article>
      <header className="relative overflow-hidden border-b border-line/60">
        <div className="hero-glow pointer-events-none absolute inset-0" />
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

        <div className="container-x relative pb-12 pt-32 sm:pt-36">
          <div className="mx-auto max-w-4xl">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Insights', to: '/insights' },
                { label: post.category },
              ]}
            />

            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="tag border-lime/25 text-lime/85">{post.category}</span>
              <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.1em] text-mute-2">
                <Clock size={9} />
                {post.readingTime} min read
              </span>
            </div>

            <h1
              id="article-title"
              className="mt-5 text-[clamp(2.35rem,5.2vw,4.3rem)] leading-[1.02] tracking-[-0.05em] text-cream"
            >
              {post.title}
            </h1>

            <p className="mt-5 max-w-3xl text-[1.05rem] leading-[1.75] text-mute">{post.excerpt}</p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line/70 pt-5">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-lime font-serif text-sm text-ink">
                  RM
                </span>
                <div>
                  <p className="text-[12px] font-medium text-cream">Rijan Maharjan</p>
                  <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-mute-2">
                    Published {formatDate(post.date)}
                  </p>
                </div>
              </div>
              <Link
                to="/insights"
                className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-mute transition-colors hover:text-lime"
              >
                <ArrowLeft size={11} />
                All insights
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container-x section-y !py-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="prose-article max-w-[43rem]">
              {post.content.map((block, index) => (
                <ContentBlock key={`${block.type}-${index}`} block={block} />
              ))}
            </div>

            <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-line bg-white/[0.018] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime font-serif text-base text-ink">
                  RM
                </span>
                <div>
                  <p className="text-[13px] font-medium text-cream">Written by Rijan Maharjan</p>
                  <p className="mt-1 max-w-md text-[11.5px] leading-relaxed text-mute">
                    BCA student and aspiring SEO professional in Kathmandu, exploring technical SEO,
                    search intent, AEO, and GEO. This article is part of a learning archive.
                  </p>
                </div>
              </div>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-lime transition-colors hover:text-lime-soft"
              >
                <Mail size={11} />
                Say hello
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-5">
              <span className="text-[11px] text-mute-2">
                Written for clarity, not keyword density.
              </span>
              <Link
                to="/#contact"
                className="link-arrow !text-lime hover:!text-lime-soft"
              >
                Work with me
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              {headings.length > 0 ? (
                <div className="panel p-5">
                  <p className="eyebrow text-mute-2">On this page</p>
                  <ol className="mt-4 space-y-2.5">
                    {headings.map((heading, index) => (
                      <li key={heading.id} className="flex gap-2.5">
                        <span className="font-mono text-[8px] leading-5 text-lime/70">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <a
                          href={`#${heading.id}`}
                          className="text-[11.5px] leading-5 text-mute transition-colors hover:text-cream"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              <div className="panel p-5">
                <p className="eyebrow text-mute-2">The short version</p>
                <p className="mt-3 text-[12px] leading-relaxed text-mute">
                  I am looking for an SEO internship or junior SEO role in Nepal. If this article
                  was useful — or if you have a better way to think about it — I would like to hear
                  from you.
                </p>
                <Link to="/#contact" className="btn btn-primary mt-4 w-full">
                  Let&apos;s connect
                  <ArrowUpRight size={13} />
                </Link>
                <a
                  href={SITE.cv}
                  download
                  className="mt-2 flex items-center justify-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-mute-2 transition-colors hover:text-cream"
                >
                  Download CV
                </a>
              </div>

              <div className="rounded-2xl border border-line bg-panel/35 p-5">
                <p className="eyebrow text-mute-2">Related focus</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {post.keywords.map((keyword) => (
                    <span key={keyword} className="tag">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="border-t border-line/60 bg-ink-2/40">
        <div className="container-x py-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-mute-2">Keep reading</p>
              <h2 className="mt-2 text-2xl text-cream sm:text-3xl">Related insights</h2>
            </div>
            <Link to="/insights" className="link-arrow hidden !text-lime sm:inline-flex">
              All articles
              <ArrowUpRight size={13} />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={(index % 3) * 55}>
                <PostCard post={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
