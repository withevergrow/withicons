// forge/hand/sketch/worm.mjs — an earthworm as one smooth S-shaped tube with round ends, a slightly fuller head with a
// dot eye and three segment rings; the generated drawing tangled the body into a knot with overlapping hatch.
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
const C = bez([2.75, 18.5], [6.5, 4.5], [14.5, 24], [20.25, 6.75])
const W = t => 1.85 + 0.45 * t
export default function render(icon) {
  const name = (icon && icon.name) || 'worm'
  const body = poly(tube(C, W, 32), true)
  const rings = [0.3, 0.5, 0.7].map(t => across(C, W, t, 0.85)).join('')
  const e = C(0.97), u = unit(C, 0.97)
  const eye = `M${r2(e[0] - u[1] * 0.9 - u[0] * 0.3)} ${r2(e[1] + u[0] * 0.9 - u[1] * 0.3)}V${r2(e[1] + u[0] * 0.9 - u[1] * 0.3)}`
  return sketch.render(prep(name, [
    { d: body, plate: 'K' },
    { d: rings, plate: 'K' },
    { d: eye, plate: 'K' },
  ], [body], [rings]))
}
