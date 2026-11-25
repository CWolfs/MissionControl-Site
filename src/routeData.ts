// Starlight route middleware: each docs page only shows its own section's sidebar,
// rather than every section stacked into one long tree. The site nav switches between sections.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data'
import { sectionFor } from './sections'

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute
  const section = sectionFor(context.url.pathname)
  if (!section?.group) return

  const group = route.sidebar.find((entry) => entry.type === 'group' && entry.label === section.group)
  if (group?.type === 'group') route.sidebar = group.entries
})
