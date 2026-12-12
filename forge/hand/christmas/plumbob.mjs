// forge/hand/christmas/plumbob.mjs — a floating faceted crystal: a tall slim double pyramid turned a little, a lit lime
// facet left of the centre ridge and a deep green facet right, a girdle where the taller upper pyramid meets the lower,
// a thin bright edge on the lit ridge and a gold sparkle. Vivid green by default; every tone is a role variable.
const NAME = 'plumbob'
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
// green fallbacks: the default gem is green, palettes still recolour it through the roles
const G = {
  hi: 'var(--with-christmas-c3, #B9F26A)',   // lit lime facet
  mid: 'var(--with-christmas-c2, #2DB24C)',  // mid green
  deep: 'var(--with-christmas-c2, #137A33)', // deep facet (darkened again by the ink veil below)
}
const T = [12.4, 1.4], B = [12.4, 22.6]          // apexes
const L = [6.4, 13], R = [17.8, 13], F = [11.2, 13.9] // girdle: left, right, front ridge point
export default function render() {
  const UL = poly([T, L, F]), UR = poly([T, F, R]), LL = poly([L, B, F]), LR = poly([F, B, R])
  const ALL = poly([T, R, B, L])
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 7, y1: 3, x2: 11, y2: 13.5, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine, 0.55), st(0.55, C.shine, 0.12), st(1, C.shine, 0)]],
      ['linearGradient', { id: id(1), x1: 12, y1: 13, x2: 15, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, C.ink, 0.1), st(1, C.ink, 0.45)]],
    ]],
    ['path', { d: ALL, fill: G.mid, class: 'wm-k' }],
    ['path', { d: UL, fill: G.hi, class: 'wm-k' }],
    ['path', { d: UL, fill: url(0), class: 'wm-shine' }],
    ['path', { d: UR, fill: G.mid, class: 'wm-k' }],
    ['path', { d: LL, fill: G.mid, class: 'wm-k' }],
    ['path', { d: LL, fill: C.shine, 'fill-opacity': 0.14, class: 'wm-shine' }],
    ['path', { d: LR, fill: G.deep, class: 'wm-k' }],
    ['path', { d: LR + UR, fill: url(1), class: 'wm-k' }],
    // facet seams and the outline
    ['path', { d: line([T, F, B]) + line([L, F, R]), fill: 'none', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', 'stroke-opacity': 0.7, class: 'wm-k' }],
    ['path', { d: ALL, fill: 'none', stroke: C.ink, 'stroke-width': 0.7, 'stroke-linejoin': 'round', class: 'wm-k' }],
    // a thin bright edge on the lit ridge and along the upper left edge
    ['path', { d: line([[12.2, 2.8], [11.3, 12.6]]), fill: 'none', stroke: C.shine, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: line([[11.5, 3.6], [7.7, 11.6]]), fill: 'none', stroke: C.shine, 'stroke-width': 0.4, 'stroke-linecap': 'round', 'stroke-opacity': 0.65, class: 'wm-shine' }],
    sparkle(19.4, 5.2, 1.5),
    sparkle(5.2, 18.6, 0.95),
  ]
}
