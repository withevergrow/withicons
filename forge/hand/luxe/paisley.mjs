// forge/hand/luxe/paisley.mjs — a bold sapphire paisley teardrop whose tip curls over, set with a gold inner contour, a gold spiral swirl and a ruby at its heart (the generated thin curls and tiny dot read as an eye).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

// a fill is a path string or a ready region set (rings of points)
function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(f => {
    if (typeof f !== 'string') return { d: '', subs: f.map(r => ({ pts: r, closed: true })), set: f }
    const subs = parsePath(f); return { d: f, subs, set: setOf(subs.map(x => x.pts)) }
  })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

TUNE['paisley'] = { wk: 0.6, wa: 1.05, ws: 1.6, aFront: true }

const DROP = 'M10.5 21.5 C5.75 21.5 3 18 3.5 13.75 C4 9 8.5 5.5 13 4 C15.5 3.25 18 2 19.75 2.75 C21.5 3.5 21.25 6 19.25 6.5 C18.25 6.75 17.5 6.25 17.75 5.25 C18.75 8.5 18.75 11 18.25 13.5 C17.5 18.25 14.5 21.5 10.5 21.5 Z'
const GEM = 'M11.6 15.25 A1.35 1.35 0 1 0 8.9 15.25 A1.35 1.35 0 1 0 11.6 15.25 Z'
const G = {
  paths: [
    { d: DROP, plate: 'K' },
    // the inner contour sweeping up into the curl, and the spiral swirl round the ruby
    { d: 'M7.5 18.25 C5.75 16.5 6 13.25 7.75 11 C9.5 8.75 12.25 7.25 15.25 6.5', plate: 'A' },
    { d: 'M10.25 18.5 C13 18.75 15.25 16.5 15.5 13.75 C15.75 11 14 9.75 12.25 10.25', plate: 'A' },
    { d: GEM, plate: 'S' },
  ],
  fills: [DROP, GEM],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
