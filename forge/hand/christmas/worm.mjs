// forge/hand/christmas/worm.mjs — a plump cranberry worm arched in an inchworm hump with its round head resting at the right:
// one thick arched body with cream candy-cane ring segments, a tapered tail, an ink eye with a glint and a little snow on the hump.
const NAME = 'worm'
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
// centre line: tail on the ground at the left, a hump, down to the ground, then up to the raised head
const SEGS = [
  [[2.6, 19], [4.6, 19], [5.2, 8.8], [10.4, 8.8]],
  [[10.4, 8.8], [15.4, 8.8], [14.6, 17.6], [18.2, 17.4]],
]
export default function render() {
  const S = sample(SEGS, 14)
  const w = s => 0.75 + 1.5 * Math.min(1, s / 0.28)
  const T = tube(S, w)
  T.d += circ(S[0].p[0], S[0].p[1], 0.75)
  const HEAD = circ(18.6, 16.4, 2.75)
  // ring segments across the body
  let rings = ''
  for (const s of [0.34, 0.47, 0.6, 0.73, 0.86]) {
    const i = Math.round(s * (S.length - 1)), { p, n } = S[i], h = w(i / (S.length - 1)) - 0.15
    rings += line([[p[0] + n[0] * h, p[1] + n[1] * h], [p[0] - n[0] * h, p[1] - n[1] * h]])
  }
  const top = x => { const u = (x - 10.3) / 4.2; return 8.8 - 2.25 + 3.2 * u * u }
  const cap = snow(8, 12.6, top, { up: 0.9, dn: 0.5, maxDn: 0.8 })
  return [
    ['defs', {}, [light(0, 3, 6, 14, 21), snowG(1, 5, 8)]],
    ['path', { d: T.d + HEAD, fill: C.ink, stroke: C.ink, 'stroke-width': 1.2, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: T.d, fill: C.c1, class: 'wm-k' }],
    ['path', { d: rings, fill: 'none', stroke: C.c4, 'stroke-width': 0.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: HEAD, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: T.d + HEAD, fill: url(0), class: 'wm-shine' }],
    ['path', { d: circ(19.75, 15.6, 0.75), fill: C.ink, class: 'wm-k' }],
    ['path', { d: circ(20, 15.35, 0.26), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: 'M19.4 17.6Q20.3 18.2 21.1 17.5', fill: 'none', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
    ...snowNodes(cap, 1),
    sparkle(19.4, 6.4, 1.5),
  ]
}
