// forge/hand/gloss/bamboo.mjs — two bamboo culms of glossy segments parted by thin node gaps (the nodes flare a touch), each throwing one slim leaf off a node.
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

// a culm: segments between node gaps, each segment flaring slightly at its ends like a real culm
const seg = (x, w, a, b) => {
  const e = 0.35, r = 0.6
  return `M${x - e + r} ${a}H${x + w + e - r}Q${x + w + e} ${a} ${x + w + e} ${a + r}L${x + w} ${a + 1.5}V${b - 1.5}L${x + w + e} ${b - r}Q${x + w + e} ${b} ${x + w + e - r} ${b}H${x - e + r}Q${x - e} ${b} ${x - e} ${b - r}L${x} ${b - 1.5}V${a + 1.5}L${x - e} ${a + r}Q${x - e} ${a} ${x - e + r} ${a}Z`
}
const culm = (x, w, ys) => ys.map(([a, b]) => seg(x, w, a, b))
const GAP = 0.7
const LEFT = culm(4, 3.5, [[2, 7.75 - GAP / 2], [7.75 + GAP / 2, 14.25 - GAP / 2], [14.25 + GAP / 2, 22]])
const RIGHT = culm(11, 3.5, [[7, 12.25 - GAP / 2], [12.25 + GAP / 2, 17.25 - GAP / 2], [17.25 + GAP / 2, 22]])
// slim leaves: a lens between two quadratic edges
const leaf = (a, b, bend) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l
  return `M${a[0]} ${a[1]}Q${f2(mx + nx * bend)} ${f2(my + ny * bend)} ${b[0]} ${b[1]}Q${f2(mx - nx * bend * 0.8)} ${f2(my - ny * bend * 0.8)} ${a[0]} ${a[1]}Z`
}
const LEAVES = [leaf([8, 7.25], [14.5, 2], 2.75), leaf([15, 11.75], [21.75, 7.75], 2.75)]
export default function render(icon) {
  return draw((icon && icon.name) || 'bamboo', 'wm-k', [], [...LEFT, ...RIGHT, ...LEAVES], [])
}
