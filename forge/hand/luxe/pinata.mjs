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
TUNE['pinata'] = { tone: { c1: '#D6337A', c3: '#6E0F3A', shadow: '#2A0414', edge: '#FFC2DC' }, wk: 0.7, wa: 1.2, aFront: true, cut: 0.7 }
TUNE['pinata:string'] = { wa: 0.95, aFront: false, noShadow: true }

const BODY = 'M5 10 H13 V7 C13 5.5 14 4.75 15.5 4.75 H18.5 C19.75 4.75 20.5 5.5 20.5 6.75 C20.5 8 19.75 8.75 18.5 8.75 H16.5 V14.25 C16.5 15.5 15.75 16 14.75 16 H5 C3.75 16 3 15.25 3 14 V12 C3 10.75 3.75 10 5 10 Z'
const BANDS = ['M6.5 10.5 H8 V15.5 H6.5 Z', 'M10 10.5 H11.5 V15.5 H10 Z', 'M13.5 9 H16 V10.5 H13.5 Z']
const G = {
  paths: [
    { d: BODY, plate: 'K' },
    { d: 'M5.25 16 V19.25 M8.25 16 V19.25 M11.25 16 V19.25 M14.25 16 V19.25', plate: 'K' },
    { d: 'M14.5 4.75 L13.75 2.25 M16.5 4.75 L16.75 2.25', plate: 'K' },
    ...BANDS.map(d => ({ d, plate: 'A' })),
    { d: 'M3 11.5 L1.75 14.25', plate: 'A' },
  ],
  fills: [BODY, ...BANDS],
  cutouts: [],
}
const S = { paths: [{ d: 'M9 2.5 V9.75', plate: 'A' }], fills: [], cutouts: [] }

export default function render(icon) {
  return [...build(prep(icon.name + ':string', S)), ...retag(build(prep(icon.name, G)), 'wm-k')]
}
