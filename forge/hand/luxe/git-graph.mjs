// forge/hand/luxe/git-graph.mjs — two lanes of history: a sapphire main lane of three ringed commits and a gold feature lane of two
// that curves down and merges into the last main commit (the generated one was a loose string of fat beads).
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

TUNE['git-graph'] = { wa: 1.75, wk: 1.9 }

const ring = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`
const C = [[6, 4.5], [6, 12], [6, 19.5]], B = [[18, 4.5], [18, 12]]
const G = {
  paths: [
    ...C.map(([x, y]) => ({ d: ring(x, y, 1.95), plate: 'K' })),
    { d: 'M6 6.45 V10.05 M6 13.95 V17.55', plate: 'K' },
    ...B.map(([x, y]) => ({ d: ring(x, y, 1.95), plate: 'A' })),
    { d: 'M18 6.45 V10.05 M18 13.95 V15 A4.5 4.5 0 0 1 13.5 19.5 H7.95', plate: 'A' },
  ],
  fills: [...C, ...B].map(([x, y]) => ring(x, y, 1.95)),
  cutouts: [...C, ...B].map(([x, y]) => ring(x, y, 0.85)),
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
