// forge/hand/luxe/ferris-wheel.mjs — a sapphire enamel wheel rim on a sapphire A-frame stand, with four fine gold spokes, a gold hub
// and four small gold cabins hanging from the rim (the generated one crowded six spokes and lost its hub at small sizes).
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

TUNE['ferris-wheel'] = { wk: 1.9, wa: 0.9, aFront: true }

const c = (x, y, r) => 'M' + (x + r) + ' ' + y + ' A' + r + ' ' + r + ' 0 1 1 ' + (x - r) + ' ' + y + ' A' + r + ' ' + r + ' 0 1 1 ' + (x + r) + ' ' + y + ' Z'
// a cabin hangs just below its rim point
const box = (x, y) => 'M' + (x - 1) + ' ' + y + ' H' + (x + 1) + ' V' + (y + 1.75) + ' H' + (x - 1) + ' Z'
const CABS = [[6.75, 4.25], [17.25, 4.25], [6.75, 14.75], [17.25, 14.75]].map(([x, y]) => box(x, y))
const HUB = c(12, 9.5, 1.25)
const G = {
  paths: [
    { d: c(12, 9.5, 7.25), plate: 'K' },
    { d: 'M12 9.5 L7 21.25 M12 9.5 L17 21.25 M4.5 21.25 H19.5', plate: 'K' },
    { d: 'M6.75 4.25 L17.25 14.75 M17.25 4.25 L6.75 14.75', plate: 'A' },
    { d: HUB, plate: 'A' },
    ...CABS.map(d => ({ d, plate: 'A' })),
  ],
  fills: [HUB, ...CABS],
  cutouts: [],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
