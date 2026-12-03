import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumbs({ items, tone = 'dark' }) {
  const light = tone === 'light'

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {last || !item.to ? (
                <span
                  aria-current={last ? 'page' : undefined}
                  className={`font-mono text-[9px] uppercase tracking-[0.1em] ${
                    light ? 'text-[#4f5a4c]' : 'text-mute'
                  }`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={`font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${
                    light ? 'text-[#5f6a5b] hover:text-[#12151b]' : 'text-mute-2 hover:text-lime'
                  }`}
                >
                  {item.label}
                </Link>
              )}
              {!last ? (
                <ChevronRight
                  size={9}
                  className={light ? 'text-[#9aa394]' : 'text-mute-2/60'}
                  aria-hidden="true"
                />
              ) : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
