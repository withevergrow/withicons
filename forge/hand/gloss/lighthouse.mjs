// forge/hand/gloss/lighthouse.mjs — a glossy lighthouse: a tapered tower with a white band, a gallery deck, a lamp room
// with a lit window knockout under a pointed roof, and short light wedges (wm-s) beaming from both sides of the lamp.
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
  const n = (icon && icon.name) || 'lighthouse'
  return [
    ...draw(n, 'wm-k', {
      fills: ['M9.25 11.25 H14.75 L16.75 20.25 H7.25 Z', rr(3.75, 20, 20.25, 22, 1), rr(7.25, 9.5, 16.75, 11.4, 0.9), rr(9.25, 4.5, 14.75, 9.75, 0.6), 'M8.5 4.75 L12 1.5 L15.5 4.75 Z'],
      cuts: ['M8.6 14.25 H15.4 L15.75 15.9 H8.25 Z', rr(10.6, 5.75, 13.4, 8.25, 0.6)],
    }),
    ...draw(n, 'wm-s', { fills: ['M7.5 6.1 L2 3.75 V9.25 L7.5 7.4 Z', 'M16.5 6.1 L22 3.75 V9.25 L16.5 7.4 Z'] }),
  ]
}
