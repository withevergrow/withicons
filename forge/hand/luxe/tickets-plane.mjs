// forge/hand/luxe/tickets-plane.mjs — a clean sapphire enamel boarding pass: a rounded ticket notched at its dashed tear line,
// a short stub, and a large ruby airplane jewel in a gold bezel on the main part that taxis forward (the generated scalloped blob was illegible).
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

TUNE['tickets-plane'] = { wk: 0.6, ws: 0.7, cut: 0.7, aFront: true }

const TICKET = 'M4 5.75 H15.25 A1.25 1.25 0 0 0 17.75 5.75 H20 A1.5 1.5 0 0 1 21.5 7.25 V16.75 A1.5 1.5 0 0 1 20 18.25 H17.75 A1.25 1.25 0 0 0 15.25 18.25 H4 A1.5 1.5 0 0 1 2.5 16.75 V7.25 A1.5 1.5 0 0 1 4 5.75 Z'
const PLANE = 'M13.75 12 C13.75 12.6 13.25 12.85 12.5 12.85 H10.75 L8.25 16.5 H6.75 L8 12.85 H6 L5 14.25 H4.25 L4.75 12 L4.25 9.75 H5 L6 11.15 H8 L6.75 7.5 H8.25 L10.75 11.15 H12.5 C13.25 11.15 13.75 11.4 13.75 12 Z'
const G = {
  paths: [{ d: TICKET, plate: 'K' }, { d: PLANE, plate: 'S' }],
  fills: [TICKET],
  cutouts: ['M16.5 8 V9.25', 'M16.5 11.25 V12.75', 'M16.5 14.75 V16', 'M18.75 10.25 H19.75', 'M18.75 13.75 H19.75'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
