const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

export function formatDate(isoDate) {
  if (!isoDate) return ''
  const [year, month, day] = isoDate.split('-').map(Number)
  return `${day} ${MONTHS[month - 1]} ${year}`
}

export function slugify(value) {
  return value
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function getHeadings(content = []) {
  return content
    .filter((block) => block.type === 'h2')
    .map((block) => ({ id: slugify(block.text), text: block.text }))
}

export function padNumber(value) {
  return String(value).padStart(2, '0')
}

export function readingLabel(minutes) {
  return `${minutes} min read`
}
