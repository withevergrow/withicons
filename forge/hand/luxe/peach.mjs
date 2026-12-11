// forge/hand/luxe/peach.mjs — a soft peach in warm coral enamel with its engraved central cleft, a short gold stem and a green
// enamel leaf that flutters (the generated plain blue disc read as a ball).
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

TUNE['peach'] = { tone: { c1: '#F28A5E', c3: '#93391E', shadow: '#3A1206', edge: '#FFD9C2' }, wk: 0.6, cut: 0.8 }
TUNE['peach:leaf'] = { tone: { c1: '#2E9A5E', c3: '#0F4A2A', shadow: '#04170F', edge: '#B6F2D2' }, wk: 0.6, wa: 1.2, cut: 0.6, aFront: false }

const FRUIT = 'M12 7.75 C15.5 6 20.25 7.75 20.25 13 C20.25 17.75 16.5 21 12 21 C7.5 21 3.75 17.75 3.75 13 C3.75 7.75 8.5 6 12 7.75 Z'
const LEAF = 'M12.75 5.5 C13.5 3.25 16.25 1.75 19.5 2.25 C19 5.25 16.25 6.75 13.25 6.25 Z'
const G = { paths: [{ d: FRUIT, plate: 'K' }], fills: [FRUIT], cutouts: ['M12 8.25 C10 10.75 9.75 15 11.25 19.5'] }
const L = { paths: [{ d: LEAF, plate: 'K' }, { d: 'M12 7.75 L11.5 4.25', plate: 'A' }], fills: [LEAF], cutouts: ['M13.75 5.75 C15.25 4.75 16.75 3.75 18.5 3.25'] }

export default function render(icon) {
  return [...retag(build(prep(icon.name + ':leaf', L)), 'wm-a'), ...retag(build(prep(icon.name, G)), 'wm-k')]
}
