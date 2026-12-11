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

const TOP = 'M6 10 C6 7.5 7.5 5.75 10 5.75 H14 C16.5 5.75 18 7.5 18 10 Z'
const SAUSAGE = 'M4.25 9 H19.75 A2.25 2.25 0 0 1 19.75 13.5 H4.25 A2.25 2.25 0 0 1 4.25 9 Z'
const MUSTARD = 'M6.5 11.25 L8 10.25 L9.5 11.25 L11 10.25 L12.5 11.25 L14 10.25 L15.5 11.25 L17 10.25'
const BUN = 'M6.25 12.25 H17.75 C18.75 12.25 19.25 13 18.75 14.25 C18 16.75 16.25 18.25 14 18.25 H10 C7.75 18.25 6 16.75 5.25 14.25 C4.75 13 5.25 12.25 6.25 12.25 Z'
const T = { paths: [{ d: TOP, plate: 'K' }], fills: [TOP], cutouts: [] }
const G = { paths: [{ d: SAUSAGE, plate: 'K' }, { d: MUSTARD, plate: 'A' }], fills: [SAUSAGE], cutouts: [] }
const B = { paths: [{ d: BUN, plate: 'K' }], fills: [BUN], cutouts: ['M8.25 15.25 H15.75'] }

export default function render(icon) {
  return [...build(prep(icon.name + ':top', T)), ...retag(build(prep(icon.name, G)), 'wm-a'), ...build(prep(icon.name + ':bun', B))]
}
