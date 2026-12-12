// forge/hand/gloss/hospital-bed.mjs — a glossy hospital bed in profile: a tall headboard and rail, a pillow and mattress
// lifted clear of the rail, two castor wheels apart from the frame, and a separate cross badge (wm-s) above the foot.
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
  const n = (icon && icon.name) || 'hospital-bed'
  return [
    ...draw(n, 'wm-k', { fills: [rr(1.75, 4.75, 4.5, 17.5, 1.35), rr(1.75, 15.25, 22.25, 17.5, 1.1), rr(5.75, 10.5, 22.25, 14, 1.4), rr(5.75, 6.75, 10.75, 9.5, 1.35), circ(6.5, 20.25, 1.6), circ(18.5, 20.25, 1.6)] }),
    ...draw(n, 'wm-s', { fills: ['M15.25 2.25 A0.5 0.5 0 0 1 15.75 1.75 H17.25 A0.5 0.5 0 0 1 17.75 2.25 V4 H19.5 A0.5 0.5 0 0 1 20 4.5 V6 A0.5 0.5 0 0 1 19.5 6.5 H17.75 V8.25 A0.5 0.5 0 0 1 17.25 8.75 H15.75 A0.5 0.5 0 0 1 15.25 8.25 V6.5 H13.5 A0.5 0.5 0 0 1 13 6 V4.5 A0.5 0.5 0 0 1 13.5 4 H15.25 Z'] }),
  ]
}
