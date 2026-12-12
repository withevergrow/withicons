// forge/hand/luxe/laddoo.mjs — three round saffron-enamel laddoos stacked in a pyramid on a polished gold plate, parted by engraved
// seams (the generated cluster of lumpy navy balls was unreadable at 24px; speckles read as faces, so the balls stay smooth).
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

TUNE['laddoo'] = { tone: { c1: '#E8821C', c3: '#843A06', shadow: '#241002', edge: '#FFDDA2' }, wk: 0.6, wa: 1.6, cut: 0.9 }

const ring = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`
const BALLS = [[12, 8.75], [8, 15], [16, 15]]
const R = 3.75
const PLATE = 'M2.5 18.5 H21.5 C20.75 20.25 19.25 21.25 17.25 21.25 H6.75 C4.75 21.25 3.25 20.25 2.5 18.5 Z'
const G = {
  paths: [
    ...BALLS.map(([x, y]) => ({ d: ring(x, y, R), plate: 'K' })),
    { d: PLATE, plate: 'A' },
  ],
  fills: [...BALLS.map(([x, y]) => ring(x, y, R)), PLATE],
  cutouts: [
    // the two front balls sit over the top one, and touch each other: engraved seams
    'M5.1 12.6 A3.75 3.75 0 0 1 10.9 12.6', 'M13.1 12.6 A3.75 3.75 0 0 1 18.9 12.6', 'M12 13.1 V16.9',
  ],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
