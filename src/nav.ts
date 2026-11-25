// Top navigation shared by the marketing pages and the docs header.
export const nav = [
  { label: 'Mission Control', href: '/mission-control/', match: '/mission-control' },
  { label: 'Designer', href: '/designer/', match: '/designer' },
  { label: 'Reference', href: '/reference/nodes/', match: '/reference' },
  { label: 'Changelog', href: '/changelog/', match: '/changelog' },
  { label: 'Download', href: '/download/', match: '/download' },
]

export function isActive(pathname: string, match: string) {
  return pathname === match || pathname.startsWith(match + '/')
}
