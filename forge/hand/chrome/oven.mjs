// forge/hand/chrome/oven.mjs — an oven in chrome: a tall rounded body with a control strip of three gunmetal knobs over a groove, and a big gunmetal glass door window with one shelf line across it. The generated oven had a shapeless pink blob in the window and a cramped strip, too busy for 24px. Same model and paint as the generator (_chrome-core.mjs).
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

// the body is a fill with no tube round it; a K loop inside claims it for the chrome
const BODY = rr(3.4, 2.4, 20.6, 21.4, 2.4)
const WINDOW = rr(6.4, 9.6, 17.6, 18.4, 1.4)
const KNOBS = [7.6, 12, 16.4].map(x => `M${x} 5.2L${x} 5.2`)
const CUTS = ['M5.4 7.6H18.6', 'M8.2 15.4H15.8']

export default function render(icon) {
  const name = (icon && icon.name) || 'oven'
  const Ls = layers(model(skeleton(name, [
    { d: BODY, plate: 'K', fill: true, line: false },
    { d: rr(4.8, 3.8, 19.2, 20, 1.2), plate: 'K' },
    { d: WINDOW, plate: 'A', fill: true, line: false },
    { d: rr(7.6, 10.8, 16.4, 17.2, 0.6), plate: 'A' },
    ...KNOBS.map(d => ({ d, plate: 'A' })),
  ], CUTS)))
  return emit(Ls, name, 0)
}
