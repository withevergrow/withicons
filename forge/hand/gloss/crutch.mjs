// forge/hand/gloss/crutch.mjs — a glossy underarm crutch leaning on a diagonal: a curved underarm pad, two rails that meet
// in a single shaft, a hand grip across the rails and a separate rubber tip at the foot. The generated drawing was a
// thick hourglass that read as a trophy.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import gloss from '../../styles/gloss.mjs'

// ---- the gloss kit: a skeleton (tubes, fills, cutouts) inflated and lit by the style's own renderer ----
// fills may be path data or ready region sets ({ set })
function prep(name, paths, fills = [], cutouts = []) {
  const P = paths.map((p, i) => ({ id: `p${i}`, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const F = fills.map(f => {
    if (typeof f !== 'string') return { d: '', subs: f.set.map(r => ({ pts: r, closed: true })), set: f.set }
    const subs = parsePath(f); return { d: f, subs, set: setOf(subs.map(s => s.pts)) }
  })
  const C = cutouts.map(d => ({ d, subs: parsePath(d) }))
  return {
    name, paths: P, fills: F, cutouts: C,
    lines: P.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fillSet: F.length ? unionSets(F.map(f => f.set)) : [],
  }
}
// one part: tubes (2.7u, the style's weight), fills and cutouts -> lit nodes tagged with the part's motion class
const draw = (name, cls, { paths = [], fills = [], cuts = [] }) =>
  gloss.render(prep(name, paths.map(d => ({ d, plate: 'K' })), fills, cuts)).map(([t, a]) => [t, { ...a, class: cls }])
const f2 = v => Math.round(v * 100) / 100
const rr = (x0, y0, x1, y1, r) => `M${f2(x0 + r)} ${y0}H${f2(x1 - r)}A${r} ${r} 0 0 1 ${x1} ${f2(y0 + r)}V${f2(y1 - r)}A${r} ${r} 0 0 1 ${f2(x1 - r)} ${y1}H${f2(x0 + r)}A${r} ${r} 0 0 1 ${x0} ${f2(y1 - r)}V${f2(y0 + r)}A${r} ${r} 0 0 1 ${f2(x0 + r)} ${y0}Z`
const circ = (cx, cy, r) => `M${f2(cx + r)} ${cy}A${r} ${r} 0 1 1 ${f2(cx - r)} ${cy}A${r} ${r} 0 1 1 ${f2(cx + r)} ${cy}Z`

import { roundStrokeSet } from '../../kernel/bool.mjs'
// local frame: s runs down the crutch from the pad (T) to the tip, t across it
const T = [6.25, 2.5], B = [17.75, 21.75]
const L = Math.hypot(B[0] - T[0], B[1] - T[1]), U = [(B[0] - T[0]) / L, (B[1] - T[1]) / L], W = [-U[1], U[0]]
const at = (s, t) => [f2(T[0] + U[0] * s + W[0] * t), f2(T[1] + U[1] * s + W[1] * t)]
const bar = (a, b, w) => ({ set: roundStrokeSet([at(...a), at(...b)], w) })
export default function render(icon) {
  const n = (icon && icon.name) || 'crutch'
  const pad = []; for (let i = 0; i <= 12; i++) { const t = -3.6 + 7.2 * i / 12; pad.push(at(1.2 + 0.08 * t * t, t)) }
  return [
    ...draw(n, 'wm-k', {
      paths: ['M' + pad.map(p => p.join(' ')).join('L')],
      fills: [bar([2.5, -3.05], [13, -0.9], 1.75), bar([2.5, 3.05], [13, 0.9], 1.75), bar([8, -2.3], [8, 2.3], 1.9), bar([12.5, 0], [L - 3.4, 0], 2.3), bar([L - 1.9, 0], [L - 0.6, 0], 3.3)],
    }),
  ]
}
