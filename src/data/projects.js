export const PROJECTS = [
  {
    slug: 'seo-friendly-website-structure',
    title: 'SEO-Friendly Website Structure',
    type: 'Academic project',
    kind: 'Academic',
    year: '2025–2026',
    role: 'Structure, markup & content hierarchy',
    focus: 'Semantic HTML · information architecture',
    visual: 'structure',
    tools: ['HTML5', 'Semantic landmarks', 'Heading outline', 'Browser DevTools'],
    summary:
      'Reorganised academic and practice pages around a clear semantic outline — landmarks, headings, and metadata that make the content easier to parse.',
    description:
      'An academic project exploring semantic HTML, heading hierarchy, landmarks, and metadata as the foundation of an SEO-friendly page structure.',
    overview: [
      'This project grew out of coursework and my own practice pages. I kept noticing the same pattern: a page could look perfectly fine in a browser while having almost no document structure underneath. Headings were chosen for size, navigation was a stack of links, and the main content was buried in nested containers.',
      'I wanted a repeatable way to review structure before touching visual design. The project became a small checklist: identify the page’s single main topic, map its sections, use landmarks to describe regions, and make sure the reading order still made sense with styles removed.',
    ],
    objective:
      'Create a practical structure checklist for academic and practice pages so the main topic, sections, and navigation are clear to both readers and crawlers.',
    problem: [
      'Quickly built pages often rely on visual styling instead of document semantics. An H3 may be used because it looks right, not because it belongs under an H2. Navigation and side content can appear before the main article in the source order.',
      'That creates friction: assistive technology has less to work with, content is harder to scan, and search engines receive weaker signals about what the page is actually about.',
    ],
    approach: [
      {
        title: 'Audit the existing outline',
        body: 'Listed every heading in source order and marked where the hierarchy jumped or repeated without a parent section.',
      },
      {
        title: 'Define one primary topic',
        body: 'Wrote a single-sentence summary of each page, then checked whether the H1 and title reflected that same topic.',
      },
      {
        title: 'Map sections to landmarks',
        body: 'Introduced header, nav, main, article, aside, and footer elements where they matched the actual content regions.',
      },
      {
        title: 'Test the page without styling',
        body: 'Read the page with CSS disabled to confirm the content order and structure still communicated the topic clearly.',
      },
    ],
    implementation: [
      'Replaced generic container elements with semantic landmarks and kept one descriptive H1 per page.',
      'Rebuilt the heading outline so each H2 introduced a real section and each H3 belonged to the section above it.',
      'Added descriptive link text in place of repeated “click here” and “read more” labels.',
      'Wrote unique page titles and meta descriptions that matched the visible content rather than repeating a site-wide phrase.',
      'Checked the source order on mobile layouts so the main content was not pushed behind secondary navigation.',
    ],
    learning: [
      'Structure is an editorial decision, not only a developer decision. The outline only works when the content itself has a clear hierarchy.',
      'Semantic HTML is one of the few SEO foundations that also improves accessibility and maintainability at the same time.',
      'A page that reads well with styles removed is usually a page that reads well with styles on.',
    ],
    results:
      'No verified ranking, traffic, or conversion data is published for this project. The documented outcome is a reusable structure checklist and cleaner page templates — not a measured SEO result.',
    keywords: ['semantic HTML', 'heading structure', 'technical SEO', 'SEO-friendly website structure'],
  },
  {
    slug: 'keyword-research-content-relevance',
    title: 'Keyword Research & Content Relevance',
    type: 'Practice project',
    kind: 'Practice',
    year: '2026',
    role: 'Research, clustering & content editing',
    focus: 'Search intent · keyword clustering',
    visual: 'keywords',
    tools: ['Google Keyword Planner', 'Google Trends', 'Search results', 'Spreadsheets'],
    summary:
      'Built keyword clusters around search intent, then rewrote practice page headings and descriptions for clarity and relevance.',
    description:
      'A practice project in keyword research and search intent: grouping terms by meaning, mapping them to pages, and improving content relevance without keyword stuffing.',
    overview: [
      'The starting point was a broad topic and a long list of related terms. The list was not the problem — the problem was that it had no structure. Several phrases meant the same thing, others described a different stage of the journey, and a few only made sense as local queries.',
      'I used the project to practise moving from collection to decisions: group terms by intent, choose one primary idea per page, and rewrite the page’s headings and descriptions so a reader could immediately tell whether it answered their question.',
    ],
    objective:
      'Turn a broad keyword list into a small set of intent-led content outlines, then use those outlines to improve the relevance and readability of practice pages.',
    problem: [
      'A flat keyword list encourages flat content. When every related term is treated as a separate target, pages repeat themselves, headings become awkward, and the reader has to work to find the answer.',
      'The other risk is the opposite: choosing a single high-level term that is too broad to match what someone actually wants to know.',
    ],
    approach: [
      {
        title: 'Start with seed topics',
        body: 'Wrote down the core questions a beginner would ask, then used Keyword Planner and Google Trends to expand and compare related ideas.',
      },
      {
        title: 'Read the results page',
        body: 'Checked the kinds of pages ranking for each query — guides, service pages, forums, definitions — to infer the dominant intent.',
      },
      {
        title: 'Cluster by meaning',
        body: 'Grouped synonyms and close variants into one topic cluster, with a separate cluster for local and commercial intent.',
      },
      {
        title: 'Map one intent to one page',
        body: 'Assigned each cluster a single page and wrote the H1, section headings, and meta description from the reader’s question.',
      },
    ],
    implementation: [
      'Created a spreadsheet with columns for query, intent, cluster, page, and notes on what the results page showed.',
      'Merged duplicate clusters rather than forcing every keyword into a heading.',
      'Rewrote practice page headings as direct questions or clear statements instead of keyword strings.',
      'Used Google Trends to check whether interest was stable or seasonal before committing a topic to the content plan.',
      'Reviewed the final copy for natural language, removing terms that made sentences harder to read.',
    ],
    learning: [
      'Intent is more useful than volume when deciding what a page should be. A smaller, specific query often produces a clearer brief.',
      'Keyword research ends with an editorial decision. The spreadsheet is only useful if it changes the page.',
      'Local modifiers change the job of a page. “SEO in Nepal” is not just a keyword variant of “SEO”.',
    ],
    results:
      'No verified traffic, ranking, or conversion data is published. The project produced documented keyword clusters and revised practice-page copy, not a measured search performance claim.',
    keywords: ['keyword research', 'search intent', 'content relevance', 'keyword clustering'],
  },
  {
    slug: 'website-performance-user-experience',
    title: 'Website Performance & User Experience',
    type: 'Practice project',
    kind: 'Practice',
    year: '2025',
    role: 'Audit, testing & front-end fixes',
    focus: 'Core Web Vitals · mobile usability',
    visual: 'performance',
    tools: ['PageSpeed Insights', 'Chrome DevTools', 'Responsive CSS', 'Image optimisation'],
    summary:
      'Audited page speed and mobile usability on practice pages, then worked through image, layout, and rendering fixes.',
    description:
      'A practice project connecting Core Web Vitals, mobile usability, and front-end implementation on personal practice pages.',
    overview: [
      'Performance work can feel abstract until you watch a page load on a slow connection. This project started with PageSpeed Insights reports and a simple question: which issues are actually visible to a user, and which are just noise in a report?',
      'I focused on a small set of practice pages, reviewed the mobile experience, and worked through fixes I could implement and verify myself — mainly image weight, layout stability, and unnecessary rendering work.',
    ],
    objective:
      'Understand how core performance signals map to real user experience, and practise a prioritised fix-and-retest workflow rather than chasing a single score.',
    problem: [
      'Practice pages often accumulate large images, multiple font requests, and layout shifts that are easy to miss on a fast desktop connection. A performance report lists many issues, but not all of them affect the experience equally.',
      'Without a repeatable process, optimisation becomes a cycle of random changes and score-watching instead of measurable improvements.',
    ],
    approach: [
      {
        title: 'Measure a baseline',
        body: 'Recorded the mobile and desktop report, then separated loading, interactivity, and visual stability issues.',
      },
      {
        title: 'Trace the heaviest requests',
        body: 'Used DevTools to identify oversized images, render-blocking assets, and fonts loading more weights than the page used.',
      },
      {
        title: 'Fix one category at a time',
        body: 'Compressed and resized images, reserved space for media, and simplified CSS before re-running the audit.',
      },
      {
        title: 'Re-test on a throttled connection',
        body: 'Compared the experience on a simulated mobile connection and checked that fixes did not break the layout.',
      },
    ],
    implementation: [
      'Resized images to their display dimensions and converted heavy assets to more efficient formats where possible.',
      'Added width and height attributes and reserved space for media to reduce layout shift.',
      'Reduced unnecessary font weights and deferred non-critical styling.',
      'Simplified layout rules that forced extra reflow on small screens.',
      'Documented each change and the reason behind it, rather than only recording the score.',
    ],
    learning: [
      'A performance score is a summary, not a diagnosis. The useful work happens when you connect a metric to a specific element.',
      'Mobile testing changes priorities. A layout that feels fast on a laptop can be slow and unstable on a mid-range phone.',
      'Good performance work overlaps heavily with good UX: fewer surprises, less waiting, and more stable reading.',
    ],
    results:
      'No verified before-and-after performance metrics are published. The project documented the audit and implementation process, not a guaranteed Core Web Vitals outcome.',
    keywords: ['page speed optimization', 'Core Web Vitals', 'mobile optimization', 'technical SEO'],
  },
  {
    slug: 'responsive-website-development',
    title: 'Responsive Website Development',
    type: 'Training project',
    kind: 'Training',
    year: '2019',
    role: 'Web design trainee',
    focus: 'HTML · CSS · JavaScript',
    visual: 'responsive',
    tools: ['HTML5', 'CSS3', 'JavaScript', 'Media queries'],
    summary:
      'Built responsive page layouts during web design training at IT Training Nepal, learning how structure, CSS, and interaction work together.',
    description:
      'A foundation project from web design training at IT Training Nepal: responsive layouts with HTML, CSS, and JavaScript.',
    overview: [
      'This was my first structured introduction to building for the web. The work was deliberately foundational: semantic markup, CSS layout, responsive breakpoints, and small JavaScript interactions.',
      'Looking back, the most useful part was learning that a website is a system of decisions. Structure, styling, and behaviour all affect whether a page is usable — and those same decisions affect how search engines and assistive technology experience the page.',
    ],
    objective:
      'Build responsive, accessible page layouts from scratch and understand how HTML structure, CSS layout, and JavaScript behaviour fit together.',
    problem: [
      'A design that only works at one screen width is not finished. Early layouts broke when content wrapped, navigation crowded the header, or images overflowed their containers.',
      'The challenge was to build layouts that adapted without duplicating markup or hard-coding a fixed design.',
    ],
    approach: [
      {
        title: 'Start with content',
        body: 'Wrote the page structure first, then styled it — a habit that made it easier to keep the reading order sensible.',
      },
      {
        title: 'Build fluid layouts',
        body: 'Used flexible grids, relative units, and max-width containers so the page could adapt between breakpoints.',
      },
      {
        title: 'Test across widths',
        body: 'Resized the browser continuously and fixed overflow, cramped text, and tap targets as they appeared.',
      },
      {
        title: 'Add purposeful interaction',
        body: 'Used JavaScript for small enhancements such as navigation and form behaviour, keeping the base page functional without it.',
      },
    ],
    implementation: [
      'Built multi-section page layouts with semantic HTML landmarks and consistent heading levels.',
      'Used media queries to rearrange navigation, content columns, and cards on smaller screens.',
      'Applied responsive images and flexible containers to prevent overflow.',
      'Practised accessible labels, visible focus states, and readable contrast.',
      'Reviewed the finished pages with a simple checklist covering layout, readability, and keyboard use.',
    ],
    learning: [
      'Responsive design is a content problem before it is a CSS problem. If the content hierarchy is unclear, no breakpoint will fix it.',
      'Semantic markup and accessible interaction make a site easier to maintain and easier to crawl.',
      'This training is why I approach SEO from the page outward — structure, performance, and UX are part of the same system.',
    ],
    results:
      'This was a training project. No client work, ranking data, or business results are claimed. The outcome was foundational front-end experience that now informs how I review pages for SEO.',
    keywords: ['responsive web design', 'HTML CSS JavaScript', 'web design training Nepal', 'technical SEO foundation'],
  },
]

export const getProject = (slug) => PROJECTS.find((project) => project.slug === slug)
