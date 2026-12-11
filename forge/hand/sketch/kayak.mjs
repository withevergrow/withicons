// forge/hand/sketch/kayak.mjs — a long pointed kayak hull seen from above, tilted a little, with an oval cockpit and a
// deck seam, and a double-bladed paddle crossing just ahead of the cockpit with the hull broken around the shaft.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import sketch from '../../styles/sketch.mjs'

// a skeleton-shaped object for the sketch renderer (same shape forge/lib/load.mjs prepare() builds)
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
const r2 = v => Math.round(v * 100) / 100
const poly = (pts, close) => 'M' + pts.map(([x, y]) => `${r2(x)} ${r2(y)}`).join('L') + (close ? 'Z' : '')
const unit = (c, t) => { const a = c(Math.max(0, t - 0.005)), b = c(Math.min(1, t + 0.005)), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
// closed outline of a tube of half-width w(t) around a centreline c(t), t 0..1, with round caps
function tube(c, w, n = 24) {
  const L = [], R = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, p = c(t), [dx, dy] = unit(c, t), h = w(t)
    L.push([p[0] - dy * h, p[1] + dx * h]); R.push([p[0] + dy * h, p[1] - dx * h])
  }
  const cap = t => { const p = c(t), [dx, dy] = unit(c, t), h = w(t), s = t ? 1 : -1, a0 = Math.atan2(dx * s, -dy * s), o = []
    for (let k = 1; k < 6; k++) { const a = a0 - Math.PI * k / 6; o.push([p[0] + h * Math.cos(a), p[1] + h * Math.sin(a)]) } return o }
  return [...L, ...cap(1), ...R.reverse(), ...cap(0)]
}
// a short tick straight across the tube at t
function across(c, w, t, k = 1) { const p = c(t), [dx, dy] = unit(c, t), h = w(t) * k; return poly([[p[0] - dy * h, p[1] + dx * h], [p[0] + dy * h, p[1] - dx * h]]) }
const bez = (P0, P1, P2, P3) => t => { const u = 1 - t; return [0, 1].map(i => u * u * u * P0[i] + 3 * u * u * t * P1[i] + 3 * u * t * t * P2[i] + t * t * t * P3[i]) }
const ell = (cx, cy, rx, ry, rot, n = 20) => { const c = Math.cos(rot), s = Math.sin(rot); return Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI, x = rx * Math.cos(a), y = ry * Math.sin(a); return [cx + x * c - y * s, cy + x * s + y * c] }) }
// drop the parts of a polyline that come within `gap` of segment AB; returns open runs
function breakAround(pts0, closed, A, B, gap) {
  const dx = B[0] - A[0], dy = B[1] - A[1], L2 = dx * dx + dy * dy
  const far = p => { const t = Math.max(0, Math.min(1, ((p[0] - A[0]) * dx + (p[1] - A[1]) * dy) / L2)); return Math.hypot(p[0] - A[0] - t * dx, p[1] - A[1] - t * dy) > gap }
  const src = closed ? [...pts0, pts0[0]] : pts0, pts = []
  for (let i = 0; i < src.length - 1; i++) { const a = src[i], b = src[i + 1]; for (let k = 0; k < 6; k++) pts.push([a[0] + (b[0] - a[0]) * k / 6, a[1] + (b[1] - a[1]) * k / 6]) }
  pts.push(src[src.length - 1])
  let s = closed ? pts.findIndex(p => !far(p)) : 0
  if (s < 0) return poly(pts0, closed)
  const runs = []; let cur = []
  for (let i = 0; i < pts.length; i++) { const p = pts[(s + i) % pts.length]; if (far(p)) cur.push(p); else if (cur.length) { runs.push(cur); cur = [] } }
  if (cur.length) runs.push(cur)
  return runs.filter(r => r.length > 1).map(r => poly(r)).join('')
}
const TILT = -22 * Math.PI / 180, CX = 12, CY = 13
const R = ([x, y]) => [CX + x * Math.cos(TILT) - y * Math.sin(TILT), CY + x * Math.sin(TILT) + y * Math.cos(TILT)]
const HULL = (() => { const top = [], bot = []; for (let i = 0; i <= 16; i++) { const x = -10.5 + 21 * i / 16, u = x / 10.5, h = 2.75 * Math.pow(1 - u * u, 0.75); top.push([x, -h]); bot.push([x, h]) } return [...top, ...bot.reverse().slice(1, -1)].map(R) })()
const COCK = ell(...R([-2.25, 0]), 2.25, 1.15, TILT)
const SEAM = [R([-9, 0]), R([-5, 0])]
const SEAM2 = [R([1.5, 0]), R([9, 0])]
const PA = R([2.25, -8]), PB = R([2.25, 7.25])
export default function render(icon) {
  const ang = Math.atan2(PB[1] - PA[1], PB[0] - PA[0]), off = (P, k) => [P[0] + k * Math.cos(ang), P[1] + k * Math.sin(ang)]
  const blade = c => poly(ell(...c, 2.1, 1.1, ang), true)
  const name = (icon && icon.name) || 'kayak'
  return sketch.render(prep(name, [
    { d: breakAround(HULL, true, PA, PB, 1.6), plate: 'K' },
    { d: poly(COCK, true) + breakAround(SEAM2, false, PA, PB, 1.6) + poly(SEAM), plate: 'K' },
    { d: poly([PA, PB]) + blade(off(PA, -2)) + blade(off(PB, 2)), plate: 'A' },
  ], [poly(HULL, true)], [poly(COCK, true)]))
}
