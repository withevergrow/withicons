// forge/hand/gloss/hand-metal.mjs — a glossy "rock on" hand: index and pinky raised and splayed into horns, the middle and
// ring fingers folded into a knuckle row between them, a thumb laid across them, on a broad rounded palm and wrist.
// The generated drawing was a U-shaped lump with no readable fingers or thumb.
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
const finger = (a, b, w) => ({ set: roundStrokeSet([a, b], w) })
export default function render(icon) {
  const n = (icon && icon.name) || 'hand-metal'
  return [
    ...draw(n, 'wm-k', {
      fills: [finger([8, 12], [6.25, 3.5], 3.4), finger([16.5, 12], [18, 5.25], 3.1), rr(5.75, 10, 18.75, 20.25, 3), rr(8, 18, 16.5, 22.25, 1.25), circ(11.1, 10.6, 1.6), circ(13.9, 10.6, 1.6)],
      cuts: ['M9.65 9 V12.5', 'M12.5 9.5 V11.75', 'M15.25 9 V12.5', 'M4.25 13.75 H12.75 A1.6 1.6 0 0 1 12.75 16.95 H8.75'],
    }),
  ]
}
