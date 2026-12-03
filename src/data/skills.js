export const SKILL_FILTERS = [
  { id: 'all', label: 'All skills' },
  { id: 'content', label: 'Content & intent' },
  { id: 'onpage', label: 'On-page' },
  { id: 'technical', label: 'Technical' },
]

export const SKILLS = [
  {
    title: 'On-Page SEO',
    category: 'onpage',
    categoryLabel: 'On-page',
    level: 'Practicing',
    icon: 'Search',
    description:
      'Reviewing titles, descriptions, headings, and body content so each page has a clear topic and a useful reason to exist.',
  },
  {
    title: 'Keyword Research',
    category: 'content',
    categoryLabel: 'Content',
    level: 'Practicing',
    icon: 'Compass',
    description:
      'Building keyword sets from seed terms, related questions, and modifiers — then grouping them by meaning rather than volume alone.',
  },
  {
    title: 'Search Intent Analysis',
    category: 'content',
    categoryLabel: 'Intent',
    level: 'Practicing',
    icon: 'Target',
    description:
      'Reading the search results to understand whether a query is informational, commercial, navigational, or local before writing.',
  },
  {
    title: 'Meta Titles & Descriptions',
    category: 'onpage',
    categoryLabel: 'On-page',
    level: 'Practicing',
    icon: 'Type',
    description:
      'Writing concise, honest titles and descriptions that reflect the page and earn a click without overpromising.',
  },
  {
    title: 'Heading Structure',
    category: 'onpage',
    categoryLabel: 'On-page',
    level: 'Foundational',
    icon: 'ListTree',
    description:
      'Using one clear H1 and a logical H2–H3 outline so content is scannable for readers and understandable for crawlers.',
  },
  {
    title: 'Internal Linking',
    category: 'onpage',
    categoryLabel: 'On-page',
    level: 'Learning',
    icon: 'Link2',
    description:
      'Connecting related pages with descriptive anchor text to help both discovery and the reader’s next step.',
  },
  {
    title: 'Content Optimization',
    category: 'content',
    categoryLabel: 'Content',
    level: 'Practicing',
    icon: 'PenLine',
    description:
      'Improving clarity, coverage, and answer quality — editing for usefulness first, then checking keyword relevance.',
  },
  {
    title: 'SEO-Friendly HTML',
    category: 'technical',
    categoryLabel: 'Technical',
    level: 'Practicing',
    icon: 'Code2',
    description:
      'Writing semantic landmarks, descriptive links, and clean metadata so a page is readable without relying on JavaScript.',
  },
  {
    title: 'Technical SEO Fundamentals',
    category: 'technical',
    categoryLabel: 'Technical',
    level: 'Foundational',
    icon: 'Wrench',
    description:
      'Understanding crawlability, indexability, canonicals, sitemaps, robots.txt, and the difference between a technical issue and a content issue.',
  },
  {
    title: 'Page Speed Optimization',
    category: 'technical',
    categoryLabel: 'Performance',
    level: 'Learning',
    icon: 'Gauge',
    description:
      'Reading Core Web Vitals reports, identifying heavy assets, and testing practical fixes such as image and font optimization.',
  },
  {
    title: 'Mobile Optimization',
    category: 'technical',
    categoryLabel: 'Technical',
    level: 'Learning',
    icon: 'Smartphone',
    description:
      'Checking layouts, tap targets, and readability on small screens, with a mobile-first view of usability.',
  },
  {
    title: 'Responsive Web Design',
    category: 'technical',
    categoryLabel: 'Front-end',
    level: 'Practicing',
    icon: 'MonitorSmartphone',
    description:
      'Building fluid layouts with modern CSS, sensible breakpoints, and content that remains legible at every width.',
  },
  {
    title: 'Organic Search Fundamentals',
    category: 'content',
    categoryLabel: 'Foundations',
    level: 'Foundational',
    icon: 'TrendingUp',
    description:
      'Understanding how crawling, indexing, ranking, and user behaviour fit together — and where SEO can realistically help.',
  },
]

export const LEVELS = [
  { label: 'Foundational', description: 'Learned the concepts and can apply the basics with guidance.' },
  { label: 'Practicing', description: 'Applied in academic or personal projects; continuing to refine.' },
  { label: 'Learning', description: 'Actively building practical experience; not claiming mastery.' },
]
