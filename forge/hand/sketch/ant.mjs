// forge/hand/sketch/ant.mjs — an ant in side view climbing a slight diagonal: big oval abdomen, small thorax and round
// head kept clearly apart, three bent legs and two elbowed antennae; the generated top view looked like a spider.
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
const ell = (cx, cy, rx, ry, rot, n = 18) => { const c = Math.cos(rot), s = Math.sin(rot); return Array.from({ length: n }, (_, i) => { const a = i / n * 2 * Math.PI, x = rx * Math.cos(a), y = ry * Math.sin(a); return [cx + x * c - y * s, cy + x * s + y * c] }) }
const ROT = -20 * Math.PI / 180
const ABD = poly(ell(5.25, 14.25, 3.25, 2.5, ROT), true)
const THX = poly(ell(11.75, 12.75, 1.9, 1.3, ROT), true)
const HEAD = poly(ell(16.75, 10, 2.1, 2, 0), true)
const LEGS = 'M10.75 13.9L9.75 17L8 20.5M11.75 14.1L12.5 17L12 20.5M12.9 13.7L15.25 16L16.5 20'
const ANT = 'M16.25 8.1L15.75 5L18 3M17.9 8.3L19.25 5.5L21.75 4.75'
export default function render(icon) {
  const name = (icon && icon.name) || 'ant'
  return sketch.render(prep(name, [
    { d: ABD + THX + HEAD, plate: 'K' },
    { d: LEGS, plate: 'K' },
    { d: ANT, plate: 'A' },
  ], [ABD, HEAD]))
}
