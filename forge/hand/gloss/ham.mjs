// forge/hand/gloss/ham.mjs — a glossy ham leg: a fat rounded leg tapering from a cut end (lower left) to a narrow shank,
// with a bone (wm-a) and double knob sticking out upper right; the cut face is a carved ring with the bone's dot in it.
// The generated drawing was a round blob with a knob and read as a bomb or a pear.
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

// local frame: s along the leg (face -> bone), t across it
const E = [6.5, 17.5], AX = [Math.SQRT1_2, -Math.SQRT1_2], UX = [Math.SQRT1_2, Math.SQRT1_2]
const at = (s, t) => [E[0] + s * AX[0] + t * UX[0], E[1] + s * AX[1] + t * UX[1]]
const FA = 5, FB = 3.1     // cut face half-axes (across, along)
// a Catmull-Rom profile: half-width t at each station s, fuller on the lower side
const cr = (P, n = 8) => { const out = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(k => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3))) } } out.push(P.at(-1)); return out }
const LOW = [[0, FA], [1.75, 5.6], [4.5, 5], [7.5, 3.1], [10.25, 1.6], [11.25, 1.35]]
const UP = [[0, -FA], [1.75, -5.2], [4.5, -4.3], [7.5, -2.6], [10.25, -1.45], [11.25, -1.3]]
function leg() {
  const out = [...cr(LOW).map(([s, t]) => at(s, t)), ...cr(UP).reverse().map(([s, t]) => at(s, t))]
  // the face: the outer half of the ellipse
  for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 - Math.PI * i / 24; out.push(at(FB * Math.cos(a), -FA * Math.sin(a) * -1)) }
  return poly(out)
}
const face = (a, b) => { const pts = []; for (let i = 0; i < 40; i++) { const g = 2 * Math.PI * i / 40; pts.push(at(b * Math.cos(g) - 0.15, a * Math.sin(g))) } return poly(pts) }
const BONE = [at(9.5, 0), at(13.25, 0)]
const k1 = at(14.25, 1.15), k2 = at(14.25, -1.15)

export default function render(icon) {
  const name = (icon && icon.name) || 'ham'
  // the cut face: a carved ring (even-odd band) with the bone's cross-section as a dot hole
  const c = at(-0.15, 0)
  const ring = face(FA - 1, FB - 0.85) + face(FA - 2, FB - 1.85) + circ(c[0], c[1], 0.6)
  return [
    ...draw(name, 'wm-a', [], [strokes([BONE], 2.4), circ(k1[0], k1[1], 1.45), circ(k2[0], k2[1], 1.45)], []),
    ...draw(name, 'wm-k', [], [leg()], [ring]),
  ]
}
