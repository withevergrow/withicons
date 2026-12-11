// forge/hand/luxe/hand-helping.mjs — an open sapphire enamel hand held palm-up in side view, thumb raised and fingers engraved
// apart, in a polished gold cuff, offering a ruby heart jewel above it (the generated wedge read as a shoe or a fish).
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
// every node of one build (its shadow included) moves as one motion part
const retag = (nodes, cls) => nodes.map(([t, a, c]) => [t, { ...a, class: cls }, ...(c ? [c] : [])])

TUNE['hand-helping'] = { wk: 0.7, wa: 1.1, ws: 1.2, cut: 0.7, aFront: true }

const HAND = 'M5.5 12.75 H10.25 L12 10.25 C12.5 9.5 13.75 9.75 13.75 10.75 L13.25 13 H19.5 C21 13 21.25 14.5 20.25 15 C21 15.5 20.75 16.75 19.5 16.75 H17.75 C17.5 18 16.75 18.75 15.25 18.75 H11.25 C9.5 18.75 8.5 19.25 7.25 19.25 H5.5 Z'
const CUFF = 'M2.75 12 H6.25 V20 H2.75 Z'
const HEART = 'M15.5 8.25 C13.25 6.75 12.25 5.5 12.25 4.25 C12.25 3 13.25 2.25 14.25 2.25 C14.75 2.25 15.25 2.5 15.5 3 C15.75 2.5 16.25 2.25 16.75 2.25 C17.75 2.25 18.75 3 18.75 4.25 C18.75 5.5 17.75 6.75 15.5 8.25 Z'
const G = {
  paths: [{ d: HAND, plate: 'K' }, { d: CUFF, plate: 'A' }, { d: HEART, plate: 'S' }],
  fills: [HAND, CUFF],
  cutouts: ['M13.75 14.9 H19.25', 'M13.25 16.75 H17.25', 'M10.5 13.5 C11.5 14.25 12.25 14.25 13 13.5'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
