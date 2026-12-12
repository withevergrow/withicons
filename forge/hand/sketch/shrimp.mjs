// forge/hand/sketch/shrimp.mjs — a shrimp curled into a clear C: a tapering segmented body, a fan tail, a dot eye on
// the blunt head, two long sweeping antennae and no leg clutter; the generated drawing scribbled legs and tail.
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
const CX = 10, CY = 11.25, RR = 6.25
const C = t => { const a = (-22 - 248 * t) * Math.PI / 180; return [CX + RR * Math.cos(a), CY + RR * Math.sin(a)] }
const W = t => 2.3 - 1.3 * t
const TAIL = 'M11 17.5L16.25 14.5L15 17.5L16.25 20.5Z'
const EYE = (() => { const a = -32 * Math.PI / 180, x = r2(CX + (RR + 0.2) * Math.cos(a)), y = r2(CY + (RR + 0.2) * Math.sin(a)); return `M${x} ${y}V${y}` })()
export default function render(icon) {
  const name = (icon && icon.name) || 'shrimp'
  const body = poly(tube(C, W, 30), true)
  const segs = [0.3, 0.52, 0.74].map(t => across(C, W, t, 0.75)).join('')
  return sketch.render(prep(name, [
    { d: body, plate: 'K' },
    { d: segs + TAIL, plate: 'K' },
    { d: 'M16.75 7C17.75 4.25 19.5 2.75 21.5 2.75M17.75 9C19 7.75 20.25 7.25 21.75 7.25', plate: 'A' },
    { d: EYE, plate: 'K' },
  ], [body, TAIL], [segs]))
}
