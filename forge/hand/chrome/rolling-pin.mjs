// forge/hand/chrome/rolling-pin.mjs — a rolling pin lying level: a fat chrome roller, a gunmetal axle showing where it runs out of both ends, and a short rounded chrome handle on each. The old drawing was a diagonal pin with a ball end that read as a bowling pin or a bone. Same model and paint as the generator (_chrome-core.mjs).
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
const CY = 12.4
// filled shapes, no tube round them
const ROLLER = rr(6.2, CY - 4.8, 17.8, CY + 4.8, 1.8)
const HANDLES = [rr(0.6, CY - 2.4, 4.8, CY + 2.4, 2.1), rr(19.2, CY - 2.4, 23.4, CY + 2.4, 2.1)]

export default function render(icon) {
  const name = (icon && icon.name) || 'rolling-pin'
  const Ls = layers(model(skeleton(name, [
    { d: ROLLER, plate: 'K', fill: true, line: false },
    ...HANDLES.map(d => ({ d, plate: 'K', fill: true, line: false })),
    // (a K loop inside each filled piece claims it for the chrome)
    { d: rr(7.6, CY - 3.4, 16.4, CY + 3.4, 1), plate: 'K' },
    ...[2.8, 21.2].map(x => ({ d: disc(x, CY, 0.4), plate: 'K' })),
    { d: `M5 ${CY}H6.2`, plate: 'A' }, { d: `M17.8 ${CY}H19`, plate: 'A' },
  ])))
  return emit(Ls, name, 0)
}
