// forge/hand/chrome/webhook.mjs — the webhook mark in chrome: three polished chrome node discs, each the start of a gunmetal arm
// that runs to the next node and hooks round its outside, so the three hooks chase each other round the middle. The
// generated one fused nodes and arms into one fat chrome tube that read as a pretzel; here the nodes are chrome and the
// arms a slimmer second metal, so each node and each hook stays readable. Same model and paint as the generator
// (_chrome-core.mjs).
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
const ARMS = [
  'M12 7.5L13.95 10.88A3.75 3.75 0 0 0 17.2 12.75A3.75 3.75 0 0 1 20.95 16.5A3.75 3.75 0 0 1 17.2 20.25',
  'M17.2 16.5L13.3 16.5A3.75 3.75 0 0 0 10.05 18.38A3.75 3.75 0 0 1 4.93 19.75A3.75 3.75 0 0 1 3.56 14.63',
  'M6.8 16.5L8.75 13.13A3.75 3.75 0 0 0 8.75 9.38A3.75 3.75 0 0 1 10.13 4.25A3.75 3.75 0 0 1 15.25 5.63',
]
const NODES = [[12, 7.5], [17.2, 16.5], [6.8, 16.5]]
// (each node is a filled disc; a tiny loop at its centre claims it for the chrome)
export default function render(icon) {
  const name = (icon && icon.name) || 'webhook'
  const Ls = layers(model(skeleton(name, [
    ...ARMS.map(d => ({ d, plate: 'A' })),
    ...NODES.map(([x, y]) => ({ d: disc(x, y, 2), plate: 'K', fill: true, line: false })),
    ...NODES.map(([x, y]) => ({ d: disc(x, y, 0.3), plate: 'K' })),
  ])))
  return emit(Ls, name, 0)
}
