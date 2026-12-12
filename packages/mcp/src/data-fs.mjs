// Data from files next to the bundle (dist/data/): <name>.json.gz on npm (read with node:zlib), or <name>.json (a build
// without the compressed copies). Style SVG files load lazily, on first use.
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const has = (dir, f) => fs.existsSync(path.join(dir, f + '.gz')) || fs.existsSync(path.join(dir, f))

function dataDir() {
  const here = path.dirname(fileURLToPath(import.meta.url))
  for (const d of [path.join(here, 'data'), path.join(here, '..', 'dist', 'data')]) if (has(d, 'meta.json')) return d
  throw new Error('@withicons/mcp: icon data not found (dist/data/meta.json.gz). Run the forge build.')
}

export function loadData() {
  const dir = dataDir()
  const text = f => {
    const gz = path.join(dir, f + '.gz')
    return fs.existsSync(gz) ? zlib.gunzipSync(fs.readFileSync(gz)).toString('utf8') : fs.readFileSync(path.join(dir, f), 'utf8')
  }
  const read = f => JSON.parse(text(f))
  const svgs = {}
  let palettes = null
  return {
    meta: read('meta.json'),
    // optional: animation specs from @withicons/motion (absent in older builds)
    motion: has(dir, 'motion.json') ? read('motion.json') : null,
    index: read('search-index.json'),
    svg: style => svgs[style] || (svgs[style] = read(`svg-${style}.json`)),
    // optional: per-icon colour palettes from @withicons/core (absent in older builds); read on first use
    palettes: () => palettes || (palettes = has(dir, 'palettes.json') ? read('palettes.json') : { roles: [], icons: {} }),
  }
}
