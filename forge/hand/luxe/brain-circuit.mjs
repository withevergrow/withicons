// forge/hand/luxe/brain-circuit.mjs — a full sapphire enamel brain with an engraved midline and gold circuit traces that end in gold nodes
// (the generated half brain with gold dots read as a splat).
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

TUNE['brain-circuit'] = { wa: 1.05, aFront: true, cut: 0.9 }

const BRAIN = 'M12 4.5 C10.75 3.4 8.5 3.4 7.6 4.8 C5.6 4.6 4 6.3 4.4 8.3 C2.8 9.3 2.6 11.8 3.8 13 C3 14.8 3.9 17 5.9 17.3 C6.4 19.2 8.6 20.2 10.3 19.3 C10.9 19.9 11.5 20 12 19.8 C12.5 20 13.1 19.9 13.7 19.3 C15.4 20.2 17.6 19.2 18.1 17.3 C20.1 17 21 14.8 20.2 13 C21.4 11.8 21.2 9.3 19.6 8.3 C20 6.3 18.4 4.6 16.4 4.8 C15.5 3.4 13.25 3.4 12 4.5 Z'
const node = (x, y, r = 0.7) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`
const ND = [[16.75, 8.5], [18, 12], [16.75, 15.5]]
const G = {
  paths: [
    { d: BRAIN, plate: 'K' },
    // the right hemisphere is wired: gold traces out of the midline, each ending in a gold node
    { d: 'M13.25 6.75 H15 L16.75 8.5', plate: 'A' },
    { d: 'M13.25 12 H18', plate: 'A' },
    { d: 'M13.25 17.25 H15 L16.75 15.5', plate: 'A' },
    ...ND.map(([x, y]) => ({ d: node(x, y), plate: 'A' })),
  ],
  fills: [BRAIN, ...ND.map(([x, y]) => node(x, y))],
  // the left hemisphere keeps its folds, engraved
  cutouts: ['M12 5 V19.25', 'M10.25 6.5 C8.75 7 8.25 8.5 9.25 9.75', 'M5.25 11 C6.75 10.5 8.5 11.25 9 12.75', 'M10.25 14.75 C8.75 15.25 7.75 16.25 8 17.75'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
