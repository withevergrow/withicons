// forge/hand/christmas/hand-helping.mjs — an open gold hand held out palm up from a cranberry sleeve with a cream fur cuff:
// four fingers stacked to the right, the thumb raised, and a snow-capped cranberry heart with holly floating above the palm.
const NAME = 'hand-helping'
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
// palm-up hand, fingers to the right; the cupped palm is the top edge
const HAND = 'M6.6 13.4C9 14.2 11 14.4 12.8 14.2L19.8 14C21 14 21.6 14.6 21.6 15.3C21.6 16 21 16.5 20.2 16.5L20.6 16.6C21.4 16.7 21.6 17.3 21.4 17.8C21.2 18.3 20.7 18.5 20.1 18.4L19.8 18.4C20.4 18.6 20.6 19.1 20.4 19.6C20.2 20 19.7 20.2 19.2 20.1L14.6 19.8C13 20.8 10.6 21 8.6 20.8L6.6 20.6Z'
const FINGERLINES = 'M15.6 16.5H20.2M15.4 18.4H20M14.6 19.8L18.6 20'
const THUMB = 'M10.8 14.3C11 12.6 12 11.1 13.3 10.7C14.3 10.4 15 11.1 14.7 12.1C14.4 13 13.8 13.7 13.6 14.3Z'
const SLEEVE = 'M1.6 12.6H5V21.4H1.6Z'
const CUFF = 'M4.6 12.2A1.3 1.3 0 0 1 5.9 13.5V20.5A1.3 1.3 0 0 1 4.6 21.8A1.3 1.3 0 0 1 3.3 20.5V13.5A1.3 1.3 0 0 1 4.6 12.2Z'
const HEART = 'M12 9.6C9.4 7.8 7.8 6.6 7.8 4.9C7.8 3.7 8.7 2.8 9.8 2.8C10.8 2.8 11.5 3.4 12 4.2C12.5 3.4 13.2 2.8 14.2 2.8C15.3 2.8 16.2 3.7 16.2 4.9C16.2 6.6 14.6 7.8 12 9.6Z'
export default function render() {
  const lobe = (cx, x) => 4 - Math.sqrt(Math.max(0, 1.44 - (x - cx) ** 2))
  const top = x => x < 12 ? lobe(9.8, x) : lobe(14.2, x)
  const capL = snow(8.75, 10.85, top, { up: 0.95, dn: 0.55, maxDn: 0.8 })
  const capR = snow(13.15, 15.25, top, { up: 0.95, dn: 0.55, maxDn: 0.8, ph: 2 })
  return [
    ['defs', {}, [light(0, 5, 11, 14, 22), light(1, 7.8, 2.8, 12.5, 9.6), snowG(2, 1.6, 3.8)]],
    ['path', { d: SLEEVE, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: HAND, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: FINGERLINES, fill: 'none', stroke: C.ink, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: THUMB, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: HAND + THUMB, fill: url(0), class: 'wm-shine' }],
    ['path', { d: 'M8.4 15.4Q10.8 16.2 13.4 15.6', fill: 'none', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-opacity': 0.45, class: 'wm-k' }],
    ['path', { d: CUFF, fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: HEART, fill: C.c1, ...INK, class: 'wm-a' }],
    ['path', { d: HEART, fill: url(1), class: 'wm-shine' }],
    ...snowNodes(capL, 2), ...snowNodes(capR, 2),
    sparkle(20.2, 6.4, 1.4),
  ]
}
