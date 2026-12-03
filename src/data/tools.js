export const TOOL_STATUS = {
  practicing: 'Practicing',
  familiar: 'Familiar',
  learning: 'Learning',
}

export const TOOL_GROUPS = [
  {
    id: 'performance',
    title: 'Search performance',
    note: 'Understanding how a site is discovered, used, and reported on.',
    tools: [
      {
        name: 'Google Search Console',
        mark: 'GSC',
        status: 'learning',
        use: 'Indexing, query and coverage checks',
      },
      {
        name: 'Google Analytics 4',
        mark: 'GA4',
        status: 'learning',
        use: 'Traffic and engagement reporting',
      },
      {
        name: 'Looker Studio',
        mark: 'LS',
        status: 'learning',
        use: 'Simple search and traffic dashboards',
      },
    ],
  },
  {
    id: 'keywords',
    title: 'Keyword research',
    note: 'Finding the language people use, then organising it by intent.',
    tools: [
      {
        name: 'Google Keyword Planner',
        mark: 'KWP',
        status: 'learning',
        use: 'Seed terms and related ideas',
      },
      {
        name: 'Ahrefs',
        mark: 'AH',
        status: 'learning',
        use: 'Keyword and competitor exploration',
      },
      {
        name: 'SEMrush',
        mark: 'SEM',
        status: 'learning',
        use: 'Keyword and content research',
      },
      {
        name: 'Google Trends',
        mark: 'GT',
        status: 'practicing',
        use: 'Relative interest and seasonality',
      },
    ],
  },
  {
    id: 'technical',
    title: 'Technical SEO',
    note: 'Checking what crawlers see and what users actually experience.',
    tools: [
      {
        name: 'Screaming Frog',
        mark: 'SF',
        status: 'learning',
        use: 'Crawl and on-page audits',
      },
      {
        name: 'PageSpeed Insights',
        mark: 'PSI',
        status: 'practicing',
        use: 'Core Web Vitals and performance checks',
      },
    ],
  },
  {
    id: 'management',
    title: 'Website management',
    note: 'Practical publishing and content structure on the web.',
    tools: [
      {
        name: 'WordPress',
        mark: 'W',
        status: 'familiar',
        use: 'Content publishing and site structure',
      },
    ],
  },
]
