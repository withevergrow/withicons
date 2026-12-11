// forge/hand/chrome/feather.mjs — a full-size chrome feather on the rising diagonal: a broad, gently bowed vane tapering at both ends, a shaft groove up its middle, a V notch in each edge, and a gunmetal quill running out below. The generated feather was a small thin leaf with a slash. Same model and paint as the generator (_chrome-core.mjs); drawn in feather space (u along the shaft, v across) and bent onto the diagonal.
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

// feather space: u from the quill end (4, 20) toward the tip (20.25, 3.75); v across, positive to the lower right.
// A soft bow (BEND at mid-length) curves the whole feather like a real quill.
const B = [4, 20], LEN = 22.98, BEND = 1.6
const P = (u, v) => { const w = v - BEND * (u * (LEN - u)) / (LEN * LEN / 4); return `${r2(B[0] + (u + w) * Math.SQRT1_2)} ${r2(B[1] + (w - u) * Math.SQRT1_2)}` }
// a curve through feather space, sampled into short lines (so the bend follows it)
function run(pts, close) {
  const o = []
  for (let k = 0; k < pts.length - 1; k++) {
    const [a, b] = [pts[k], pts[k + 1]]
    for (let t = 0; t < 1; t += 0.25) o.push(P(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
  }
  o.push(P(...pts[pts.length - 1]))
  return 'M' + o.join('L') + (close ? 'Z' : '')
}
// the vane outline, laid as a fill with no tube round it, so its taper and notches stay crisp: slim at the quill,
// broadest past the middle, a soft point at the tip, one V notch raking toward the tip on each edge
const VANE = run([
  [4.6, 0], [5.6, -1.9], [7.4, -3.5], [9.6, -4.5], [11.6, -4.9], [13.2, -2.5], [13.6, -4.9], [16, -4.4], [18.4, -3.3],
  [20.4, -1.9], [21.8, -0.6], [22.4, 0.3],
  [21, 1.4], [19.2, 2.6], [17.8, 3.3], [16.6, 1.6], [16.2, 3.7], [14, 4.2], [11.4, 4.2], [9, 3.6], [7, 2.6], [5.4, 1.4], [4.6, 0],
], true)
// the shaft: it runs up the vane's middle (deep in the fill it is cut as a groove), and out below as the gunmetal quill
const SHAFT = run([[6.4, 0], [13, 0], [19.6, 0]])
const QUILL = run([[0.8, 0], [3.4, 0], [5.6, 0]])

export default function render(icon) {
  const name = (icon && icon.name) || 'feather'
  const Ls = layers(model(skeleton(name, [
    { d: VANE, plate: 'K', fill: true, line: false },
    { d: SHAFT, plate: 'K' },
    { d: QUILL, plate: 'A' },
  ])))
  for (const L of Ls.list) if (!L.cls) L.cls = 'wm-k'
  return emit(Ls, name, 0)
}
