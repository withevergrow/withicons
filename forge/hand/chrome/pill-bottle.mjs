// forge/hand/chrome/pill-bottle.mjs — a pill bottle in chrome: a wider gunmetal screw cap, a chrome bottle that steps in at the neck and swells to its shoulders, and a pink enamel label with a plus cut into it. The generated bottle was a stack of bands with no cap or label and read as a battery or coins. Same model and paint as the generator (_chrome-core.mjs).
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

// cap and bottle are fills with no tube round them; a loop inside each claims it for its metal
const CAP = rr(5, 1.8, 19, 6.4, 1.1)
const BOTTLE = 'M8.4 7H15.6L16.6 9Q17.8 9.8 17.8 11.2V19.6Q17.8 21.8 15.6 21.8H8.4Q6.2 21.8 6.2 19.6V11.2Q6.2 9.8 7.4 9Z'
// the label: a jewel plate (its enamel tube adds about 1.1 round it), with a plus cut into it
const LABEL = rr(9.4, 13, 14.6, 17.8, 0.6)
const PLUS = 'M12 13.9V16.9M10.5 15.4H13.5'

export default function render(icon) {
  const name = (icon && icon.name) || 'pill-bottle'
  const Ls = layers(model(skeleton(name, [
    { d: CAP, plate: 'A', fill: true, line: false },
    { d: rr(6.2, 3, 17.8, 5.2, 0.6), plate: 'A' },
    { d: BOTTLE, plate: 'K', fill: true, line: false },
    { d: rr(7.6, 10.6, 16.4, 20.4, 1), plate: 'K' },
    { d: LABEL, plate: 'S' },
    { d: PLUS, plate: 'S' },
  ])))
  return emit(Ls, name, 0)
}
