// forge/hand/gloss/loader-pinwheel.mjs — three glossy curved pinwheel blades swirling round a free centre hub, each
// blade parted from the next by a clear carved gap; the generated drawing was a full disc with three thin grooves
// and read as a button or a logo.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets, roundStrokeSet, differenceSets } from '../../kernel/bool.mjs'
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

const C = [12, 12], R = 10
const rad = a => a * Math.PI / 180
// a swirl edge: the half circle of diameter R from the centre out to the rim at angle a
const edge = a => {
  const m = [C[0] + R / 2 * Math.cos(rad(a)), C[1] + R / 2 * Math.sin(rad(a))], pts = []
  for (let i = 0; i <= 36; i++) { const g = rad(a + 180 - 180 * i / 36); pts.push([m[0] + R / 2 * Math.cos(g), m[1] + R / 2 * Math.sin(g)]) }
  return pts
}
const rim = (a0, a1) => Array.from({ length: 21 }, (_, i) => [C[0] + R * Math.cos(rad(a0 + (a1 - a0) * i / 20)), C[1] + R * Math.sin(rad(a0 + (a1 - a0) * i / 20))])
// blade: between two swirl edges SPAN degrees apart, closed by the rim; the rest of each third is open white
const SPAN = 80
const blade = a => [...edge(a), ...rim(a, a + SPAN).slice(1), ...edge(a + SPAN).reverse().slice(1, -1)]
const ANG = [-105, 15, 135]
const ring = (r, n = 48) => Array.from({ length: n }, (_, i) => [C[0] + r * Math.cos(2 * Math.PI * i / n), C[1] + r * Math.sin(2 * Math.PI * i / n)])
export default function render(icon) {
  const name = (icon && icon.name) || 'loader-pinwheel'
  // three blades, each parted from the free hub by a 1.25u ring of white
  const blades = differenceSets(setOf(ANG.map(blade)), setOf([ring(3)]))
  return [
    ...draw(name, 'wm-k', [], [{ set: blades }], []),
    ...draw(name, 'wm-k', [], [circ(12, 12, 1.75)], []),
  ]
}
