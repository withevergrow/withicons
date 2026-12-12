// forge/hand/luxe/taco.mjs — a golden corn taco shell seen from the side with its folded rim engraved, green enamel lettuce ruffling over the top and ruby tomato pieces (the generated dome read as a hat).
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

TUNE['taco'] = { tone: { c1: '#E7B24A', c3: '#8A5A12', shadow: '#2E1A04', edge: '#FFE6A8' }, wk: 0.6, ws: 1.9, cut: 0.8 }
TUNE['taco:lettuce'] = { tone: { c1: '#3FA65E', c3: '#14532A', shadow: '#04170F', edge: '#C2F2D0' }, wk: 0.6, cut: 0.7 }

// a half-moon shell lying on its back, the fold at lower left and the open edge facing up-right
const SHELL = 'M3.8 8.91 L19.2 16.09 A8.5 8.5 0 0 1 3.8 8.91 Z'
const LET = 'M3.52 8.78 L4.1 7.56 A1.9 1.9 0 0 1 7.29 9.05 A1.9 1.9 0 0 1 10.48 10.53 A1.9 1.9 0 0 1 13.67 12.02 A1.9 1.9 0 0 1 16.86 13.51 A1.9 1.9 0 0 1 20.05 15 L19.48 16.22 Z'
const G = {
  paths: [
    { d: SHELL, plate: 'K' },
    { d: 'M9.22 9.34 L9.22 9.34 M14.61 11.86 L14.61 11.86', plate: 'S' },
  ],
  fills: [SHELL],
  cutouts: ['M5.44 10.34 A6.6 6.6 0 0 0 17.05 15.75'],
}
const L = { paths: [{ d: LET, plate: 'K' }], fills: [LET], cutouts: [] }

export default function render(icon) {
  return [...retag(build(prep(icon.name + ':lettuce', L)), 'wm-a'), ...build(prep(icon.name, G))]
}
