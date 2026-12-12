// forge/hand/luxe/kayak.mjs — a sapphire enamel kayak seen from above, pointed at both ends with an engraved cockpit oval, and one
// clean gold double-blade paddle laid diagonally across it (the generated hull and crossed paddle tangled into an X).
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

TUNE['kayak'] = { wa: 1.25, aFront: true }

const HULL = 'M1.5 13 C6 8.5 18 8.5 22.5 13 C18 17.5 6 17.5 1.5 13 Z'
// blades: ellipses along the paddle's axis (39.1 degrees)
const B1 = 'M3.14 5.49 A2.5 1.15 39.1 1 1 6.86 8.51 A2.5 1.15 39.1 1 1 3.14 5.49 Z'
const B2 = 'M17.14 16.99 A2.5 1.15 39.1 1 1 20.86 20.01 A2.5 1.15 39.1 1 1 17.14 16.99 Z'
const G = {
  paths: [
    { d: HULL, plate: 'K' },
    { d: 'M6.5 8.25 L17.5 17.25', plate: 'A' },
    { d: B1, plate: 'A' }, { d: B2, plate: 'A' },
  ],
  fills: [HULL, B1, B2],
  cutouts: ['M14.75 13 A2.75 1.25 0 1 1 9.25 13 A2.75 1.25 0 1 1 14.75 13 Z'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
