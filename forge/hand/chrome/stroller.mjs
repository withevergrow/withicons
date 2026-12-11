// forge/hand/chrome/stroller.mjs — a pram in chrome: one bold rounded basket body, a solid gunmetal hood canopy raised over its back half, a push handle rising from the front, and two clear round wheels with gunmetal hubs standing apart below. The generated one had thin overlapping parts and pill-like wheels. Same model and paint as the generator (_chrome-core.mjs).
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

// the basket: flat top, deep rounded belly (filled, no tube round it)
const BODY = 'M2.6 10.2H18.2C18.2 14.4 15 16.6 10.4 16.6C5.8 16.6 2.6 14.4 2.6 10.2Z'
// the hood: a quarter dome over the back of the basket (the gunmetal tube adds 1.12 round it)
const HOOD = 'M4 9.6A6 6 0 0 1 10 3.6V9.6Z'
const HANDLE = 'M17.6 10.6L19.4 5H21.6'
const WHEELS = [[6.4, 19.8], [14.4, 19.8]]

export default function render(icon) {
  const name = (icon && icon.name) || 'stroller'
  const Ls = layers(model(skeleton(name, [
    { d: BODY, plate: 'K', fill: true, line: false },
    { d: HANDLE, plate: 'K' },
    { d: HOOD, plate: 'A', fill: true },
    ...WHEELS.map(([x, y]) => ({ d: disc(x, y, 1.6), plate: 'K' })),
  ])))
  return emit(Ls, name, 0)
}
