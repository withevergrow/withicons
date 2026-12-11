// forge/hand/luxe/jalebi.mjs — a glossy saffron-enamel jalebi: one thick piped coil spiralling out in open turns under a syrup-wet
// lacquer shine (the generated one was a plain navy disc spiral; gold inlays on the coil read as rivets, so it stays one material).
import { parsePath, polyD } from '../../kernel/geom.mjs'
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

TUNE['jalebi'] = { tone: { c1: '#E8841A', c3: '#8A3A06', shadow: '#241002', edge: '#FFE0A8' }, wk: 2.6 }

// an Archimedean coil about the centre: r grows 3.45u a turn, 2.3 turns
const pts = []
for (let i = 0; i <= 230; i++) {
  const th = i / 100 * 2 * Math.PI, r = 1.1 + 3.45 * th / (2 * Math.PI)
  pts.push([12 + r * Math.cos(th + Math.PI), 12.25 + r * Math.sin(th + Math.PI)])
}
const G = {
  paths: [
    { d: polyD(pts), plate: 'K' },
  ],
  fills: [],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
