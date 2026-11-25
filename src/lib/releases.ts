// Reads the latest published GitHub release at build time, so download buttons never carry a
// hard-coded version. Falls back to the repo's releases page if GitHub can't be reached.

type ReleaseSource = { repo: string; asset: RegExp; fallbackVersion: string }

export type Release = {
  version: string
  url: string
  releasesUrl: string
  fromGitHub: boolean
}

const cache = new Map<string, Promise<Release>>()

export function latestRelease(source: ReleaseSource): Promise<Release> {
  let pending = cache.get(source.repo)
  if (!pending) {
    pending = fetchRelease(source)
    cache.set(source.repo, pending)
  }
  return pending
}

async function fetchRelease({ repo, asset, fallbackVersion }: ReleaseSource): Promise<Release> {
  const releasesUrl = `https://github.com/${repo}/releases`
  const fallback = { version: fallbackVersion, url: `${releasesUrl}/latest`, releasesUrl, fromGitHub: false }

  try {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json' }
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers })
    if (!res.ok) {
      console.warn(`[releases] ${repo}: GitHub returned ${res.status}, using fallback ${fallbackVersion}`)
      return fallback
    }
    const data = (await res.json()) as {
      tag_name: string
      html_url: string
      assets: { name: string; browser_download_url: string }[]
    }
    const zip = data.assets.find((a) => asset.test(a.name))
    return {
      version: data.tag_name.replace(/^v/, ''),
      url: zip?.browser_download_url ?? data.html_url,
      releasesUrl,
      fromGitHub: true,
    }
  } catch (error) {
    console.warn(`[releases] ${repo}: ${String(error)}, using fallback ${fallbackVersion}`)
    return fallback
  }
}
