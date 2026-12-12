// forge/hand/gloss/cctv.mjs — a security camera: a clean cylinder body tilted down-left with a carved lens ring at its front, a short mount arm and a wall plate, each part clear of the next.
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

// the camera body is drawn level, then tilted 16 degrees about its mount point
const A = 16 * Math.PI / 180, C = [12.5, 9]
const rot = p => [C[0] + (p[0] - C[0]) * Math.cos(A) - (p[1] - C[1]) * Math.sin(A), C[1] + (p[0] - C[0]) * Math.sin(A) + (p[1] - C[1]) * Math.cos(A)]
const rrPts = (x0, y0, x1, y1, r) => {
  const pts = [], arc = (cx, cy, a0) => { for (let i = 0; i <= 8; i++) { const a = (a0 + 90 * i / 8) * Math.PI / 180; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]) } }
  arc(x1 - r, y0 + r, -90); arc(x1 - r, y1 - r, 0); arc(x0 + r, y1 - r, 90); arc(x0 + r, y0 + r, 180)
  return pts
}
const BODY = poly(rrPts(2, 4.25, 18, 11.25, 2.5).map(rot))
const RING = (() => { const a = rot([6, 5]), b = rot([6, 10.5]); return `M${f2(a[0])} ${f2(a[1])}L${f2(b[0])} ${f2(b[1])}` })()
const ARM = [{ d: 'M14.5 13.25 L17 15.75 H19' }]
const PLATE = rr(19, 11, 3, 9.5, 1.5)
export default function render(icon) {
  return draw((icon && icon.name) || 'cctv', 'wm-k', ARM, [BODY, PLATE], [RING])
}
