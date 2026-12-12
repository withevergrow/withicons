// forge/hand/gloss/bug-off.mjs — the gloss beetle (domed head, split shell, six slim legs clear of one another, curling antennae) struck through by one slash (wm-s) with a carved moat on both sides.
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

const SHELL = ell(12, 15, 6.25, 6)
const HEAD = 'M9.19 7.6A0.7 0.7 0 0 1 8.51 6.73A3.6 3.6 0 0 1 15.49 6.73A0.7 0.7 0 0 1 14.81 7.6Z'
const LEGS = [
  [[6.6, 12], [3.1, 10]], [[6.6, 15.3], [2.6, 15.6]], [[8.4, 19], [5.1, 21.2]],
  [[17.4, 12], [20.9, 10]], [[17.4, 15.3], [21.4, 15.6]], [[15.6, 19], [18.9, 21.2]],
].map(([a, b]) => bar(a, b, 2.3))
const ANTENNAE = [bar([10.75, 5], [8.25, 2.25], 1.6), bar([13.25, 5], [15.75, 2.25], 1.6)]
const SLOT = rr(11.2, 12.75, 1.6, 10, 0.8)
const SLASH = [{ d: 'M3 3 L21 21', plate: 'S' }]
const MOAT = bar([1.5, 1.5], [22.5, 22.5], 4.5)
export default function render(icon) {
  const name = (icon && icon.name) || 'bug-off'
  return [...draw(name, 'wm-k', [], [SHELL, HEAD, ...LEGS, ...ANTENNAE], [SLOT, MOAT]), ...draw(name, 'wm-s', SLASH, [], [])]
}
