import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { getSeo } from './lib/seo'
import { PROJECTS } from './data/projects'
import { POSTS } from './data/posts'

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )
}

export function getRoutes() {
  return [
    '/',
    '/insights',
    ...PROJECTS.map((project) => `/work/${project.slug}`),
    ...POSTS.map((post) => `/insights/${post.slug}`),
  ]
}

export { getSeo }
