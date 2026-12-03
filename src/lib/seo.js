import { SITE } from '../data/site'
import { PROJECTS } from '../data/projects'
import { POSTS } from '../data/posts'
import { FAQS } from '../data/faqs'

const abs = (path = '/') => `${SITE.url}${path}`
const personId = `${SITE.url}/#person`
const websiteId = `${SITE.url}/#website`
const ogImage = abs('/og-image.png')

const person = {
  '@type': 'Person',
  '@id': personId,
  name: SITE.name,
  givenName: 'Rijan',
  familyName: 'Maharjan',
  url: abs('/'),
  image: ogImage,
  email: `mailto:${SITE.email}`,
  telephone: SITE.phone,
  jobTitle: 'Aspiring SEO Professional',
  description:
    'BCA student and aspiring SEO professional in Kathmandu, Nepal, focused on technical SEO, search intent, AEO, GEO, and web optimization.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kathmandu',
    addressRegion: 'Bagmati',
    addressCountry: 'NP',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Trinity International College',
  },
  knowsAbout: [
    'Search engine optimization',
    'Technical SEO',
    'On-page SEO',
    'Keyword research',
    'Search intent',
    'Answer Engine Optimization',
    'Generative Engine Optimization',
    'Web performance',
    'Responsive web design',
  ],
  sameAs: SITE.sameAs,
}

const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: abs('/'),
  name: SITE.name,
  description:
    'Portfolio and SEO insights from Rijan Maharjan, an aspiring SEO professional in Kathmandu, Nepal.',
  inLanguage: 'en',
  publisher: { '@id': personId },
}

const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: abs(item.path),
  })),
})

const homePage = {
  '@type': 'ProfilePage',
  '@id': `${SITE.url}/#profile`,
  url: abs('/'),
  name: SITE.title,
  description:
    'Portfolio of Rijan Maharjan — an aspiring SEO professional in Kathmandu, Nepal, exploring technical SEO, search intent, AEO and GEO.',
  isPartOf: { '@id': websiteId },
  about: { '@id': personId },
  mainEntity: { '@id': personId },
  inLanguage: 'en',
}

const faqPage = {
  '@type': 'FAQPage',
  '@id': `${SITE.url}/#faq`,
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const HOME_DESCRIPTION =
  'Portfolio of Rijan Maharjan, an aspiring SEO professional in Kathmandu, Nepal. Explore technical SEO, search intent, AEO and GEO projects, skills, and availability for internships.'

export function getSeo(pathname = '/') {
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')

  if (path === '/') {
    return {
      title: SITE.title,
      description: HOME_DESCRIPTION,
      canonical: abs('/'),
      type: 'website',
      image: ogImage,
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [person, website, homePage, faqPage],
    }
  }

  if (path === '/insights') {
    return {
      title: 'SEO Insights & Practical Guides for Nepal | Rijan Maharjan',
      description:
        'Practical SEO notes on search intent, technical SEO, local SEO in Nepal, AEO, GEO, and building a career in organic search.',
      canonical: abs('/insights'),
      type: 'website',
      image: ogImage,
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        {
          '@type': 'CollectionPage',
          '@id': `${abs('/insights')}#page`,
          url: abs('/insights'),
          name: 'SEO Insights & Practical Guides for Nepal',
          description:
            'Practical SEO notes on search intent, technical SEO, local SEO in Nepal, AEO, GEO, and building a career in organic search.',
          isPartOf: { '@id': websiteId },
          about: { '@id': personId },
          inLanguage: 'en',
        },
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
        ]),
      ],
    }
  }

  if (path === '/404') {
    return {
      title: 'Page Not Found | Rijan Maharjan',
      description: 'The page you are looking for could not be found.',
      canonical: abs('/404'),
      type: 'website',
      image: ogImage,
      robots: 'noindex, follow',
      jsonLd: [],
    }
  }

  const post = POSTS.find((item) => path === `/insights/${item.slug}`)
  if (post) {
    const canonical = abs(`/insights/${post.slug}`)
    return {
      title: `${post.title} | Rijan Maharjan`,
      description: post.excerpt,
      canonical,
      type: 'article',
      image: ogImage,
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        {
          '@type': 'Article',
          '@id': `${canonical}#article`,
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.date,
          author: {
            '@type': 'Person',
            '@id': personId,
            name: SITE.name,
            url: abs('/'),
          },
          publisher: {
            '@type': 'Person',
            '@id': personId,
            name: SITE.name,
            url: abs('/'),
          },
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
          image: [ogImage],
          articleSection: post.category,
          keywords: post.keywords.join(', '),
          inLanguage: 'en',
          isPartOf: { '@id': websiteId },
        },
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
          { name: post.title, path: `/insights/${post.slug}` },
        ]),
      ],
    }
  }

  const project = PROJECTS.find((item) => path === `/work/${item.slug}`)
  if (project) {
    const canonical = abs(`/work/${project.slug}`)
    return {
      title: `${project.title} — SEO Case Study | Rijan Maharjan`,
      description: project.description,
      canonical,
      type: 'article',
      image: ogImage,
      robots: 'index, follow, max-image-preview:large',
      jsonLd: [
        {
          '@type': 'CreativeWork',
          '@id': `${canonical}#project`,
          name: project.title,
          description: project.description,
          url: canonical,
          author: {
            '@type': 'Person',
            '@id': personId,
            name: SITE.name,
            url: abs('/'),
          },
          about: project.keywords,
          genre: project.type,
          keywords: project.keywords.join(', '),
          inLanguage: 'en',
        },
        breadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/#work' },
          { name: project.title, path: `/work/${project.slug}` },
        ]),
      ],
    }
  }

  return {
    title: 'Page Not Found | Rijan Maharjan',
    description: 'The page you are looking for could not be found.',
    canonical: abs(path),
    type: 'website',
    image: ogImage,
    robots: 'noindex, follow',
    jsonLd: [],
  }
}

export { abs, ogImage }
