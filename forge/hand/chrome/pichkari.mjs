// forge/hand/chrome/pichkari.mjs — a Holi pichkari lying level: a fat chrome barrel with a finger-grip flange, a gunmetal plunger rod with a T handle out of the back, a short nozzle at the front and a burst of three pink enamel jets fanning out ahead. The generated one was a thin tilted tube that dissolved at 24px. Same model and paint as the generator (_chrome-core.mjs).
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
const CY = 13.5
// (the chrome tube adds 1.27 round each outline: these are the shapes before it)
const BARREL = rr(7.7, CY - 1.8, 14.3, CY + 1.8, 0.4)
const FLANGE = `M6.2 ${CY - 3.6}V${CY + 3.6}`
const NOZZLE = `M14.6 ${CY}H17.8`
const ROD = `M2.8 ${CY}H5.6`
const HANDLE = `M2.4 ${CY - 3}V${CY + 3}`
// the spray: three pink jets fanning out ahead of the nozzle
const JETS = [`M19.4 ${CY - 3.2}L21.4 ${CY - 6}`, `M20.2 ${CY}H22.6`, `M19.4 ${CY + 3.2}L21.4 ${CY + 6}`]

export default function render(icon) {
  const name = (icon && icon.name) || 'pichkari'
  const Ls = layers(model(skeleton(name, [
    { d: BARREL, plate: 'K', fill: true },
    { d: FLANGE, plate: 'K' },
    { d: NOZZLE, plate: 'K' },
    { d: ROD, plate: 'A' }, { d: HANDLE, plate: 'A' },
    ...JETS.map(d => ({ d, plate: 'S' })),
  ])))
  return emit(Ls, name, 0)
}
