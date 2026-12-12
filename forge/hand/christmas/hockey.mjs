// forge/hand/christmas/hockey.mjs — a gold hockey stick angled down from the upper right with a cranberry blade foot taped in
// candy-cane stripes, and a separate ink puck with a bright rim resting on a snowy ice line at the lower right.
const NAME = 'hockey'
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
const SHAFT = 'M17.4 2.2L19.9 3.5L11.7 17.7L9 17.2Z'
const BLADE = 'M9.2 17.2L11.6 17.6L12.4 18.6C12.6 19.8 11.8 20.6 10.6 20.6H4.4C3.2 20.6 2.4 19.8 2.6 18.8C2.8 18 3.4 17.6 4.2 17.6Z'
const GRIP = 'M17.4 2.2L19.9 3.5L18.7 5.6L16.2 4.4Z'
export default function render() {
  // candy stripes across the blade tape
  let stripes = ''
  for (let x = 4.4; x < 10.4; x += 1.5) stripes += `M${P(x, 17.75)}L${P(x + 0.9, 20.45)}`
  return [
    ['defs', {}, [light(0, 3, 2, 14, 21), snowG(1, 20.6, 22.4)]],
    // ice line
    ['path', { d: 'M2.4 21.6H21.6V22.4H2.4Z', fill: url(1), stroke: C.ink, 'stroke-width': 0.4, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: SHAFT, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: GRIP, fill: C.ink, class: 'wm-k' }],
    ['path', { d: BLADE, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: stripes, fill: 'none', stroke: C.c4, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: SHAFT + BLADE, fill: url(0), class: 'wm-shine' }],
    ['path', { d: BLADE, fill: 'none', ...INK, class: 'wm-k' }],
    ['path', { d: 'M17.9 4.6L11.2 16.4', fill: 'none', stroke: C.shine, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-shine' }],
    // the puck: a short ink cylinder on the ice
    ['path', { d: 'M15.6 18.6V19.8C15.6 20.6 16.9 21.2 18.4 21.2C19.9 21.2 21.2 20.6 21.2 19.8V18.6Z', fill: C.ink, stroke: C.ink, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: 'M15.6 18.6C15.6 17.8 16.9 17.2 18.4 17.2C19.9 17.2 21.2 17.8 21.2 18.6C21.2 19.4 19.9 20 18.4 20C16.9 20 15.6 19.4 15.6 18.6Z', fill: C.shadow, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-a' }],
    ['path', { d: 'M16.1 18.6C16.1 18.1 17.1 17.6 18.4 17.6C19.7 17.6 20.7 18.1 20.7 18.6C20.7 19.1 19.7 19.6 18.4 19.6C17.1 19.6 16.1 19.1 16.1 18.6Z', fill: 'none', stroke: C.shine, 'stroke-width': 0.35, 'stroke-opacity': 0.45, class: 'wm-a' }],
    ['path', { d: 'M16.2 18.3C16.6 17.9 17.4 17.7 18.4 17.7', fill: 'none', stroke: C.shine, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-opacity': 0.85, class: 'wm-a' }],
    ['path', { d: 'M16 20.1C16.6 20.6 17.4 20.8 18.4 20.8C19.4 20.8 20.2 20.6 20.8 20.1', fill: 'none', stroke: C.tint, 'stroke-width': 0.35, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-a' }],
    sparkle(6.6, 5.6, 1.4),
  ]
}
