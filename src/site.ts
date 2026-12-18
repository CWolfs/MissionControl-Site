// Everything a release might change lives here: links, the domain, the description, the download repos.
// A link left as null hides its button on the live site (and shows a dashed "link needed" marker in dev).

export const site = {
  name: 'Mission Control',
  url: 'https://www.missioncontrolmod.com',
  title: 'Mission Control & Designer: Contracts for BattleTech',
  description:
    'Mission Control makes every BattleTech contract play differently. Designer lets you build your own contract types, in game.',
}

export const links = {
  discord: 'https://discord.gg/22raTJh',
  buyMeACoffee: 'https://buymeacoffee.com/nflgcrs',
  // patreon: 'https://www.patreon.com/cwolfs',
  githubMissionControl: 'https://github.com/CWolfs/MissionControl',
  githubDesigner: 'https://github.com/CWolfs/Designer',
  githubPropStudio: 'https://github.com/CWolfs/Designer-Prop-Studio',
  modtek: 'https://github.com/BattletechModders/ModTek/releases',
  deadClaim: 'https://deadclaim.pages.dev',
  trailer: null as string | null,
}

// Hero media per page. Leave a value null until the file exists in public/media/:
// - no video: the poster still shows with a slow pan (switched off for reduced motion)
// - no poster either: a styled gradient
// Adding a video later is just dropping the files in and setting the paths here.
// `blur` softens the background (px, 0 = sharp). It also hides the game HUD in the footage.
export type HeroMedia = {
  video1080: string | null
  video720: string | null
  poster: string | null
  blur?: number
}

// The home loop is cut from 720p captures (see README.md, Media),
// so the "1080" slot holds the 1280x720 file and the small-screen slot a 960x540 one.
export const media: Record<'home' | 'missionControl' | 'designer', HeroMedia> = {
  home: { video1080: '/media/hero.mp4', video720: '/media/hero-540.mp4', poster: '/media/hero-poster.jpg', blur: 6 },
  missionControl: { video1080: null, video720: null, poster: null },
  designer: { video1080: null, video720: null, poster: null },
}

// Download buttons read the latest published GitHub release at build time (see src/lib/releases.ts).
// `fallbackVersion` is shown if GitHub can't be reached during the build.
export const downloads = {
  player: {
    repo: 'CWolfs/MissionControl',
    asset: /^MissionControl-.*\.zip$/,
    fallbackVersion: '1.6.0',
  },
  creator: {
    repo: 'CWolfs/Designer',
    asset: /^Designer-.*\.zip$/,
    fallbackVersion: '0.1.0',
  },
  propStudio: {
    repo: 'CWolfs/Designer-Prop-Studio',
    asset: /^Designer-Prop-Studio-.*\.zip$/,
    fallbackVersion: '0.1.0',
  },
}
