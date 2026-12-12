// forge/hand/gloss/cassette-tape.mjs — a glossy cassette: a wide shell with two big reel openings joined by the tape window,
// a toothed sprocket hub (wm-a) in each reel, a label groove across the top and the tape-head trapezoid at the bottom edge.
// The generated drawing had two small eyes and a trapezoid mouth and read as a face.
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

import { setD, circle, rect } from '../../kernel/geom.mjs'
// a reel sprocket: six teeth round a small spindle hole (drawn flat: at this size the gloss closing would fill its hole)
const hub = (cx, cy) => {
  const P = []
  for (let i = 0; i < 24; i++) { const a = (i * 15 - 90 + 7.5) * Math.PI / 180, r = (i % 4 < 2) ? 1.9 : 1.25; P.push(`${f2(cx + Math.cos(a) * r)} ${f2(cy + Math.sin(a) * r)}`) }
  return 'M' + P.join('L') + 'Z' + circ(cx, cy, 0.55)
}
// the two reel openings and the tape slot between them, as one outline (overlapping cut-outs would cancel out)
const WINDOW = setD(unionSets([setOf([circle(7.75, 11.75, 3.1)]), setOf([circle(16.25, 11.75, 3.1)]), setOf([rect(7.75, 10.5, 16.25, 13)])]))
export default function render(icon) {
  const n = (icon && icon.name) || 'cassette-tape'
  return [
    ...draw(n, 'wm-k', {
      fills: [rr(1.5, 3.75, 22.5, 20.25, 2.5)],
      cuts: [WINDOW, 'M4 6.75 H20', 'M7.25 20.5 L8.75 17.25 H15.25 L16.75 20.5'],
    }),
    ['path', { d: hub(7.75, 11.75) + hub(16.25, 11.75), 'fill-rule': 'evenodd', class: 'wm-a' }],
  ]
}
