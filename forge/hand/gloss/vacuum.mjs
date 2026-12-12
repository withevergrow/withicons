// forge/hand/gloss/vacuum.mjs — a glossy upright stick vacuum: a wide floor head on the ground (with a carved brush
// slot), a long tube leaning up to the right with a dust-bin pod on it, and a D-shaped handle grip at the top (wm-a).
// The generated canister drawing was a dome with a thin pipe and read as a boat.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets, roundStrokeSet } from '../../kernel/bool.mjs'
import gloss from '../../styles/gloss.mjs'

// ---- a skeleton for the gloss renderer (same vinyl modelling and light as the generated icons) ----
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
const f2 = v => String(Math.round(v * 100) / 100)
const poly = pts => 'M' + pts.map(p => f2(p[0]) + ' ' + f2(p[1])).join('L') + 'Z'
const circ = (cx, cy, r) => `M${f2(cx + r)} ${f2(cy)}A${r} ${r} 0 1 1 ${f2(cx - r)} ${f2(cy)}A${r} ${r} 0 1 1 ${f2(cx + r)} ${f2(cy)}Z`
const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
// a round-ended bar a -> b of width w, as a closed outline
const bar = (a, b, w) => {
  const h = w / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * h, ny = (b[0] - a[0]) / l * h
  return `M${f2(a[0] + nx)} ${f2(a[1] + ny)}L${f2(b[0] + nx)} ${f2(b[1] + ny)}A${h} ${h} 0 0 0 ${f2(b[0] - nx)} ${f2(b[1] - ny)}L${f2(a[0] - nx)} ${f2(a[1] - ny)}A${h} ${h} 0 0 0 ${f2(a[0] + nx)} ${f2(a[1] + ny)}Z`
}
// round-capped polylines of width w, as one ready region set
const strokes = (list, w) => ({ set: unionSets(list.map(pts => roundStrokeSet(pts, w))) })
const draw = (name, cls, paths, fills, cuts) => gloss.render(prep(name, paths, fills, cuts)).map(([t, a]) => [t, { ...a, class: cls || a.class || 'wm-k' }])
// ------------------------------------------------------------------------------------------------------------

// floor head on the ground, a fat dust bag leaning up out of it, a tube up to a cross grip (all but the head: wm-a)
const HEAD = rr(2.25, 17, 14, 4.5, 2.25)
const BAG = bar([8.5, 14], [12.5, 8], 5.5)
const TUBE = [[12.5, 8], [15.5, 3]]
const GRIP = [[13.75, 2], [17.5, 4.15]]
export default function render(icon) {
  const name = (icon && icon.name) || 'vacuum'
  return [
    ...draw(name, 'wm-a', [], [BAG, strokes([TUBE], 2), strokes([GRIP], 2.25)], ['M10.1 11.5 L11.6 8.85']),
    ...draw(name, 'wm-k', [], [HEAD], ['M10.5 19.25 H13.75']),
  ]
}
