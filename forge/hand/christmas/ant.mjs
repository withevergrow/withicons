// forge/hand/christmas/ant.mjs — a side-on cranberry ant facing right: three separate rounded segments (big abdomen with
// a snow cap, small thorax, round head) with clear gaps, six thin ink legs, an eye, and two elbowed antennae with gold tips.
const NAME = 'ant'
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
const ABD = 'M2.4 14.2C2.4 12 4.2 10.8 6.2 10.8C8.2 10.8 9.6 12.2 9.6 14C9.6 15.8 8 17.2 5.8 17.2C3.8 17.2 2.4 16 2.4 14.2Z'
const THX = 'M10.4 13.4C10.4 12.4 11.2 11.8 12.1 11.8C13.1 11.8 13.8 12.5 13.8 13.4C13.8 14.4 13 15 12.1 15C11.2 15 10.4 14.4 10.4 13.4Z'
const HEAD = circ(16.7, 11.8, 2.25)
const WAIST = 'M9.4 14H10.6M13.6 13.2H14.6'
const NEAR = 'M12.8 14.6L15.2 16.6L16.6 20.4M12.1 15L12.5 17.6L11.8 20.6M11.4 14.6L9.4 16.8L7.6 20.2'
const FAR = 'M13 14.4L16.4 16.2L18 19.8M12.4 14.8L13.6 17.4L13.2 20.2M11.6 14.6L10.6 16.6L9.4 19.6'
const ANT = 'M16.6 9.6L17.2 6.6L19.8 4.6M17.8 9.8L19.4 7.6L21.8 7'
export default function render() {
  const top = x => { const u = (x - 6) / 3.6; return 14 - 3.2 * Math.sqrt(Math.max(0, 1 - u * u)) }
  const cap = snow(3.8, 8.4, top, { up: 1, dn: 0.6, maxDn: 0.9 })
  const legs = { fill: 'none', stroke: C.ink, 'stroke-width': 0.85, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  return [
    ['defs', {}, [light(0, 2.4, 9, 12, 18), snowG(1, 9.4, 11.6)]],
    ...line2(FAR, C.shadow, 0.5, 'wm-k', 0.6),
    ['path', { d: WAIST, ...legs, 'stroke-width': 0.7, class: 'wm-k' }],
    ...line2(ANT, C.c1, 0.5, 'wm-a', 0.6),
    ['path', { d: circ(19.8, 4.6, 0.6) + circ(21.8, 7, 0.6), fill: C.c3, stroke: C.ink, 'stroke-width': 0.35, class: 'wm-a' }],
    ['path', { d: ABD + THX + HEAD, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: ABD + THX + HEAD, fill: url(0), class: 'wm-shine' }],
    ['path', { d: 'M4.6 14.4Q6 15.6 8 14.8M5.2 12.8Q6.8 13.6 8.6 13', fill: 'none', stroke: C.shadow, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-k' }],
    ...line2(NEAR, C.c1, 0.55, 'wm-k', 0.65),
    ['path', { d: circ(17.5, 11.4, 0.62), fill: C.ink, class: 'wm-k' }],
    ['path', { d: circ(17.7, 11.2, 0.22), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: 'M18.6 13L19.4 13.8', ...legs, 'stroke-width': 0.6, class: 'wm-k' }],
    ...snowNodes(cap, 1),
    sparkle(4.2, 5.2, 1.4),
  ]
}
