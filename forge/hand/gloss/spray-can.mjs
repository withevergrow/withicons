// forge/hand/gloss/spray-can.mjs — a glossy spray can: a tall cylinder split by a white label band, a separate cap, an
// actuator with its spout turned right, and a cloud of spray dots (wm-s) leaving the spout.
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

export default function render(icon) {
  const n = (icon && icon.name) || 'spray-can'
  return [
    ...draw(n, 'wm-k', {
      fills: [rr(4.5, 9.5, 14.5, 21.75, 2), rr(5.75, 6, 13.25, 8.5, 1), 'M7.75 6.5 V3.25 A1 1 0 0 1 8.75 2.25 H12.5 A1 1 0 0 1 13.5 3.25 V3.5 A1 1 0 0 1 12.5 4.5 H11 V6.5 Z'],
      cuts: ['M3 12.25 H16 V13.25 H3 Z', 'M3 18.25 H16 V19.25 H3 Z'],
    }),
    ...draw(n, 'wm-s', { fills: [circ(16.25, 3.4, 0.95), circ(19, 1.9, 0.95), circ(19, 5, 0.95), circ(21.75, 3.4, 0.95), circ(21.75, 6.75, 0.95), circ(17.5, 7.75, 0.95)] }),
  ]
}
