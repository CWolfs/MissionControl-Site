// The docs are split into sections. Each one gets its own sidebar, accent colour and page eyebrow.
// `group` is the top-level sidebar label in astro.config.mjs.

export type Section = {
  id: 'mission-control' | 'designer' | 'reference' | 'changelog' | 'support'
  label: string
  group: string | null
  href: string
}

export const sections: Section[] = [
  { id: 'mission-control', label: 'Mission Control', group: 'Mission Control', href: '/mission-control/about/' },
  { id: 'designer', label: 'Designer', group: 'Designer', href: '/designer/getting-started/' },
  { id: 'reference', label: 'Reference', group: 'Reference', href: '/reference/contract-type-builds/overview/' },
  { id: 'changelog', label: 'Changelog', group: 'Changelog', href: '/changelog/' },
  { id: 'support', label: 'Support', group: null, href: '/support/' },
]

export function sectionFor(pathname: string): Section | undefined {
  const first = pathname.split('/').filter(Boolean)[0]
  return sections.find((section) => section.id === first)
}
