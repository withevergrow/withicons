// forge/hand/luxe/lamp-ceiling.mjs — a sapphire enamel dome pendant on a gold cord from a gold ceiling canopy, a glowing
// gold bulb under the rim and three short gold light rays (the generated one read as a bell with falling debris).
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

TUNE['lamp-ceiling:hang'] = { wa: 0.9, aFront: false }
TUNE['lamp-ceiling'] = { wk: 0.6, cut: 0.7 }
TUNE['lamp-ceiling:bulb'] = { wa: 0.6, aFront: true }
TUNE['lamp-ceiling:rays'] = { wa: 1.1, aFront: false, noShadow: true }

const CANOPY = 'M9 1.25 H15 A0.75 0.75 0 0 1 15.75 2 V2.25 A0.75 0.75 0 0 1 15 3 H9 A0.75 0.75 0 0 1 8.25 2.25 V2 A0.75 0.75 0 0 1 9 1.25 Z'
const DOME = 'M3.25 14.5 C3.25 9.5 7 6.5 12 6.5 C17 6.5 20.75 9.5 20.75 14.5 A0.75 0.75 0 0 1 20 15.25 H4 A0.75 0.75 0 0 1 3.25 14.5 Z'
const BULB = 'M14.5 15 A2.5 2.5 0 1 1 9.5 15 Z'
const H = { paths: [{ d: CANOPY, plate: 'A' }, { d: 'M12 2.5 V7.25', plate: 'A' }], fills: [CANOPY], cutouts: [] }
const G = { paths: [{ d: DOME, plate: 'K' }], fills: [DOME], cutouts: ['M6 12.75 C6.5 10.5 8.25 9 10.5 8.75'] }
const B = { paths: [{ d: BULB, plate: 'A' }], fills: [BULB], cutouts: [] }
const R = { paths: [{ d: 'M12 19.75 V22 M7.75 17.75 L6 19.5 M16.25 17.75 L18 19.5', plate: 'A' }], fills: [], cutouts: [] }

export default function render(icon) {
  return [...retag(build(prep(icon.name + ':hang', H)), 'wm-k'), ...retag(build(prep(icon.name + ':bulb', B)), 'wm-a'), ...retag(build(prep(icon.name, G)), 'wm-k'), ...retag(build(prep(icon.name + ':rays', R)), 'wm-deco')]
}
