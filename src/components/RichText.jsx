import { Fragment } from 'react'
import { Link } from 'react-router-dom'

const TOKEN = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/
const BOLD = /^\*\*([^*]+)\*\*$/

export default function RichText({ text }) {
  if (!text) return null

  const pieces = text.split(TOKEN).filter(Boolean)

  return (
    <>
      {pieces.map((piece, index) => {
        const linkMatch = piece.match(LINK)
        if (linkMatch) {
          const [, label, href] = linkMatch
          if (href.startsWith('http')) {
            return (
              <a key={index} href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            )
          }
          return (
            <Link key={index} to={href}>
              {label}
            </Link>
          )
        }

        const boldMatch = piece.match(BOLD)
        if (boldMatch) {
          return <strong key={index}>{boldMatch[1]}</strong>
        }

        return <Fragment key={index}>{piece}</Fragment>
      })}
    </>
  )
}
