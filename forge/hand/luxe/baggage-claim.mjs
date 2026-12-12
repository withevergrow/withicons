// forge/hand/luxe/baggage-claim.mjs — a big sapphire suitcase with a gold handle and two gold straps riding a wide gold conveyor belt with engraved roller ends (the generated small case sat on a thin shelf).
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

TUNE['baggage-claim'] = { wk: 0.6, wa: 0.6, cut: 0.75 }
TUNE['baggage-claim:case'] = { wk: 0.6, wa: 1.4, cut: 0.8, aFront: true }

const CASE = 'M6 6.5 H18 A1.75 1.75 0 0 1 19.75 8.25 V13.75 A1.75 1.75 0 0 1 18 15.5 H6 A1.75 1.75 0 0 1 4.25 13.75 V8.25 A1.75 1.75 0 0 1 6 6.5 Z'
const BELT = 'M4 17 H20 A2 2 0 0 1 20 21 H4 A2 2 0 0 1 4 17 Z'
const roller = x => `M${x + 0.75} 19 A0.75 0.75 0 1 1 ${x - 0.75} 19 A0.75 0.75 0 1 1 ${x + 0.75} 19 Z`
const B = { paths: [{ d: BELT, plate: 'A' }], fills: [BELT], cutouts: [roller(4), roller(20), 'M7 19 H17'] }
const C = {
  paths: [
    { d: CASE, plate: 'K' },
    { d: 'M9.75 6.5 V4.75 A1 1 0 0 1 10.75 3.75 H13.25 A1 1 0 0 1 14.25 4.75 V6.5', plate: 'A' },
  ],
  fills: [CASE],
  cutouts: ['M8.25 6.5 V15.5 M15.75 6.5 V15.5'],
}

export default function render(icon) {
  return [...build(prep(icon.name, B)), ...retag(build(prep(icon.name + ':case', C)), 'wm-a')]
}
