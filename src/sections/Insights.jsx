import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import PostCard, { FeaturedPost } from '../components/PostCard'
import { FEATURED_POSTS, POSTS } from '../data/posts'

export default function Insights() {
  const featured = FEATURED_POSTS[0]
  const recent = POSTS.filter((post) => post.slug !== featured.slug).slice(0, 2)

  return (
    <section id="insights" className="relative border-b border-line/60 section-y">
      <div className="container-x">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <SectionHeading
              index="08"
              label="Blog & SEO insights"
              title={
                <>
                  Notes on search, written to{' '}
                  <em className="text-display italic text-lime">be useful.</em>
                </>
              }
              intro="Plain-language explanations of SEO, technical foundations, AEO, GEO, and the realities of building a search career in Nepal."
            />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-4">
            <div className="flex justify-start lg:justify-end">
              <Link to="/insights" className="link-arrow !text-lime hover:!text-lime-soft">
                View all insights
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <FeaturedPost post={featured} />
        </Reveal>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {recent.map((post, index) => (
            <Reveal key={post.slug} delay={index * 70}>
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
