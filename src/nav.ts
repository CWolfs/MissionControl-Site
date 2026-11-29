// Top navigation shared by the marketing pages and the docs header.
export type NavItem = {
  label: string
  href: string
  exactOnly?: boolean
  match: string[]
}

export const nav: NavItem[] = [
  { label: 'Mission Control', href: '/mission-control/', exactOnly: true, match: ['/mission-control'] },
  { label: 'Designer', href: '/designer/', exactOnly: true, match: ['/designer'] },
  { label: 'Docs', href: '/docs/', match: ['/docs', '/mission-control/', '/designer/', '/reference'] },
  { label: 'Changelog', href: '/changelog/', match: ['/changelog'] },
  { label: 'Download', href: '/download/', match: ['/download'] },
]

function normalisePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1)
  return pathname
}

export function isActive(pathname: string, item: NavItem) {
  const clean = normalisePath(pathname)
  if (item.exactOnly) {
    return item.match.some((m) => clean === normalisePath(m))
  }
  return item.match.some((m) => {
    if (m.endsWith('/')) {
      // Matches sub-pages inside a section without matching the marketing root itself (e.g. /designer/getting-started, not /designer)
      return clean.startsWith(m)
    }
    const cm = normalisePath(m)
    return clean === cm || clean.startsWith(cm + '/')
  })
}
