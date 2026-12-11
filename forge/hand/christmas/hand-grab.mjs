// forge/hand/christmas/hand-grab.mjs — a closed gold fist from the front: four rounded knuckles on top with ink finger
// lines between them, the thumb wrapped across the front, a cream fur cuff on a cranberry sleeve and snow on two knuckles.
const NAME = 'hand-grab'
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
const cap2 = (x0, x1, y0, y1) => { const r = (x1 - x0) / 2; return `M${P(x0, y1)}V${num(y0 + r)}A${num(r)} ${num(r)} 0 0 1 ${P(x1, y0 + r)}V${num(y1)}Z` }
const FX = [5.4, 8.6, 11.8, 15, 18.2], FY = [6, 4.6, 4.9, 6.2]
const FINGERS = FX.slice(0, 4).map((x, i) => cap2(x, FX[i + 1], FY[i], 12)).join('')
const PALM = 'M5.4 9H18.2V14.6C18.2 17 16.6 18.8 14.2 18.8H9.6C7.2 18.8 5.4 17 5.4 14.6Z'
const THUMB = 'M4.2 14.2C4.2 12.4 5.6 11.2 7.4 11.2H13.2C14.3 11.2 15.1 12 15.1 13.1C15.1 14.2 14.3 15 13.2 15H9.6C8.6 16.6 7.2 17.4 6 17.2C4.8 16.9 4.2 15.8 4.2 14.2Z'
const SEP = 'M8.6 7.4V11.2M11.8 6.4V11.2M15 6.6V11.2'
const SLEEVE = 'M7 21H17V22.8H7Z'
const CUFF = 'M7.6 18.2H16.4A1.4 1.4 0 0 1 16.4 21H7.6A1.4 1.4 0 0 1 7.6 18.2Z'
export default function render() {
  const all = FINGERS + PALM
  const top = x => { const i = Math.max(0, Math.min(3, Math.floor((x - 5.4) / 3.2))), cx = FX[i] + 1.6, u = Math.min(1, Math.abs(x - cx) / 1.6); return FY[i] + 1.6 - 1.6 * Math.sqrt(1 - u * u) }
  const capA = snow(9.2, 11.2, top, { up: 0.85, dn: 0.5, maxDn: 0.7 })
  const capB = snow(12.4, 14.4, top, { up: 0.8, dn: 0.45, maxDn: 0.7, ph: 2 })
  return [
    ['defs', {}, [light(0, 4, 4, 13, 20), snowG(1, 2.6, 5.4)]],
    ['path', { d: SLEEVE, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: all, fill: C.ink, stroke: C.ink, 'stroke-width': 1.2, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: all, fill: C.c3, class: 'wm-k' }],
    ['path', { d: SEP, fill: 'none', stroke: C.ink, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: THUMB, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: 'M12.6 12.4V13.8', fill: 'none', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: all + THUMB, fill: url(0), class: 'wm-shine' }],
    ['path', { d: CUFF, fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: 'M9 19.6h.01M11.4 19.4h.01M13.8 19.7h.01', fill: 'none', stroke: C.tint, 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-k' }],
    ...snowNodes(capA, 1), ...snowNodes(capB, 1),
    sparkle(20.4, 4.6, 1.4),
  ]
}
