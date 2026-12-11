// forge/hand/gloss/cauldron.mjs — a witch's cauldron: a round belly under a separate rim, three short legs, a ring handle on each side, and two bubbles floating clear above (wm-s).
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

const RIM = rr(3.5, 8, 17, 2.75, 1.375)
const BELLY = 'M5.25 12 H18.75 C20.25 13.25 20.75 14.75 20.75 16 C20.75 19.25 16.75 21 12 21 C7.25 21 3.25 19.25 3.25 16 C3.25 14.75 3.75 13.25 5.25 12 Z'
const LEGS = [rr(5.5, 19, 2.5, 3.25, 1.1), rr(10.75, 20, 2.5, 2.5, 1.1), rr(16, 19, 2.5, 3.25, 1.1)]
const RINGS = [circ(2.75, 15, 1.9) + circ(2.75, 15, 0.8), circ(21.25, 15, 1.9) + circ(21.25, 15, 0.8)]
const BUBBLES = [circ(9.5, 4.75, 1.4), circ(14.25, 3, 1.9)]
export default function render(icon) {
  const name = (icon && icon.name) || 'cauldron'
  return [...draw(name, 'wm-k', [], [RIM, BELLY, ...LEGS, ...RINGS], []), ...draw(name, 'wm-s', [], BUBBLES, [])]
}
