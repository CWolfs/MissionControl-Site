# MissionControl-Site

The website for Mission Control and Designer at `https://www.missioncontrolmod.com`. Mission Control and Designer are equal, first-class products here: player docs, creator docs and a shared reference.

Always use British (UK) English in all copy.

## Stack

- Astro + Starlight. Static output in `dist/`, deployed to Cloudflare Workers (Static Assets) via `wrangler.jsonc` (build `npm run build`, deploy `npx wrangler deploy`, `NODE_VERSION=22`).
- Marketing pages are plain Astro pages in `src/pages/` using `src/layouts/Marketing.astro`: `/`, `/mission-control`, `/designer`, `/docs`, `/download`.
- Everything else is Starlight docs in `src/content/docs/`. The sidebar is set in `astro.config.mjs`.
- Dark only. Shared tokens are in `src/styles/tokens.css`. Mission Control is amber (`--mc`), Designer is cyan (`--designer`). `src/styles/starlight.css` maps the tokens onto Starlight, and `src/styles/marketing.css` styles the marketing pages.
- Starlight overrides are in `src/components/starlight/`: a `Header` matching the marketing nav, a `Sidebar` with a persistent docs section switcher (`Mission Control`, `Designer`, `Reference` on desktop and mobile, plus `Changelog` and `Support` on mobile), a `PageTitle` with a section eyebrow, a dark-only `ThemeProvider`, and the theme picker removed.
- The docs are split into sections (`src/sections.ts`): Mission Control, Designer, Reference, Changelog, Support. `src/routeData.ts` (Starlight route middleware) trims the sidebar to the current section's group, so a new top-level sidebar group needs an entry there. The header's `data-section` sets `--section` in `starlight.css`: amber for Mission Control, Changelog and Support, cyan for Designer and Reference.
- The docs interface is deliberately greyscale (modelled on Linear, Vercel and Zed's docs). `--section` is only used for the page eyebrow. The current page is a neutral pill, links are text-coloured with an underline, and asides are neutral bordered boxes where only the icon and title carry colour. Don't add coloured side bars, tinted fills or background glows.

## Commands

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run coverage   # reference docs vs MissionControl source
```

## Where things live

| What | Where |
|---|---|
| Links, versions, hero media paths | `src/site.ts` |
| Top navigation | `src/nav.ts` |
| Player docs | `src/content/docs/mission-control/` |
| Creator docs | `src/content/docs/designer/` |
| Shared reference (nodes, triggers, results, conditionals, build format) | `src/content/docs/reference/` |
| Release history (the old blog) | `src/content/docs/changelog/` |
| Old-site URL redirects | `public/_redirects` (Cloudflare Pages format, first match wins) |
| Images from the old site | `public/img/` |

## Changelog (the blog)

- One markdown file per post in `src/content/docs/changelog/`. `/changelog/` (`index.mdx` + `src/components/ChangelogList.astro`) lists every post newest first, and the old `/blog/*` URLs redirect there.
- A new release post needs: `slug: changelog/release-x.y.z` (Starlight strips the dots from file names otherwise, which breaks the URL), `description: "Posted YYYY-MM-DD"` (the index reads the date from it), a `sidebar.order` lower than the newest post so it sits at the top, and a blank line after the `<p class="post-date">` line or the first paragraph's markdown won't render.
- Keep the old posts as they were written. Only fix front matter and links.

## Notes

- A link set to `null` in `site.ts` hides its button on the live site and shows a dashed placeholder in dev.
- Hero media is optional. With no video the poster still shows with a slow pan, and with no poster a gradient shows.
- Download buttons read the latest GitHub release at build time (`src/lib/releases.ts`). `fallbackVersion` in `site.ts` is used if GitHub can't be reached. Set `GITHUB_TOKEN` in the Cloudflare build to avoid rate limits.

## Docs accuracy

The old site went badly stale, so the reference has to stay in step with the code.

- `npm run coverage` lists every non-abstract `*Result` and `*Conditional` class in MissionControl that has no page in `reference/results` or `reference/conditionals`. It exits 1 when any are missing, or always exits 0 with `-- --report`. It also lists pages with no matching class: some are vanilla game results and conditionals, so check before deleting.
- MissionControl source comes from `$MC_SOURCE`, then `../MissionControl` (the workspace sibling), then a shallow clone of `develop`.
- Pages carried over from the old site have `audit: pending` in their front matter. Change it to `audit: checked` once the page has been verified against the current code. The coverage script lists the pending ones.
- Designer's in-game help text lives in `Designer/data/DesignerItems/**/info.json` (`Help`, keyed by property). Keep reference pages and that help text consistent.

## Repo

- Default branch is `master`. Work there directly unless asked otherwise.
- Nothing is linked to the MissionControl repo's build. The old Docusaurus build was copied by hand into `MissionControl/docs/`, which goes away once this site is live on Cloudflare.
- Don't push until CWolf says so.
