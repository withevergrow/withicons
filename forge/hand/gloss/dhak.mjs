// forge/hand/gloss/dhak.mjs — a dhak: a big barrel drum on its side with a carved drum head and a rope zigzag across its body, and two drumsticks crossed above it (wm-a).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import gloss from '../../styles/gloss.mjs'

// ---- a skeleton for the gloss renderer (same vinyl modelling and light as the generated icons) ----
function prep(name, paths, fills = [], cutouts = []) {
  const P = paths.map((p, i) => ({ id: `p${i}`, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const F = fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(s => s.pts)) } })
  const C = cutouts.map(d => ({ d, subs: parsePath(d) }))
  return {
    name, paths: P, fills: F, cutouts: C,
    lines: P.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fillSet: F.length ? unionSets(F.map(f => f.set)) : [],
  }
}
const f2 = v => String(Math.round(v * 100) / 100)
const poly = pts => 'M' + pts.map(p => f2(p[0]) + ' ' + f2(p[1])).join('L') + 'Z'
const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
const circ = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
const ell = (cx, cy, rx, ry) => `M${cx + rx} ${cy}A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}A${rx} ${ry} 0 1 1 ${cx + rx} ${cy}Z`
// a round-ended bar a -> b of width w, as a closed outline
const bar = (a, b, w) => {
  const h = w / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * h, ny = (b[0] - a[0]) / l * h
  return `M${f2(a[0] + nx)} ${f2(a[1] + ny)}L${f2(b[0] + nx)} ${f2(b[1] + ny)}A${h} ${h} 0 0 0 ${f2(b[0] - nx)} ${f2(b[1] - ny)}L${f2(a[0] - nx)} ${f2(a[1] - ny)}A${h} ${h} 0 0 0 ${f2(a[0] + nx)} ${f2(a[1] + ny)}Z`
}
const draw = (name, cls, paths, fills, cuts) => gloss.render(prep(name, paths, fills, cuts)).map(([t, a]) => [t, { ...a, class: cls || a.class || 'wm-k' }])

const BARREL = 'M5 11.5 H19 C21.5 11.5 22 14 22 16.5 C22 19 21.5 21.5 19 21.5 H5 C2.5 21.5 2 19 2 16.5 C2 14 2.5 11.5 5 11.5 Z'
const HEAD = ell(4.75, 16.5, 1, 3.25)
// the rope: a thin carved zigzag between two thin carved hoops
const Z = [[7.75, 13], [9.75, 20], [11.25, 13]]
const Z2 = [[12.75, 13], [14.25, 20], [16.25, 13]]
const ROPE = [Z, Z2].flatMap(z => z.slice(1).map((p, i) => bar(z[i], p, 0.9)))
const HOOPS = [bar([6.5, 12.6], [6.5, 20.4], 0.9), bar([18.25, 12.6], [18.25, 20.4], 0.9)]
const STICKS = [bar([4.5, 2.5], [17, 9.5], 1.75), bar([19.5, 2.5], [7, 9.5], 1.75), circ(4.25, 2.5, 1.35), circ(19.75, 2.5, 1.35)]
export default function render(icon) {
  const name = (icon && icon.name) || 'dhak'
  return [...draw(name, 'wm-k', [], [BARREL], [HEAD, ...ROPE, ...HOOPS]), ...draw(name, 'wm-a', [], STICKS, [])]
}
