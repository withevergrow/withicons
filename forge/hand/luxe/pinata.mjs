// forge/hand/luxe/pinata.mjs — a festive magenta enamel donkey pinata hanging from one gold string: a rounded body with gold
// fringe bands, a raised neck and head with two ears, four stubby legs and a gold tassel tail (the generated one read as a cluttered dog).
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

// festive magenta enamel (still the c1 / c3 / shadow / edge role variables)
TUNE['pinata'] = { tone: { c1: '#D6337A', c3: '#6E0F3A', shadow: '#2A0414', edge: '#FFC2DC' }, wk: 0.5, wa: 0.5, aFront: true, cut: 0.9 }
TUNE['pinata:string'] = { wa: 0.95, aFront: false, noShadow: true }

const BODY = 'M5 9.25 H12.5 V6.5 C12.5 4.75 13.75 3.75 15.5 3.75 H19 C20.25 3.75 21 4.75 21 5.75 C21 7 20.25 7.75 19 7.75 H16.75 V13.75 C16.75 15.5 15.75 16.5 14 16.5 H5.5 C3.75 16.5 2.75 15.5 2.75 13.75 V11.5 C2.75 10 3.5 9.25 5 9.25 Z'
const EARS = ['M13.5 4.5 C13 3.25 13 2 13.75 1.25 C14.5 2 14.75 3 14.75 4 Z', 'M15.5 3.75 C15.5 2.5 16 1.5 17 1 C17.25 2 17 3 16.75 3.75 Z']
const leg = x => `M${x} 15.5 H${x + 1.75} V19.75 A0.5 0.5 0 0 1 ${x + 1.25} 20.25 H${x + 0.5} A0.5 0.5 0 0 1 ${x} 19.75 Z`
const LEGS = [leg(3.5), leg(6.5), leg(11.25), leg(14.25)]
const BANDS = ['M3.75 11 H15.75 V11.75 H3.75 Z', 'M3.75 13.5 H15.75 V14.25 H3.75 Z']
const G = {
  paths: [
    { d: BODY, plate: 'K' }, ...EARS.map(d => ({ d, plate: 'K' })), ...LEGS.map(d => ({ d, plate: 'K' })),
    ...BANDS.map(d => ({ d, plate: 'A' })),
    { d: 'M2.75 10.5 L1.5 13.5', plate: 'A' },
  ],
  fills: [BODY, ...EARS, ...LEGS, ...BANDS],
  cutouts: ['M18.75 5.5 L18.75 5.5'],
}
const S = { paths: [{ d: 'M9 2.5 V9.25', plate: 'A' }], fills: [], cutouts: [] }

export default function render(icon) {
  return [...build(prep(icon.name + ':string', S)), ...retag(build(prep(icon.name, G)), 'wm-k')]
}
