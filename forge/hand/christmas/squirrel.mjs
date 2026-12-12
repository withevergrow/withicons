// forge/hand/christmas/squirrel.mjs — an upright cranberry squirrel facing left: round head with a pointed ear and an eye,
// a plump body with a cream belly, paws holding a small gold acorn with a pine cap, and a big S-curved gold tail behind with snow on its curl.
const NAME = 'squirrel'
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
const TAIL = 'M13.6 20.4C17.6 20.6 20.6 18 20.6 14.2C20.6 11.6 19 10 18.6 8.2C18.2 6.4 19.2 5 20.6 5.2C20.2 3.4 18.4 2.4 16.6 2.8C14.4 3.4 13.6 5.8 14.2 8.2C14.8 10.6 16.4 12 16.2 14.4C16 16.6 14.6 18 12.6 18.4Z'
const BODY = 'M8.2 10.6C5.8 12 5 14.6 5.6 17.2C6 19.2 7.4 20.6 9.6 20.6H13.4C15.2 20.6 16.2 19.4 16 17.4C15.8 14.6 14.2 11.6 11.6 10.4Z'
const HEAD = 'M9.4 4.6C11.6 4.6 13.2 6.2 13.2 8.4C13.2 10.6 11.6 12 9.4 12C8.4 12 7.4 11.6 6.8 11.2L4.8 10.6C4 10.4 3.8 9.6 4.3 9.1L5.8 7.4C6.2 5.8 7.6 4.6 9.4 4.6Z'
const EAR = 'M9 5.2L10 1.9L12 5.6Z'
const BELLY = 'M8.2 13.6C7 14.8 6.8 16.8 7.6 18.4C8.2 19.4 9.4 19.8 10.4 19.4C10.6 17.4 10 15.2 8.2 13.6Z'
const FEET = 'M7.2 20.8H10.4M11.8 20.8H15'
const NUT = 'M6 15.2C6 16.6 6.8 17.6 7.8 17.6C8.8 17.6 9.6 16.6 9.6 15.2Z'
const CAP = 'M5.6 15.2C5.6 14.2 6.6 13.5 7.8 13.5C9 13.5 10 14.2 10 15.2Z'
export default function render() {
  const top = x => { const u = (x - 17.3) / 2.3; return 2.75 + 1.4 * u * u }
  const cap = snow(15.4, 19.4, top, { up: 0.9, dn: 0.5, maxDn: 0.8 })
  return [
    ['defs', {}, [light(0, 4, 2, 13, 21), snowG(1, 1.4, 3.8)]],
    ['path', { d: TAIL, fill: C.c3, ...INK, class: 'wm-a' }],
    ['path', { d: 'M16.2 4.6C15.4 6.6 16.8 9.4 17.8 11.6C18.6 13.6 18.4 16 17 17.6', fill: 'none', stroke: C.shadow, 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.45, class: 'wm-a' }],
    ['path', { d: TAIL, fill: url(0), class: 'wm-shine' }],
    ['path', { d: FEET, fill: 'none', stroke: C.ink, 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: BODY, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: BELLY, fill: C.c4, class: 'wm-k' }],
    ['path', { d: EAR, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: HEAD, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: BODY + HEAD + EAR, fill: url(0), class: 'wm-shine' }],
    ['path', { d: circ(8.8, 8, 0.8), fill: C.ink, class: 'wm-k' }],
    ['path', { d: circ(9.05, 7.75, 0.28), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: circ(4.5, 9.7, 0.5), fill: C.ink, class: 'wm-k' }],
    // the acorn held in the paws
    ['path', { d: NUT, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: CAP, fill: C.c2, ...INK, class: 'wm-k' }],
    ['path', { d: 'M7.8 13.5V12.7', fill: 'none', stroke: C.ink, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M9.2 13.4Q10.6 14.2 10.6 15.6', fill: 'none', stroke: C.ink, 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M9.2 13.4Q10.6 14.2 10.6 15.6', fill: 'none', stroke: C.c1, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ...snowNodes(cap, 1),
    sparkle(3.4, 4, 1.3),
  ]
}
