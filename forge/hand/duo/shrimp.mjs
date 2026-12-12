// forge/hand/duo/shrimp.mjs: a shrimp in side view: a tinted body curled round the left like a C, thick at the round head (top right) and tapering to a two-lobed fan tail (bottom right), with accent segment bands, an eye and two long antennae.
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
// centreline from the tail (bottom) round the left to the head (top right)
const LINE = [[11, 18.5], [7.25, 17], [5, 13], [6, 8.5], [9.75, 6], [14, 6.75]]
const W = t => 1.25 + 1.6 * t
const BODY = tube(LINE, W, 12)
// segment bands straight across the body, from outline to outline
const CL = spline(LINE, 12)
const LEN = [0]
for (let i = 1; i < CL.length; i++) LEN.push(LEN[i - 1] + Math.hypot(CL[i][0] - CL[i - 1][0], CL[i][1] - CL[i - 1][1]))
const band = t => {
  const i = LEN.findIndex(l => l >= t * LEN[LEN.length - 1]), a = CL[i - 1], b = CL[i + 1], p = CL[i]
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), h = W(t)
  return `M${r2(p[0] - dy / d * h)} ${r2(p[1] + dx / d * h)} L${r2(p[0] + dy / d * h)} ${r2(p[1] - dx / d * h)}`
}
const BANDS = [0.2, 0.38, 0.56, 0.74].map(band).join(' ')
const FAN = 'M10.5 18.5 L15.75 15.25 L14.25 18.5 L15.75 21.5 Z'
export default function render() {
  return [
    ['path', { d: BODY, ...TONE, class: 'wm-k' }],
    ['path', { d: FAN, ...TONE, class: 'wm-a' }],
    ['path', { d: BANDS, stroke: ACC, class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['path', { d: FAN, class: 'wm-a' }],
    ['path', { d: 'M16.25 5.5 C17.75 3.75 19.5 3 21.5 3.25 M16.75 8.25 C18.25 7.5 20 7.75 21.5 9', class: 'wm-a' }],
    ['path', { d: 'M15 6.75 V7', class: 'wm-k' }],
  ]
}
