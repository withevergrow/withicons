// forge/hand/luxe/tablet-smartphone.mjs — a sapphire enamel tablet with its engraved screen, and a smaller graphite phone standing in
// front of its corner with a clear gap between them, each with a gold home dot (the generated gold slab merged into the tablet).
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
const retag = (nodes, cls) => nodes.map(([t, a, c]) => [t, { ...a, class: a.class === 'wm-shadow' ? a.class : cls }, ...(c ? [c] : [])])

TUNE['tablet-smartphone'] = { wk: 1.6, cut: 0.85, aFront: true }
TUNE['tablet-smartphone:phone'] = { tone: { c1: '#3B4058', c3: '#141726', shadow: '#05060C', edge: '#B9C4EA' }, wk: 1.6, wa: 1.4, aFront: true }

// the tablet stops 1.5u short of the phone all round
const TAB = 'M4 2 H15.5 A2 2 0 0 1 17.5 4 V8 H13.5 A2.5 2.5 0 0 0 11 10.5 V19 H4 A2 2 0 0 1 2 17 V4 A2 2 0 0 1 4 2 Z'
const T = {
  paths: [{ d: TAB, plate: 'K' }, { d: 'M6.25 16.75 H7.75', plate: 'A' }],
  fills: [TAB],
  cutouts: ['M4.25 4.25 H15.25 V6.25 H12.5 A3 3 0 0 0 9.25 9.5 V14.75 H4.25 Z'],
}
const PH = 'M14.5 9.5 H19.5 A1.75 1.75 0 0 1 21.25 11.25 V19.75 A1.75 1.75 0 0 1 19.5 21.5 H14.5 A1.75 1.75 0 0 1 12.75 19.75 V11.25 A1.75 1.75 0 0 1 14.5 9.5 Z'
const DOT = 'M17.75 19.5 A0.75 0.75 0 1 1 16.25 19.5 A0.75 0.75 0 1 1 17.75 19.5 Z'
const P = {
  paths: [{ d: PH, plate: 'K' }, { d: DOT, plate: 'A' }],
  fills: [PH, DOT],
  cutouts: ['M14.5 11.5 H19.5 V17.5 H14.5 Z'],
}

export default function render(icon) {
  return [...retag(build(prep(icon.name, T)), 'wm-k'), ...retag(build(prep(icon.name + ':phone', P)), 'wm-a')]
}
