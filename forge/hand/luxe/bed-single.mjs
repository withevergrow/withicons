// forge/hand/luxe/bed-single.mjs — a sapphire enamel single bed seen from its foot, the narrow sibling of bed-double: a tall headboard, one wide polished gold pillow, a deep mattress with an engraved blanket fold and two short legs (the generated bed read as a sofa or chair).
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
// every node of one build moves as one motion part (its cast shadow stays a shadow)
const retag = (nodes, c) => nodes.map(([t, a, k]) => [t, { ...a, class: a.class === 'wm-shadow' ? 'wm-shadow' : c }, ...(k ? [k] : [])])

TUNE['bed-single'] = { aFront: true, cut: 0.9 }

const HB = 'M6.5 3.5 H17.5 A2 2 0 0 1 19.5 5.5 V12 H4.5 V5.5 A2 2 0 0 1 6.5 3.5 Z'
const MAT = 'M4.5 11.5 H19.5 A1.5 1.5 0 0 1 21 13 V18 H3 V13 A1.5 1.5 0 0 1 4.5 11.5 Z'
const PIL = 'M8.25 7.25 H15.75 A1.25 1.25 0 0 1 17 8.5 V9.75 A1.25 1.25 0 0 1 15.75 11 H8.25 A1.25 1.25 0 0 1 7 9.75 V8.5 A1.25 1.25 0 0 1 8.25 7.25 Z'
const G = {
  paths: [{ d: HB, plate: 'K' }, { d: MAT, plate: 'K' }, { d: 'M4.5 18 V20.5 M19.5 18 V20.5', plate: 'K' }, { d: PIL, plate: 'A' }],
  fills: [HB, MAT, PIL],
  cutouts: ['M3 14.25 H21'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
