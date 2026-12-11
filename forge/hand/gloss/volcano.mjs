// forge/hand/gloss/volcano.mjs — a glossy volcano: a broad cone with a notched crater, a lava cap whose drips run down the
// flanks as white knockouts, and three chunky ash blobs (wm-a) rising from the crater.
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
  const n = (icon && icon.name) || 'volcano'
  const cone = 'M1.75 20.5 L8.4 9.6 Q8.75 9 9.45 9 H10.25 L12 11 L13.75 9 H14.55 Q15.25 9 15.6 9.6 L22.25 20.5 Q22.6 21.5 21.5 21.5 H2.5 Q1.4 21.5 1.75 20.5 Z'
  // the lava line: a knock-out band under the crater cap with two round-ended drips hanging from it
  const lava = 'M3 12.55 H21 V13.85 H15.45 V15.85 A1 1 0 0 1 13.45 15.85 V13.85 H10.25 V17.35 A1 1 0 0 1 8.25 17.35 V13.85 H3 Z'
  return [
    ...draw(n, 'wm-k', { fills: [cone], cuts: [lava] }),
    ...draw(n, 'wm-a', { fills: [circ(8.5, 5.25, 1.75), circ(12.75, 3.25, 2), circ(16.5, 6.25, 1.4)] }),
  ]
}
