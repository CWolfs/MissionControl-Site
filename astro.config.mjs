// @ts-check
import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import { site, links } from './src/site.ts'

// Marketing pages (/, /mission-control, /designer, /download) are plain Astro pages in src/pages.
// Everything else is Starlight docs from src/content/docs.
export default defineConfig({
  site: site.url,
  trailingSlash: 'ignore',
  integrations: [
    starlight({
      title: site.name,
      description: site.description,
      logo: { src: './src/assets/mc-logo.png', alt: 'Mission Control' },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en-GB' } },
      customCss: [
        './src/styles/fonts.css',
        './src/styles/tokens.css',
        './src/styles/starlight.css',
      ],
      social: [
        { icon: 'discord', label: 'Discord', href: links.discord },
        { icon: 'heart', label: 'Buy me a coffee', href: links.buyMeACoffee },
        { icon: 'github', label: 'GitHub', href: links.githubMissionControl },
      ],
      editLink: { baseUrl: 'https://github.com/CWolfs/MissionControl-Site/edit/master/' },
      lastUpdated: true,
      routeMiddleware: './src/routeData.ts',
      components: {
        Head: './src/components/starlight/Head.astro',
        Header: './src/components/starlight/Header.astro',
        Sidebar: './src/components/starlight/Sidebar.astro',
        PageTitle: './src/components/starlight/PageTitle.astro',
        ThemeProvider: './src/components/starlight/ThemeProvider.astro',
        ThemeSelect: './src/components/starlight/Empty.astro',
      },
      sidebar: [
        {
          label: 'Mission Control',
          items: [
            'mission-control/about',
            'mission-control/install',
            'mission-control/settings',
            { label: 'Features', items: [{ autogenerate: { directory: 'mission-control/features' } }] },
            { label: 'Content', items: [{ autogenerate: { directory: 'mission-control/content' } }] },
            'mission-control/media',
          ],
        },
        {
          label: 'Designer',
          items: [
            'designer/getting-started',
            'designer/interface',
            'designer/first-contract-type',
            { label: 'MC Prop Studio', items: [{ autogenerate: { directory: 'designer/prop-studio' } }] },
            { label: 'Guides', items: [{ autogenerate: { directory: 'designer/guides' } }] },
            'designer/shipping',
          ],
        },
        {
          label: 'Reference',
          collapsed: true,
          items: [
            { label: 'Contract Type Builds', items: [{ autogenerate: { directory: 'reference/contract-type-builds' } }] },
            'reference/chunks',
            'reference/nodes',
            { label: 'Node Types', collapsed: true, items: [{ autogenerate: { directory: 'reference/nodes' } }] },
            'reference/triggers',
            { label: 'Results', collapsed: true, items: [{ autogenerate: { directory: 'reference/results' } }] },
            { label: 'Conditionals', collapsed: true, items: [{ autogenerate: { directory: 'reference/conditionals' } }] },
            'reference/plots',
            'reference/overrides',
            'reference/ai-orders',
          ],
        },
        { label: 'Changelog', collapsed: true, items: [{ autogenerate: { directory: 'changelog' } }] },
        'support',
      ],
    }),
  ],
})
