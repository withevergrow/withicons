// forge/hand/chrome/rakhi.mjs — a rakhi as a round chrome flower medallion: eight scalloped petals round a pink enamel jewel, with a gunmetal thread loop out of each side like the loops of a bow. The generated rakhi was a dark knotty blob with loose strings. Same model and paint as the generator (_chrome-core.mjs).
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

// the medallion: a centre disc and eight round petals on a ring, all filled (no tube round them), so the scallops stay deep
const CX = 12, CY = 11.5
const PETALS = Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4; return disc(r2(CX + 4.5 * Math.cos(a)), r2(CY + 4.5 * Math.sin(a)), 2.1) })
const JEWEL = disc(CX, CY, 1.4)
// the ties: a teardrop thread loop out of each side, like the loops of a bow
const LOOPS = [
  `M6.4 ${CY}C4.4 ${CY - 3.4} 1.4 ${CY - 2.8} 1.4 ${CY}C1.4 ${CY + 2.8} 4.4 ${CY + 3.4} 6.4 ${CY}Z`,
  `M17.6 ${CY}C19.6 ${CY - 3.4} 22.6 ${CY - 2.8} 22.6 ${CY}C22.6 ${CY + 2.8} 19.6 ${CY + 3.4} 17.6 ${CY}Z`,
]

export default function render(icon) {
  const name = (icon && icon.name) || 'rakhi'
  const Ls = layers(model(skeleton(name, [
    { d: disc(CX, CY, 4.6), plate: 'K', fill: true, line: false },
    ...PETALS.map(d => ({ d, plate: 'K', fill: true, line: false })),
    { d: disc(CX, CY, 4), plate: 'K' },
    { d: JEWEL, plate: 'S', fill: true },
    ...LOOPS.map(d => ({ d, plate: 'A' })),
  ])))
  return emit(Ls, name, 0)
}
