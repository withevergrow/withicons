// forge/hand/chrome/ring-box.mjs — an open ring box seen from the front: the lid stands open behind as a chrome panel, the chrome base sits below a dark hinge gap with the ring slot grooved across it, and a gunmetal ring stands in the slot carrying a small pink enamel gem. The old drawing showed a big gem on a ring over a flat base and read as a trophy. Same model and paint as the generator (_chrome-core.mjs).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { model, layers, emit } from '../../styles/_chrome-core.mjs'

// a skeleton in the shape model() expects. A part is { d, plate, fill, line }: line false = a fill with no stroke of its own
function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.line !== false).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = parsePath(p.d); return { d: p.d, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const r2 = v => Math.round(v * 100) / 100
const disc = (cx, cy, r) => `M${r2(cx + r)} ${r2(cy)}A${r} ${r} 0 1 1 ${r2(cx - r)} ${r2(cy)}A${r} ${r} 0 1 1 ${r2(cx + r)} ${r2(cy)}Z`
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

// lid and base are fills with no tube round them; a K loop inside each claims it for the chrome
const LID = rr(4, 4.4, 20, 12.2, 1.6)
const BASE = rr(2.8, 13.6, 21.2, 21.2, 1.8)
// the ring slot across the base
const CUTS = ['M7.4 16.8H16.6']
const RING = disc(12, 11.9, 3.3)
const GEM = 'M11.2 5.4H12.8L13.4 6L12 7.2L10.6 6Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'ring-box'
  const Ls = layers(model(skeleton(name, [
    { d: LID, plate: 'K', fill: true, line: false },
    { d: BASE, plate: 'K', fill: true, line: false },
    { d: rr(5.6, 5.8, 18.4, 10.8, 0.8), plate: 'K' },
    { d: rr(4.4, 15.2, 19.6, 19.6, 0.8), plate: 'K' },
    { d: RING, plate: 'A' },
    { d: GEM, plate: 'S', fill: true },
  ], CUTS)))
  return emit(Ls, name, 0)
}
