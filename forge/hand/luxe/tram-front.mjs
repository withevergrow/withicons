// forge/hand/luxe/tram-front.mjs — a tram seen head-on: a sapphire enamel body with a split windscreen engraved in it, two gold
// headlamps, a gold pantograph on its roof and a gold rail strip beneath (the generated one crammed lamps and glass into a robot face).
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
const retag = (nodes, cls) => nodes.map(([t, a, c]) => [t, { ...a, class: a.class === 'wm-shadow' ? a.class : cls }, ...(c ? [c] : [])])

TUNE['tram-front'] = { wa: 1.3, aFront: true }

const BODY = 'M7.5 6 H16.5 A2.5 2.5 0 0 1 19 8.5 V16 A2.5 2.5 0 0 1 16.5 18.5 H7.5 A2.5 2.5 0 0 1 5 16 V8.5 A2.5 2.5 0 0 1 7.5 6 Z'
const L1 = 'M9.6 14.75 A1.1 1.1 0 1 1 7.4 14.75 A1.1 1.1 0 1 1 9.6 14.75 Z'
const L2 = 'M16.6 14.75 A1.1 1.1 0 1 1 14.4 14.75 A1.1 1.1 0 1 1 16.6 14.75 Z'
const G = {
  paths: [
    { d: BODY, plate: 'K' },
    { d: 'M12 6 V3 M8.5 3 H15.5', plate: 'A' },
    { d: L1, plate: 'A' }, { d: L2, plate: 'A' },
    { d: 'M3.5 21.25 H20.5', plate: 'A' },
  ],
  fills: [BODY, L1, L2],
  cutouts: [
    'M7.75 8.25 H11.25 V11.75 H7.75 Z',
    'M12.75 8.25 H16.25 V11.75 H12.75 Z',
  ],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
