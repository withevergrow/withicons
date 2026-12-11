// forge/hand/luxe/watermelon.mjs — a watermelon wedge: red enamel flesh with four big dark seeds, a gold pith line and a green enamel rind (the generated half-slice was cluttered with tiny seeds).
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

TUNE['watermelon'] = { tone: { c1: '#E0405A', c3: '#8A1630', shadow: '#2A0510', edge: '#FFC2CC' }, wk: 0.6, wa: 0.9, cut: 0.75, aFront: true }
TUNE['watermelon:rind'] = { tone: { c1: '#2E9A5E', c3: '#0F4A2A', shadow: '#04170F', edge: '#B6F2D2' }, wk: 0.6, cut: 0.7 }
TUNE['watermelon:seeds'] = { tone: { c1: '#2A1A22', c3: '#0E080B', shadow: '#000000', edge: '#8A7280' }, wk: 0.6 }

const FLESH = 'M12 3 L20.75 15.5 C15.5 18.25 8.5 18.25 3.25 15.5 Z'
const RIND = 'M3.25 15.5 C8.5 18.25 15.5 18.25 20.75 15.5 L22 17.25 C15.75 21.5 8.25 21.5 2 17.25 Z'
const seed = (x, y) => `M${x} ${y - 1.1} C${x + 0.9} ${y - 0.25} ${x + 0.75} ${y + 1} ${x} ${y + 1} C${x - 0.75} ${y + 1} ${x - 0.9} ${y - 0.25} ${x} ${y - 1.1} Z`
const SEEDS = [seed(12, 8.5), seed(9.75, 12.25), seed(14.25, 12.25), seed(12, 14.75)]
const F = { paths: [{ d: FLESH, plate: 'K' }, { d: 'M3.5 15.75 C8.5 18.5 15.5 18.5 20.5 15.75', plate: 'A' }], fills: [FLESH], cutouts: [] }
const R = { paths: [{ d: RIND, plate: 'K' }], fills: [RIND], cutouts: [] }
const S = { paths: SEEDS.map(d => ({ d, plate: 'K' })), fills: SEEDS, cutouts: [] }

export default function render(icon) {
  return [...build(prep(icon.name + ':rind', R)), ...build(prep(icon.name, F)), ...retag(build(prep(icon.name + ':seeds', S)), 'wm-s')]
}
