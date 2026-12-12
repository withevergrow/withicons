// forge/hand/luxe/bamboo.mjs — two upright jade enamel bamboo canes with polished gold node bands and a pair of gold leaves
// (the generated drawing was a lumpy stump with dark specks).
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

// jade enamel for the canes (still the c1 / c3 / edge role variables)
TUNE['bamboo'] = { tone: { c1: '#1E8A5C', c3: '#0B4630', shadow: '#04170F', edge: '#B6F2D2' }, wa: 1.4, aFront: true }

const C1 = 'M6.75 21.5 V4.25 A1.75 1.75 0 0 1 10.25 4.25 V21.5 Z'
const C2 = 'M13.75 21.5 V8.25 A1.75 1.75 0 0 1 17.25 8.25 V21.5 Z'
const LEAF_R = 'M17.25 11.75 C18 9 19.75 7.5 22 7.25 C21.5 9.75 19.75 11.5 17.25 11.75 Z'
const LEAF_L = 'M6.75 9.75 C6 7.25 4.25 6 2 5.75 C2.5 8.25 4.25 9.5 6.75 9.75 Z'
const G = {
  paths: [
    { d: C1, plate: 'K' }, { d: C2, plate: 'K' },
    { d: 'M7 10.5 H10', plate: 'A' }, { d: 'M7 16.25 H10', plate: 'A' },
    { d: 'M14 13.75 H17', plate: 'A' }, { d: 'M14 18.25 H17', plate: 'A' },
    { d: LEAF_R, plate: 'A' }, { d: LEAF_L, plate: 'A' },
  ],
  fills: [C1, C2, LEAF_R, LEAF_L],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
