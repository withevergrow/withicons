// forge/hand/luxe/hot-dog.mjs — a side-view hot dog: a golden bread bun in two halves around a long ruby-red enamel sausage
// that pokes out at both ends, with a gold mustard zigzag along it (the generated loops tangled into a pretzel).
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

// toasted bread and a ruby sausage (still the c1 / c3 / shadow / edge role variables)
const BREAD = { c1: '#D9962A', c3: '#7A4A0E', shadow: '#2E1A04', edge: '#FFE6A8' }
TUNE['hot-dog:top'] = { tone: BREAD, wk: 0.6 }
TUNE['hot-dog'] = { tone: { c1: '#B8323A', c3: '#5E1218', shadow: '#22060A', edge: '#FFC0B8' }, wk: 0.6, wa: 0.8, aFront: true }
TUNE['hot-dog:bun'] = { tone: BREAD, wk: 0.6, cut: 0.6 }

const TOP = 'M4.5 10 C4.5 7.75 6.25 6.25 8.75 6.25 H15.25 C17.75 6.25 19.5 7.75 19.5 10 Z'
const SAUSAGE = 'M4.5 9.25 H19.5 A2.25 2.25 0 0 1 19.5 13.75 H4.5 A2.25 2.25 0 0 1 4.5 9.25 Z'
const MUSTARD = 'M6.25 11.75 L7.75 10.5 L9.25 11.75 L10.75 10.5 L12.25 11.75 L13.75 10.5 L15.25 11.75 L16.75 10.5 L18.25 11.75'
const BUN = 'M4.75 12.5 H19.25 C20.25 12.5 20.75 13.25 20.25 14.25 C19.25 16.5 17.25 18 14.75 18 H9.25 C6.75 18 4.75 16.5 3.75 14.25 C3.25 13.25 3.75 12.5 4.75 12.5 Z'
const T = { paths: [{ d: TOP, plate: 'K' }], fills: [TOP], cutouts: [] }
const G = { paths: [{ d: SAUSAGE, plate: 'K' }, { d: MUSTARD, plate: 'A' }], fills: [SAUSAGE], cutouts: [] }
const B = { paths: [{ d: BUN, plate: 'K' }], fills: [BUN], cutouts: ['M7 15.25 H17'] }

export default function render(icon) {
  return [...build(prep(icon.name + ':top', T)), ...retag(build(prep(icon.name, G)), 'wm-a'), ...build(prep(icon.name + ':bun', B))]
}
