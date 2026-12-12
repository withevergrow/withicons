// forge/hand/luxe/server-crash.mjs — two clean sapphire enamel server units with engraved status lamps and a gold drive bar, the
// lower one cut short by a single bold ruby lightning bolt at the lower right (the generated bars were ragged and hid the bolt).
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

TUNE['server-crash'] = { wa: 1.2, aFront: true }

const c = (x, y, r) => 'M' + (x + r) + ' ' + y + ' A' + r + ' ' + r + ' 0 1 1 ' + (x - r) + ' ' + y + ' A' + r + ' ' + r + ' 0 1 1 ' + (x + r) + ' ' + y + ' Z'
const TOP = 'M5 2.5 H19 A2 2 0 0 1 21 4.5 V8 A2 2 0 0 1 19 10 H5 A2 2 0 0 1 3 8 V4.5 A2 2 0 0 1 5 2.5 Z'
const LOW = 'M5 13.5 H10.5 A1.5 1.5 0 0 1 12 15 V19.5 A1.5 1.5 0 0 1 10.5 21 H5 A2 2 0 0 1 3 19 V15.5 A2 2 0 0 1 5 13.5 Z'
const L1 = c(6.5, 6.25, 1), L2 = c(6.5, 17.25, 1)
const BOLT = 'M18.75 11.5 L14.5 17.5 H17.5 L15.75 22.5 L21.25 15.5 H18.25 L20.5 11.5 Z'
const G = {
  paths: [
    { d: TOP, plate: 'K' }, { d: LOW, plate: 'K' },
    { d: 'M10.5 6.25 H17', plate: 'A' },
    { d: BOLT, plate: 'S' },
  ],
  fills: [TOP, LOW, BOLT],
  cutouts: [L1, L2],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
