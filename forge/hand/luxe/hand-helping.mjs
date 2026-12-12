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

const HAND = 'M5.5 13.75 C7.5 13.75 8.75 13.25 10 12.25 L11.5 11 C12.25 10.5 13.25 11 12.75 11.75 L11.75 13.25 C13.5 13.75 16.5 13.75 18.5 13 L20.25 11.75 C21 11.25 21.75 12 21.25 12.75 L19.75 15 C18.5 17.25 16.25 18.75 13.25 18.75 H9.5 C8 18.75 7 19.5 5.5 19.5 Z'
const CUFF = 'M2.5 13 H6 V20.25 H2.5 Z'
const HEART = 'M15.25 9.5 C12.75 7.75 11.75 6.5 11.75 5 C11.75 3.75 12.75 2.75 13.75 2.75 C14.5 2.75 15 3.25 15.25 3.75 C15.5 3.25 16 2.75 16.75 2.75 C17.75 2.75 18.75 3.75 18.75 5 C18.75 6.5 17.75 7.75 15.25 9.5 Z'
const G = {
  paths: [{ d: HAND, plate: 'K' }, { d: CUFF, plate: 'A' }, { d: HEART, plate: 'S' }],
  fills: [HAND, CUFF],
  cutouts: ['M13 15.75 C15.25 15.75 17.25 15.25 19 14.25', 'M9.25 14.5 C10.25 14.75 11.25 14.25 11.75 13.5'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
