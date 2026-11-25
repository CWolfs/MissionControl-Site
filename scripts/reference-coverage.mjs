// Checks the Reference docs against Mission Control's source.
//
// - Every non-abstract `*Result` / `*Conditional` class in MissionControl/src should have a page in
//   src/content/docs/reference/results or reference/conditionals (kebab-case of the class name).
// - Pages with no matching class are listed too. Some are vanilla game results/conditionals that
//   contract type builds can use, so they're reported, not failed.
// - Pages still marked `audit: pending` are listed.
//
// Usage:
//   npm run coverage                 report, exit 1 if any MC class has no page
//   npm run coverage -- --report     report only, always exit 0
//
// MC source: $MC_SOURCE, else ../MissionControl (the workspace sibling), else a shallow clone of
// the `develop` branch into node_modules/.cache/MissionControl.
import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'

const root = path.resolve(import.meta.dirname, '..')
const reportOnly = process.argv.includes('--report')

function findSource() {
  const candidates = [process.env.MC_SOURCE, path.resolve(root, '../MissionControl')].filter(Boolean)
  for (const c of candidates) if (fs.existsSync(path.join(c, 'src'))) return c
  const cache = path.join(root, 'node_modules/.cache/MissionControl')
  if (!fs.existsSync(path.join(cache, 'src'))) {
    console.log('Cloning MissionControl (develop) for the coverage check...')
    execSync(`git clone --depth 1 --branch develop https://github.com/CWolfs/MissionControl.git "${cache}"`, {
      stdio: 'inherit',
    })
  }
  return cache
}

function walk(dir, ext) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name)
    return e.isDirectory() ? walk(p, ext) : e.name.endsWith(ext) ? [p] : []
  })
}

const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase()

const source = findSource()
const classes = { results: new Set(), conditionals: new Set() }
const decl = /^\s*public\s+(abstract\s+)?class\s+(\w+(Result|Conditional))\s*:\s*(EncounterResult|DesignResult|DesignConditional)\b/gm
for (const file of walk(path.join(source, 'src'), '.cs')) {
  for (const m of fs.readFileSync(file, 'utf8').matchAll(decl)) {
    if (m[1]) continue // abstract base
    classes[m[3] === 'Result' ? 'results' : 'conditionals'].add(kebab(m[2]))
  }
}

const docsDir = path.join(root, 'src/content/docs')
let missingTotal = 0
for (const kind of ['results', 'conditionals']) {
  const dir = path.join(docsDir, 'reference', kind)
  const pages = new Set(fs.existsSync(dir) ? fs.readdirSync(dir).map((f) => f.replace(/\.mdx?$/, '')) : [])
  const missing = [...classes[kind]].filter((c) => !pages.has(c)).sort()
  const extra = [...pages].filter((p) => !classes[kind].has(p)).sort()
  missingTotal += missing.length
  console.log(`\n${kind}: ${classes[kind].size} in Mission Control, ${pages.size} pages`)
  if (missing.length) console.log(`  No page yet (${missing.length}):\n${missing.map((m) => `    - ${m}`).join('\n')}`)
  if (extra.length)
    console.log(`  Page with no MC class - vanilla, renamed or removed? (${extra.length}):\n${extra.map((m) => `    - ${m}`).join('\n')}`)
}

const pending = walk(docsDir, '.md')
  .filter((f) => /^audit:\s*pending\s*$/m.test(fs.readFileSync(f, 'utf8').split(/\r?\n---/)[0]))
  .map((f) => path.relative(docsDir, f).replace(/\\/g, '/'))
console.log(`\nPages still to check against the code (audit: pending): ${pending.length}`)

if (missingTotal && !reportOnly) {
  console.error(`\n${missingTotal} Mission Control classes have no reference page.`)
  process.exit(1)
}
