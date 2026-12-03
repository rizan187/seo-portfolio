import { ArrowUpRight, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../lib/utils'

export default function PostCard({ post }) {
  return (
    <Link
      to={`/insights/${post.slug}`}
      className="group flex h-full flex-col rounded-xl border border-line bg-white/[0.018] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/35 hover:bg-panel/50 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="tag border-lime/20 text-lime/80">{post.category}</span>
        <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.1em] text-mute-2">
          <Clock size={9} />
          {post.readingTime} min
        </span>
      </div>

      <h3 className="mt-5 text-[1.1rem] leading-snug text-cream transition-colors group-hover:text-lime-soft">
        {post.title}
      </h3>
      <p className="mt-2.5 line-clamp-3 text-[12.5px] leading-relaxed text-mute">{post.excerpt}</p>

      <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4">
        <span className="font-mono text-[9px] tracking-[0.06em] text-mute-2">
          {formatDate(post.date)}
        </span>
        <ArrowUpRight
          size={14}
          className="text-mute-2 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
        />
      </div>
    </Link>
  )
}

export function FeaturedPost({ post }) {
  return (
    <Link
      to={`/insights/${post.slug}`}
      className="group grid overflow-hidden rounded-2xl border border-line bg-panel/40 transition-colors hover:border-lime/35 md:grid-cols-[1.08fr_0.92fr]"
    >
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tag border-lime/30 bg-lime/[0.06] text-lime">Featured</span>
          <span className="tag">{post.category}</span>
        </div>

        <h3 className="mt-6 max-w-xl text-[clamp(1.6rem,3vw,2.15rem)] leading-[1.1] text-cream transition-colors group-hover:text-lime-soft">
          {post.title}
        </h3>
        <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-mute">{post.excerpt}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-5">
          <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.08em] text-mute-2">
            <span>{formatDate(post.date)}</span>
            <span className="h-1 w-1 rounded-full bg-mute-2" />
            <span>{post.readingTime} min read</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-lime">
            Read article
            <ArrowUpRight
              size={12}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>

      <div className="relative hidden overflow-hidden border-l border-line bg-[#0a0e14] md:block">
        <div className="grid-lines absolute inset-0 opacity-50" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 55% at 55% 45%, rgba(201,242,107,0.10), transparent 70%)',
          }}
        />
        <div className="relative flex h-full flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-mute-2">
              Intent map / 01
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          </div>

          <div className="relative mx-auto grid h-44 w-44 place-items-center">
            <span className="absolute inset-0 rounded-full border border-white/[0.07]" />
            <span className="absolute inset-6 rounded-full border border-white/[0.09]" />
            <span className="absolute inset-12 rounded-full border border-lime/20" />
            <span className="absolute inset-[72px] rounded-full bg-lime/10" />
            <span className="relative font-serif text-[1.3rem] italic text-lime">intent</span>

            <span className="absolute -top-1 left-1/2 -translate-x-1/2 rounded-full border border-line bg-ink px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-mute">
              query
            </span>
            <span className="absolute -right-3 top-1/2 -translate-y-1/2 rounded-full border border-line bg-ink px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-mute">
              context
            </span>
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-line bg-ink px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-mute">
              answer
            </span>
            <span className="absolute -left-4 top-1/2 -translate-y-1/2 rounded-full border border-line bg-ink px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-mute">
              page
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-line/70 pt-4">
            <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-mute-2">
              Understand before optimizing
            </span>
            <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-lime/70">
              SEO / AEO / GEO
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
