import { useEffect, useRef } from 'react'

/**
 * Reveals content on scroll without hiding it in the server-rendered HTML.
 * Elements already in the viewport on mount are left untouched.
 */
export default function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const rect = element.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92) return

    element.style.transitionDelay = `${delay}ms`
    element.classList.add('reveal--armed')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            element.classList.add('reveal--in')
            observer.disconnect()
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [delay])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
