// forge/hand/sketch/surfboard.mjs — a broad surfboard tilted a little: pointed nose, wide rails, a squared-round tail,
// a centre stringer, a stripe band across the nose and a leash off the tail; the generated drawing was a thin leaf or cucumber.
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
const TILT = 35 * Math.PI / 180, CX = 11.5, CY = 11.5
// board drawn upright (nose up) around the origin, then turned TILT clockwise and moved to (CX, CY)
const R = ([x, y]) => [CX + x * Math.cos(TILT) - y * Math.sin(TILT), CY + x * Math.sin(TILT) + y * Math.cos(TILT)]
const cub = (a, b, c, d, n = 8) => Array.from({ length: n }, (_, i) => bez(a, b, c, d)((i + 1) / n))
const OUT = [[0, -9.25], ...cub([0, -9.25], [3, -6.75], [4.5, -3], [4.5, 0.75]), ...cub([4.5, 0.75], [4.5, 4.75], [3.5, 7.5], [1.75, 8.5], 6),
  [-1.75, 8.5], ...cub([-1.75, 8.5], [-3.5, 7.5], [-4.5, 4.75], [-4.5, 0.75], 6), ...cub([-4.5, 0.75], [-4.5, -3], [-3, -6.75], [0, -9.25]).slice(0, -1)]
export default function render(icon) {
  const name = (icon && icon.name) || 'surfboard'
  const board = poly(OUT.map(R), true)
  const str = poly([[0, -7], [0, -4.75]].map(R)) + poly([[0, 0], [0, 6.75]].map(R))
  const band = poly([[-4.2, -3.25], [4.2, -3.25]].map(R)) + poly([[-4.4, -1.5], [4.4, -1.5]].map(R))
  const leash = poly([[1, 8.6], [1.5, 10.25], [3.25, 11.25], [5.25, 10.75]].map(R))
  return sketch.render(prep(name, [
    { d: board, plate: 'K' },
    { d: str, plate: 'A' },
    { d: band + leash, plate: 'K' },
  ], [board], [str, band]))
}
