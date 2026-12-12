// forge/hand/luxe/cable-car.mjs — a sapphire enamel gondola with three engraved window panes and a gold rail along its skirt, hung on a
// short gold hanger from a thin, gently sloping gold cable (the generated one had a heavy off-angle cable and a robot-face cabin).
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

TUNE['cable-car'] = { wa: 1.1, aFront: true }

const CAB = 'M7.5 7.5 H16.5 A2.5 2.5 0 0 1 19 10 V17.5 A2.5 2.5 0 0 1 16.5 20 H7.5 A2.5 2.5 0 0 1 5 17.5 V10 A2.5 2.5 0 0 1 7.5 7.5 Z'
const G = {
  paths: [
    { d: CAB, plate: 'K' },
    { d: 'M1.5 5.75 L22.5 2.25', plate: 'A' },
    { d: 'M12 4 V7.5', plate: 'A' },
    { d: 'M5.75 16.75 H18.25', plate: 'A' },
  ],
  fills: [CAB],
  cutouts: [
    'M7.5 9.75 H9.75 V13.75 H7.5 Z',
    'M10.88 9.75 H13.13 V13.75 H10.88 Z',
    'M14.25 9.75 H16.5 V13.75 H14.25 Z',
  ],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
