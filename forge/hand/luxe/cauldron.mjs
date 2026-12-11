// forge/hand/luxe/cauldron.mjs — a round sapphire enamel cauldron with a polished gold rim and handles on three legs, and gold bubbles rising
// (the generated pot with pink and gold bubbles read as a piggy bank). The bubbles are the rising part (wm-s).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}
// re-tag a built part's motion classes (the drawing's own plates stay the materials)
const retag = (nodes, map) => nodes.map(([t, a, c]) => [t, { ...a, class: map[a.class || 'wm-k'] || a.class || 'wm-k' }, ...(c ? [c] : [])])

TUNE['cauldron'] = { aFront: true, wa: 1.6 }

const POT = 'M4 11 H20 C20.5 16.5 17 20 12 20 C7 20 3.5 16.5 4 11 Z'
const POTG = {
  paths: [
    { d: POT, plate: 'K' },
    { d: 'M7.25 18.5 L6.25 21.25', plate: 'K' }, { d: 'M16.75 18.5 L17.75 21.25', plate: 'K' },
    { d: 'M3.25 10.75 H20.75', plate: 'A' },
    { d: 'M4.25 12.75 C2 12.75 2 16 4.5 15.75', plate: 'A' },
    { d: 'M19.75 12.75 C22 12.75 22 16 19.5 15.75', plate: 'A' },
  ],
  fills: [POT],
  cutouts: [],
}
const ring = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`
const B = [[9.75, 6.75, 1.2], [13.75, 4.25, 0.9], [14.75, 7.75, 0.55]]
const BUB = { paths: B.map(([x, y, r]) => ({ d: ring(x, y, r), plate: 'A' })), fills: [], cutouts: [] }
TUNE['cauldron:bubbles'] = { wa: 1.1 }

export default function render(icon) {
  const pot = build(prep(icon.name, POTG))
  const bub = retag(build(prep(icon.name + ':bubbles', BUB)), { 'wm-a': 'wm-s', 'wm-k': 'wm-s', 'wm-shine': 'wm-s' })
  return [...pot, ...bub]
}
