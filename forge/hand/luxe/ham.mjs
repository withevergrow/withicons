// forge/hand/luxe/ham.mjs — a roast ham leg in rosy enamel: a teardrop of meat with a pale engraved cross-section on its broad end
// and a polished gold bone jutting out of its narrow end (the generated ball read as a bomb or an apple).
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

// rosy meat enamel and a pale cut face (still the c1 / c3 / shadow / edge role variables)
TUNE['ham'] = { tone: { c1: '#D2566A', c3: '#6E1A2A', shadow: '#2A0610', edge: '#FFC4CC' }, wk: 0.6, cut: 0.7 }
TUNE['ham:cut'] = { tone: { c1: '#F6B3BC', c3: '#B2536A', shadow: '#3A0A16', edge: '#FFFFFF' }, wk: 0.6, cut: 0.6 }
TUNE['ham:bone'] = { wa: 1.6, aFront: false }

const MEAT = 'M14.75 7 C16.25 8.5 16.5 10.5 16 12.75 C15.25 16.75 11.75 20.5 7.75 20.5 C4.75 20.5 2.75 18.5 3 15.25 C3.25 11.5 7 8.25 10.75 6.75 C12.5 6.25 13.75 6 14.75 7 Z'
const CUT = 'M11.25 15.75 A3.75 3.25 0 1 1 3.75 15.75 A3.75 3.25 0 1 1 11.25 15.75 Z'
const KNOB = 'M17.25 4.75 A1.4 1.4 0 1 1 18.5 2.6 A1.4 1.4 0 1 1 20.4 4.75 A1.4 1.4 0 1 1 18.75 6.5 Z'
const B = { paths: [{ d: 'M14.25 8.5 L18.25 4.5', plate: 'A' }, { d: KNOB, plate: 'A' }], fills: [KNOB], cutouts: [] }
const G = { paths: [{ d: MEAT, plate: 'K' }], fills: [MEAT], cutouts: ['M12.5 9 C13.5 10 13.75 11.25 13.5 12.5'] }
const X = { paths: [{ d: CUT, plate: 'K' }], fills: [CUT], cutouts: ['M9.25 15.75 A1.75 1.5 0 1 1 5.75 15.75 A1.75 1.5 0 1 1 9.25 15.75 Z'] }

export default function render(icon) {
  return [...build(prep(icon.name + ':bone', B)), ...retag(build(prep(icon.name, G)), 'wm-k'), ...retag(build(prep(icon.name + ':cut', X)), 'wm-k')]
}
