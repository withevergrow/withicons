// forge/hand/christmas/whale.mjs — a side-on pine whale facing left: a big rounded body with a cream grooved belly, an
// upturned tail fluke at the right, a small flipper, an eye with a glint, a cool water spout over the head and snow on the back.
const NAME = 'whale'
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
const BODY = 'M2.6 13.4C2.6 9.8 6 8 10 8C13.6 8 15.8 9.8 17.2 12L18.2 10.2C17.4 9.4 16.6 8.6 15.8 7.4C17.4 6.8 18.8 7.2 19.8 8.4C20.4 6.8 21.4 5.8 22.6 5.6C22.8 7.6 21.8 9.4 20.4 10.6C20.4 13.4 19.6 15.8 17.8 17.4C16 19 13.4 19.6 10.6 19.6C5.8 19.6 2.6 17.4 2.6 13.4Z'
const BELLY = 'M3 15.2C6.4 16.6 10.6 17 14.4 16.2C16 15.9 17.4 15.4 18.6 14.6C18.2 15.8 17.8 16.6 17.6 17.4C15.8 19 13.4 19.6 10.6 19.6C6.6 19.6 3.6 18 3 15.2Z'
const GROOVES = 'M6.8 17.4Q10.6 18.4 14.6 17.4M9 18.9Q11.8 19.2 14.2 18.6'
const FLIPPER = 'M9.2 16.4C9.6 18.2 10.8 19.8 12.6 20.8C12.8 19.2 12.2 17.6 11.2 16.6Z'
const SPOUT = 'M6.6 7.8V5.4M6.6 5.4C6 3.8 4.6 3.2 3.4 3.8M6.6 5.4C7.2 3.8 8.6 3.2 9.8 3.8'
export default function render() {
  const top = x => { const u = (x - 10) / 7.6; return 8 + 4.6 * u * u }
  const cap = snow(9, 15.4, top, { up: 1.1, dn: 0.65, maxDn: 0.9 })
  return [
    ['defs', {}, [light(0, 3, 6, 13, 20), snowG(1, 6.6, 9.6)]],
    ['path', { d: BODY, fill: C.c2, ...INK, class: 'wm-k' }],
    ['path', { d: BELLY, fill: C.c4, class: 'wm-k' }],
    ['path', { d: GROOVES, fill: 'none', stroke: C.tint, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M3 15.2C6.4 16.6 10.6 17 14.4 16.2C16 15.9 17.4 15.4 18.6 14.6', fill: 'none', stroke: C.ink, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: BODY, fill: url(0), class: 'wm-shine' }],
    ['path', { d: BODY, fill: 'none', ...INK, class: 'wm-k' }],
    ['path', { d: FLIPPER, fill: C.c2, ...INK, class: 'wm-k' }],
    ['path', { d: circ(6.4, 12.6, 0.8), fill: C.ink, class: 'wm-k' }],
    ['path', { d: circ(6.65, 12.35, 0.28), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: 'M3.2 14.2Q4.4 14.9 5.6 14.6', fill: 'none', stroke: C.ink, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ...line2(SPOUT, C.tint, 1.1, 'wm-s', 1.1),
    ['path', { d: circ(3.1, 4.6, 0.55) + circ(10.1, 4.6, 0.55), fill: C.tint, stroke: C.ink, 'stroke-width': 0.4, class: 'wm-s' }],
    ...snowNodes(cap, 1),
    sparkle(13.4, 3.6, 1.4),
  ]
}
