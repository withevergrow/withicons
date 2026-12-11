// forge/hand/chrome/wheat.mjs — an ear of wheat in chrome: a slim gunmetal stalk carrying three pairs of plump chrome grain ovals that rake upward, each grain a piece of its own standing clear of its neighbours, and one upright grain at the top. The generated ear packed its grains into a muddy stack that read as a fern or a fish skeleton. Same model and paint as the generator (_chrome-core.mjs).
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

// grains are short chrome capsules (the chrome tube rounds a short bar into an oval); each pair leaves the stalk at
// LEAN degrees from upright, its inner end just touching the stalk so every grain stays a piece of its own
const LEAN = 50, IN = 2.6, OUT = 4.4
const t = LEAN * Math.PI / 180, sx = Math.sin(t), sy = Math.cos(t)
const bar = (y, s) => `M${r2(12 + s * sx * IN)} ${r2(y - sy * IN)}L${r2(12 + s * sx * OUT)} ${r2(y - sy * OUT)}`
const GRAINS = ['M12 2.9V5.1']
for (const y of [9.6, 14, 18.4]) for (const s of [1, -1]) GRAINS.push(bar(y, s))
const STALK = 'M12 22.6V6.4'

export default function render(icon) {
  const name = (icon && icon.name) || 'wheat'
  const Ls = layers(model(skeleton(name, [
    { d: STALK, plate: 'A' },
    ...GRAINS.map(d => ({ d, plate: 'K' })),
  ])))
  return emit(Ls, name, 0)
}
