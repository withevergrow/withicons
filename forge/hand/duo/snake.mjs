// forge/hand/duo/snake.mjs: a coiled snake: a smooth S-shaped tinted body that tapers to a fine tail at the bottom left and swells into a rounded head at the top right, with an eye and a forked accent tongue.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const r2 = v => { const r = Math.round(v * 100) / 100; return Object.is(r, -0) ? 0 : r }
// Catmull-Rom centreline through pts, sampled n times per span
function spline(pts, n = 10) {
  const out = []
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, pts.length - 1)]
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t
      out.push([0, 1].map(j => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)))
    }
  }
  out.push(pts[pts.length - 1])
  return out
}
// closed outline of a tube along pts; w(t) is the half-width at arc-length fraction t; round caps where w > 0
function tube(pts, w, n) {
  const c = spline(pts, n), L = [0]
  for (let i = 1; i < c.length; i++) L.push(L[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]))
  const tot = L[L.length - 1], left = [], right = []
  c.forEach((p, i) => {
    const a = c[Math.max(i - 1, 0)], b = c[Math.min(i + 1, c.length - 1)]
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, h = w(L[i] / tot)
    left.push([p[0] - dy / d * h, p[1] + dx / d * h]); right.push([p[0] + dy / d * h, p[1] - dx / d * h])
  })
  const f = p => `${r2(p[0])} ${r2(p[1])}`
  const h1 = w(1), h0 = w(0)
  let d = 'M' + f(left[0]) + left.slice(1).map(p => ' L' + f(p)).join('')
  d += h1 > 0.05 ? ` A${r2(h1)} ${r2(h1)} 0 0 0 ${f(right[right.length - 1])}` : ` L${f(right[right.length - 1])}`
  d += right.slice(0, -1).reverse().map(p => ' L' + f(p)).join('')
  d += h0 > 0.05 ? ` A${r2(h0)} ${r2(h0)} 0 0 0 ${f(left[0])} Z` : ' Z'
  return d
}
const smooth = (a, b, t) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x) }
const W = t => 1.5 * smooth(0, 0.3, t) + 1.2 * smooth(0.86, 0.97, t)
const BODY = tube([[2.75, 19.5], [9, 19.5], [15, 19], [18.75, 16.75], [18, 13.5], [13.5, 12.25], [8.5, 11.5], [5.25, 9], [6.5, 6], [10.5, 4.75], [15.25, 5]], W, 10)
export default function render() {
  return [
    ['path', { d: BODY, ...TONE, class: 'wm-k' }],
    ['path', { d: 'M18.25 5 H19.75 L21.25 4 M19.75 5 L21.25 6', stroke: ACC, class: 'wm-a' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['path', { d: 'M15.5 4.25 V4.5', class: 'wm-a' }],
  ]
}
