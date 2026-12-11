// forge/hand/chrome/regex.mjs — regex ".*": a bold six-arm chrome asterisk with a big gunmetal dot tucked against its lower-left on one baseline, so the pair reads as one token rather than a stray bullet. Same model and paint as the generator (_chrome-core.mjs).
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

// asterisk centred at (14.75, 11), arm reach 5.75, three bars through the centre
const AX = 14.75, AY = 11, R = 5.75
const bar = a => { const c = Math.cos(a * Math.PI / 180) * R, s = Math.sin(a * Math.PI / 180) * R; return `M${r2(AX - c)} ${r2(AY - s)}L${r2(AX + c)} ${r2(AY + s)}` }
const STAR = [90, 30, -30].map(bar).join('')
const DOT = disc(5.75, 17.75, 1.8)

export default function render(icon) {
  const name = (icon && icon.name) || 'regex'
  const Ls = layers(model(skeleton(name, [
    { d: STAR, plate: 'K' },
    { d: DOT, plate: 'A', fill: true },
  ])))
  return emit(Ls, name, 0)
}
