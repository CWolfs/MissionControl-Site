# Mission Control & Designer

The website for [Mission Control](https://github.com/CWolfs/MissionControl) and [Designer](https://github.com/CWolfs/Designer) at [missioncontrolmod.com](https://www.missioncontrolmod.com).

Astro + Starlight, built to static files and hosted on Cloudflare Workers (Static Assets).

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run coverage   # reference docs vs MissionControl source
```

## Change links and text

Links, download repos and hero media paths are in `src/site.ts`. Docs are Markdown in `src/content/docs/`, and the sidebar is in `astro.config.mjs`.

## Deploy (Cloudflare Workers Static Assets)

Configured in `wrangler.jsonc`:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Output folder: `dist`
- Environment: `NODE_VERSION=22`, plus optional `GITHUB_TOKEN` (read-only) so download buttons don't hit GitHub's rate limit
- Analytics: switch on Cloudflare Web Analytics (cookieless, no banner needed)
- Old site URLs are redirected by `public/_redirects`

## Media

`public/media/` holds the home page hero loop: `hero.mp4` (1280x720), `hero-540.mp4` for phones, and `hero-poster.jpg`. It's about 26 s, muted, at 30 fps. There are seven shots, in this order: a single dropship landing, three prop placement shots, the ground-level mech, orbital strikes and an explosion. They play at 80% speed (the mech at 60%), are joined with 0.8 s crossfades, and fade in and out so the loop is clean. The shots come from four 720p captures: Controlling Dropships, Prop Placement, Artillery Objective - All VFX and Decision Dialogue Node. The Designer prop shots are cropped to the 3D view, so the editor panels don't show. Paths and the background blur are set in `src/site.ts` (`media.home.blur`, in px; 0 is sharp). The blur also hides the game HUD.
