// forge/hand/duo/worm.mjs: an earthworm: a fat tinted S-curved body with rounded ends, a round head with an eye dot and three accent segment bands.
import { fmt } from '../../kernel/geom.mjs'
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
// centreline: tail lower-left, head upper-right
const P = [[4.25, 17.5], [6.5, 20.5], [9.5, 18.5], [11, 14.25], [12.5, 10], [15.75, 7.75], [18.75, 8.5]]
const bez = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]) }
const N = 20
const pts = []
for (let s = 0; s < 2; s++) for (let i = (s ? 1 : 0); i <= N; i++) pts.push(bez(P[s * 3], P[s * 3 + 1], P[s * 3 + 2], P[s * 3 + 3], i / N))
const M = pts.length - 1
const W = i => 1.9 + 0.6 * Math.min(1, i / (M * 0.5))
const nrm = i => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(M, i + 1)]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l] }
const off = (i, k) => { const p = pts[i], n = nrm(i); return [p[0] + n[0] * k, p[1] + n[1] * k] }
const pt = p => `${fmt(p[0])} ${fmt(p[1])}`
const L = pts.map((_, i) => off(i, W(i))), R = pts.map((_, i) => off(i, -W(i)))
const BODY = `M${pt(L[0])} ` + L.slice(1).map(p => 'L' + pt(p)).join(' ') +
  ` A${fmt(W(M))} ${fmt(W(M))} 0 0 0 ${pt(R[M])} ` + R.slice(0, M).reverse().map(p => 'L' + pt(p)).join(' ') +
  ` A${fmt(W(0))} ${fmt(W(0))} 0 0 0 ${pt(L[0])} Z`
const band = i => `M${pt(off(i, W(i) - 0.9))} L${pt(off(i, 0.9 - W(i)))}`
const BANDS = [0.3, 0.48, 0.66].map(f => band(Math.round(M * f))).join(' ')
const e = off(M - 3, 0.55)
export default function render() {
  return [
    ['path', { d: BODY, ...TINT, class: 'wm-k' }],
    ['path', { d: BANDS, stroke: ACC, class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['circle', { cx: fmt(e[0]), cy: fmt(e[1]), r: 0.9, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
  ]
}
