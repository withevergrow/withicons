// forge/hand/gloss/bot-off.mjs — the gloss bot (head, antenna, ears, eye cutouts) struck through by one slash (wm-s) with a carved moat on both sides.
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

const HEAD = 'M8 8 H16 A3 3 0 0 1 19 11 V17.5 A3 3 0 0 1 16 20.5 H8 A3 3 0 0 1 5 17.5 V11 A3 3 0 0 1 8 8 Z'
const PATHS = [
  { d: HEAD, plate: 'K' },
  { d: 'M12 8 V4.75', plate: 'A' },
  { d: 'M13.25 3.5 A1.25 1.25 0 1 1 10.75 3.5 A1.25 1.25 0 1 1 13.25 3.5 Z', plate: 'A' },
  { d: 'M2 12.5 V16', plate: 'A' },
  { d: 'M22 12.5 V16', plate: 'A' },
]
const EYES = ['M8.5 13 A1 1 0 0 1 10.5 13 V15 A1 1 0 0 1 8.5 15 Z', 'M13.5 13 A1 1 0 0 1 15.5 13 V15 A1 1 0 0 1 13.5 15 Z']
// the slash (the style's 2.7u tube) and its moat: a band 0.9u wider than the slash on each side
const SLASH = [{ d: 'M3 3 L21 21', plate: 'S' }]
const MOAT = bar([1.5, 1.5], [22.5, 22.5], 4.5)
export default function render(icon) {
  const name = (icon && icon.name) || 'bot-off'
  return [...draw(name, null, PATHS, [HEAD], [...EYES, MOAT]), ...draw(name, 'wm-s', SLASH, [], [])]
}
