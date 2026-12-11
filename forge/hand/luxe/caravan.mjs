// forge/hand/luxe/caravan.mjs — a rounded sapphire enamel caravan: one square engraved window, an engraved door, one big graphite
// wheel with a polished gold hub and a clear gold hitch bar (the generated one crammed gold bits into a helmet-like blob).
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

TUNE['caravan'] = { wk: 0.6, wa: 1.2, cut: 0.85, aFront: false }
TUNE['caravan:wheel'] = { tone: { c1: '#3B4058', c3: '#141726', shadow: '#05060C', edge: '#B9C4EA' }, wk: 0.6, wa: 0.6, aFront: true }

const BODY = 'M6 4.75 H14 C17.25 4.75 19 7 19 10.25 V15.25 A1.5 1.5 0 0 1 17.5 16.75 H4 A1.5 1.5 0 0 1 2.5 15.25 V8.25 C2.5 6.25 3.75 4.75 6 4.75 Z'
const G = {
  paths: [{ d: BODY, plate: 'K' }, { d: 'M19 14.75 L22 15.5', plate: 'A' }],
  fills: [BODY],
  cutouts: ['M4.75 7.75 H8.75 V11.25 H4.75 Z', 'M13 15.75 V9 A0.75 0.75 0 0 1 13.75 8.25 H15.75 A0.75 0.75 0 0 1 16.5 9 V15.75'],
}
const WHEEL = 'M11.25 17.5 A3 3 0 1 1 5.25 17.5 A3 3 0 1 1 11.25 17.5 Z'
const HUB = 'M9.5 17.5 A1.25 1.25 0 1 1 7 17.5 A1.25 1.25 0 1 1 9.5 17.5 Z'
const W = { paths: [{ d: WHEEL, plate: 'K' }, { d: HUB, plate: 'A' }], fills: [WHEEL, HUB], cutouts: [] }

export default function render(icon) {
  return [...retag(build(prep(icon.name, G)), 'wm-k'), ...retag(build(prep(icon.name + ':wheel', W)), 'wm-k')]
}
