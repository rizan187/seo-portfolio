import { useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import { getSeo } from '../lib/seo'
import { SITE } from '../data/site'

function setMeta(attribute, key, content) {
  if (!content) return
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function setLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

export default function Seo() {
  const { pathname } = useLocation()
  const seo = useMemo(() => getSeo(pathname), [pathname])

  useEffect(() => {
    document.title = seo.title
    setMeta('name', 'description', seo.description)
    setMeta('name', 'robots', seo.robots)
    setMeta('name', 'author', SITE.name)

    setMeta('property', 'og:type', seo.type)
    setMeta('property', 'og:site_name', SITE.name)
    setMeta('property', 'og:locale', SITE.locale)
    setMeta('property', 'og:title', seo.title)
    setMeta('property', 'og:description', seo.description)
    setMeta('property', 'og:url', seo.canonical)
    setMeta('property', 'og:image', seo.image)
    setMeta('property', 'og:image:alt', `${SITE.name} — SEO portfolio`)
    setMeta('property', 'og:image:width', '1200')
    setMeta('property', 'og:image:height', '630')

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', seo.title)
    setMeta('name', 'twitter:description', seo.description)
    setMeta('name', 'twitter:image', seo.image)

    setLink('canonical', seo.canonical)
    document.documentElement.setAttribute('lang', 'en')

    document.head
      .querySelectorAll('script[type="application/ld+json"]')
      .forEach((node) => node.remove())

    seo.jsonLd.forEach((item) => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.seoJsonld = 'true'
      script.textContent = JSON.stringify(item)
      document.head.appendChild(script)
    })
  }, [seo])

  return null
}
