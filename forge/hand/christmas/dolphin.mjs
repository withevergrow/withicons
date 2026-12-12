// forge/hand/christmas/dolphin.mjs — a thick pine dolphin leaping in an arch: tail low at the left with a forked fluke, a
// curved dorsal fin on the back, a cream belly, a small flipper, a clear beak pointing down at the right and an eye with a glint.
const NAME = 'dolphin'
import { C, num } from '../../styles/_christmas-core.mjs'

const id = n => `wg-christmas-${NAME}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (a, b) => `${num(a)} ${num(b)}`
const poly = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L') + 'Z'
const line = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L')
const circ = (cx, cy, r) => `M${P(cx - r, cy)}a${num(r)} ${num(r)} 0 1 0 ${num(2 * r)} 0a${num(r)} ${num(r)} 0 1 0 ${num(-2 * r)} 0z`
const sparkle = (x, y, r) => { const q = r * 0.22; return ['path', { d: `M${P(x, y - r)}Q${P(x + q, y - q)} ${P(x + r, y)}Q${P(x + q, y + q)} ${P(x, y + r)}Q${P(x - q, y + q)} ${P(x - r, y)}Q${P(x - q, y - q)} ${P(x, y - r)}z`, fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }] }
const light = (n, x1, y1, x2, y2) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' },
  [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]]
const snowG = (n, y1, y2) => ['linearGradient', { id: id(n), x1: 0, y1, x2: 0, y2, gradientUnits: 'userSpaceOnUse' }, [st(0.25, C.shine), st(1, C.tint)]]
// a snow cap resting on the surface y = top(x) between xa and xb: thick in the middle, thinning to nothing at the ends
function snow(xa, xb, top, { up = 1.1, dn = 0.7, ph = 0.7, maxDn = 1.2 } = {}) {
  const n = 24, U = [], L = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = xa + (xb - xa) * t, e = Math.pow(Math.sin(Math.PI * t), 0.45)
    const d = dn * e * (1 + 0.16 * Math.sin(x * 2.1 + ph))
    U.push([x, top(x) - up * e * (1 + 0.08 * Math.sin(x * 1.4 + ph))]); L.push([x, top(x) + Math.min(d, maxDn)])
  }
  return [...U, ...L.reverse().slice(1, -1)]
}
const snowNodes = (cap, n) => [
  ['path', { d: poly(cap.map(([x, y]) => [x, y + 0.36])), fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-deco' }],
  ['path', { d: poly(cap), fill: url(n), stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round', class: 'wm-deco' }],
]
// an ink-cased stroke: ink underneath, colour on top
const line2 = (d, col, w, cls, ink = 1.2) => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': num(w + ink), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }],
  ['path', { d, fill: 'none', stroke: col, 'stroke-width': num(w), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }],
]
// the style's holly sprig: two leaves and three berries
const holly = (x, y) => [
  ['path', { d: `M${P(x, y)}q-1 -1.1 -2.2 -.5q.5 1.2 2.2 .5zM${P(x, y)}q1 -1.1 2.2 -.5q-.5 1.2 -2.2 .5z`, fill: C.c2, stroke: C.ink, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ['path', { d: circ(x - 0.45, y + 0.15, 0.55) + circ(x + 0.45, y + 0.15, 0.55) + circ(x, y - 0.55, 0.55), fill: C.c1, stroke: C.ink, 'stroke-width': 0.28, class: 'wm-deco' }],
]
// sample a chain of cubic segments [[p0,c1,c2,p1], ...] into points with unit normals (left of travel)
function sample(segs, n = 16) {
  const out = []
  segs.forEach(([a, b, c, d], si) => {
    for (let i = si ? 1 : 0; i <= n; i++) {
      const t = i / n, u = 1 - t
      const p = [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k])
      const v = [0, 1].map(k => 3 * u * u * (b[k] - a[k]) + 6 * u * t * (c[k] - b[k]) + 3 * t * t * (d[k] - c[k]))
      const L = Math.hypot(v[0], v[1]) || 1
      out.push({ p, n: [v[1] / L, -v[0] / L] })
    }
  })
  return out
}
// a tube along samples with half width w(s) (s in 0..1)
function tube(S, w) {
  const A = [], B = []
  S.forEach(({ p, n }, i) => { const s = i / (S.length - 1), h = w(s); A.push([p[0] + n[0] * h, p[1] + n[1] * h]); B.push([p[0] - n[0] * h, p[1] - n[1] * h]) })
  return { A, B, d: poly([...A, ...B.reverse()]) }
}
const SEGS = [
  [[4.2, 17.2], [5, 12.4], [8, 7.9], [12.6, 7.5]],
  [[12.6, 7.5], [17.2, 7.1], [19.8, 10.2], [20.4, 14]],
  [[20.4, 14], [20.6, 15], [20.7, 16], [20.7, 17.2]],
]
const w = s => s < 0.3 ? 0.75 + 1.6 * Math.sin(Math.PI / 2 * s / 0.3) : s < 0.66 ? 2.35 : s < 0.8 ? 2.35 - 0.3 * (s - 0.66) / 0.14 : s < 0.86 ? 2.1 - 1.3 * (s - 0.8) / 0.06 : 0.8 - 0.35 * (s - 0.86) / 0.14
export default function render() {
  const S = sample(SEGS, 18), T = tube(S, w), N = S.length - 1
  const at = (s, k) => { const i = Math.round(s * N), { p, n } = S[i], h = w(i / N) * k; return [p[0] + n[0] * h, p[1] + n[1] * h] }
  // dorsal fin on the back, sweeping toward the tail
  const f0 = at(0.4, 0.9), f1 = at(0.54, 0.9), tip = [(f0[0] + f1[0]) / 2 - 1.4, Math.min(f0[1], f1[1]) - 3]
  const FIN = `M${P(...f1)}C${P(f1[0] - 0.4, f1[1] - 1.6)} ${P(tip[0] + 1.6, tip[1] + 0.2)} ${P(...tip)}C${P(tip[0] + 0.6, tip[1] + 1)} ${P(f0[0] + 0.2, f0[1] - 0.6)} ${P(...f0)}Z`
  // belly band on the inner side
  const bel = [], beB = []
  for (let k = 0; k <= 20; k++) { const s = 0.36 + k / 20 * 0.5; bel.push(at(s, -1)); beB.push(at(s, -1 + 0.8 * Math.pow(Math.sin(Math.PI * k / 20), 0.6))) }
  const BELLY = poly([...bel, ...beB.reverse()])
  const FLUKE = 'M3.2 16.8Q2.6 18.6 1.2 19.6Q3.2 20.6 4.2 19.6Q5 21.2 7 21.4Q6.2 19.2 5 17Z'
  const fl0 = at(0.6, -0.9)
  const FLIP = `M${P(fl0[0] - 0.8, fl0[1] - 0.4)}Q${P(fl0[0] - 2.6, fl0[1] + 0.8)} ${P(fl0[0] - 3, fl0[1] + 2.8)}Q${P(fl0[0] - 0.8, fl0[1] + 2)} ${P(fl0[0] + 0.6, fl0[1] + 0.4)}Z`
  const eye = at(0.76, 0.25)
  return [
    ['defs', {}, [light(0, 4, 4, 15, 21)]],
    ['path', { d: FLIP, fill: C.c2, ...INK, class: 'wm-k' }],
    ['path', { d: FLUKE + FIN, fill: C.c2, ...INK, class: 'wm-k' }],
    ['path', { d: T.d, fill: C.c2, ...INK, class: 'wm-k' }],
    ['path', { d: BELLY, fill: C.c4, class: 'wm-k' }],
    ['path', { d: T.d + FIN + FLUKE, fill: url(0), class: 'wm-shine' }],
    ['path', { d: T.d, fill: 'none', ...INK, class: 'wm-k' }],
    ['path', { d: circ(eye[0], eye[1], 0.72), fill: C.ink, class: 'wm-k' }],
    ['path', { d: circ(eye[0] + 0.22, eye[1] - 0.22, 0.25), fill: C.shine, class: 'wm-shine' }],
    sparkle(5, 5.4, 1.4),
  ]
}
