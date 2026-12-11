// forge/hand/sketch/playground.mjs — a simple slide: a two-rail ladder with two rungs and one smooth curved ramp that
// runs out flat, with a single hachure band under the ramp (no snake-like stripes).
// ---- pen: the sketch recipe in miniature (ink 1.3 from the root, pencil 0.5 @50%, hachure 0.8 @50%) ----
const R2 = v => Math.round(v * 100) / 100
const wob = (i, s, a) => a * (0.6 * Math.sin(0.8 * i + s) + 0.4 * Math.sin(2.1 * i + s * 1.7))
// densify a polyline to ~1u steps, push the samples sideways by a slow wobble and draw a quadratic B-spline through
// the midpoints; a closed loop runs on past its start with a drifting tail
function ink(pts, { closed = false, seed = 1, amp = 0.16, tail = 1 } = {}) {
  const P = closed ? [...pts, pts[0]] : pts, q = []
  for (let k = 0; k < P.length - 1; k++) {
    const [x0, y0] = P[k], [x1, y1] = P[k + 1], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L))
    if (L < 0.01) continue
    for (let j = 0; j < n; j++) q.push([x0 + (x1 - x0) * j / n, y0 + (y1 - y0) * j / n, -(y1 - y0) / L, (x1 - x0) / L])
  }
  const last = P[P.length - 1], pen = q[q.length - 1]
  q.push([last[0], last[1], pen[2], pen[3]])
  if (closed) for (let j = 1; j <= Math.round(tail); j++) { const o = q[j]; q.push([o[0] + 0.12 * j, o[1] - 0.1 * j, o[2], o[3]]) }
  const w = q.map(([x, y, nx, ny], i) => { const o = wob(i, seed, amp); return [x + nx * o, y + ny * o] })
  let d = `M${R2(w[0][0])} ${R2(w[0][1])}`
  for (let i = 1; i < w.length - 1; i++) d += `Q${R2(w[i][0])} ${R2(w[i][1])} ${R2((w[i][0] + w[i + 1][0]) / 2)} ${R2((w[i][1] + w[i + 1][1]) / 2)}`
  const z = w[w.length - 1]
  return d + `L${R2(z[0])} ${R2(z[1])}`
}
const arc = (cx, cy, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] })
// rounded rect, clockwise from the top-left corner's end
const rrect = (x0, y0, x1, y1, r) => [...arc(x1 - r, y0 + r, r, -90, 0, 2), ...arc(x1 - r, y1 - r, r, 0, 90, 2), ...arc(x0 + r, y1 - r, r, 90, 180, 2), ...arc(x0 + r, y0 + r, r, 180, 270, 2)]
// cubic bezier sampled into n segments (drops the first point so runs can be chained)
const bez = (a, b, c, d, n = 6) => Array.from({ length: n }, (_, i) => { const t = (i + 1) / n, u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]] })
// pencil under-pass: the same path nudged up-right
const ghost = (d, dx = 0.3, dy = -0.3) => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) => `${R2(+x + dx)} ${R2(+y + dy)}`)
// hachure at -38deg inside a closed polygon: strokes every `step`, only where the stroke's offset lies in [lo, hi]
// (0..1 across the shape), each inset by `pad` from the outline
function hachure(poly, { step = 1.6, lo = 0, hi = 1, pad = 0.9 } = {}) {
  const ux = 0.788, uy = -0.616, nx = 0.616, ny = 0.788, off = poly.map(([x, y]) => x * nx + y * ny)
  const mn = Math.min(...off), mx = Math.max(...off), out = []
  for (let c = mn + step / 2; c < mx; c += step) {
    const f = (c - mn) / (mx - mn); if (f < lo || f > hi) continue
    const ts = []
    for (let k = 0; k < poly.length; k++) {
      const a = poly[k], b = poly[(k + 1) % poly.length], oa = off[k], ob = off[(k + 1) % poly.length]
      if ((oa - c) * (ob - c) < 0) { const t = (c - oa) / (ob - oa), x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; ts.push(x * ux + y * uy) }
    }
    ts.sort((p, q) => p - q)
    for (let k = 0; k + 1 < ts.length; k += 2) {
      const s0 = ts[k] + pad, s1 = ts[k + 1] - pad; if (s1 - s0 < 0.6) continue
      out.push(`M${R2(c * nx + s0 * ux)} ${R2(c * ny + s0 * uy)}L${R2(c * nx + s1 * ux)} ${R2(c * ny + s1 * uy)}`)
    }
  }
  return out.join('')
}
const PENCIL = { 'stroke-width': 0.5, 'stroke-opacity': 0.5 }, SHADE = { 'stroke-width': 0.8, 'stroke-opacity': 0.5 }
export default function render() {
  const ramp = [[8, 5], ...bez([8, 5], [12, 5.2], [13, 15.5], [17, 19]), ...bez([17, 19], [18.3, 20.2], [19.5, 20.5], [21.5, 20.5], 3)]
  const band = [[9.5, 6.4], ...bez([9.5, 6.4], [12.4, 8], [12.6, 16], [16.6, 19.8]), [14.6, 20.6], ...bez([14.6, 20.6], [11.6, 17], [11, 9], [8.6, 8.2])]
  return [
    ['path', { d: hachure(band, { step: 1.5, lo: 0.1, hi: 0.95, pad: 0.35 }), ...SHADE, class: 'wm-k' }],
    ['path', { d: ghost(ink(ramp, { seed: 2, amp: 0.08 })), ...PENCIL, class: 'wm-k' }],
    ['path', { d: ink([[3.5, 3.5], [3.55, 21.5]], { seed: 1, amp: 0.08 }) + ink([[8, 3.5], [8.05, 21.5]], { seed: 3, amp: 0.08 }) + ink([[3.7, 10.25], [7.8, 10.25]], { seed: 4, amp: 0.05 }) + ink([[3.7, 15.75], [7.8, 15.75]], { seed: 5, amp: 0.05 }), class: 'wm-k' }],
    ['path', { d: ink(ramp, { seed: 2, amp: 0.08 }), class: 'wm-k' }],
  ]
}
