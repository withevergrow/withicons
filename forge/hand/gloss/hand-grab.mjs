// forge/hand/gloss/hand-grab.mjs — a glossy closed fist seen from the front: four curled fingers parted by grooves into
// knuckles along the top, a thumb wrapped across them, and a wrist cuff below, in the same vinyl as the other hands.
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
  const n = (icon && icon.name) || 'hand-grab'
  const fist = 'M4 8.25 A3.25 3.25 0 0 1 7.25 5 H16.5 A3.5 3.5 0 0 1 20 8.5 V13.5 A5.5 5.5 0 0 1 14.5 19 H9.5 A5.5 5.5 0 0 1 4 13.5 Z'
  return [
    ...draw(n, 'wm-k', {
      fills: [fist, rr(7.5, 18.25, 16.5, 22.25, 1.25)],
      cuts: ['M8 3.5 V10.25', 'M12 3.5 V10.25', 'M16 3.5 V10.25', 'M2.5 12.25 H15 A1.85 1.85 0 0 1 15 15.95 H9.5', 'M6 19.25 H18'],
    }),
  ]
}
