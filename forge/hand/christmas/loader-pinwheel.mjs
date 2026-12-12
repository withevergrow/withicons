// forge/hand/christmas/loader-pinwheel.mjs — a paper pinwheel loader: four curled blades in cranberry, gold, pine and gold
// around a gold centre pin, each with a shaded fold and a deep ink outline, so the spin reads on white and on dark.
const NAME = 'loader-pinwheel'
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
// one blade (k quarter turns clockwise): from the hub up the straight edge to the tip, then a curl back to the hub
const ROT = (k, [x, y]) => { const a = k * Math.PI / 2, c = Math.round(Math.cos(a)), s = Math.round(Math.sin(a)); return [12 + (x - 12) * c - (y - 12) * s, 12 + (x - 12) * s + (y - 12) * c] }
const blade = k => { const p = q => P(...ROT(k, q)); return `M${p([12, 12])}L${p([12, 2.2])}C${p([15.8, 2.2])} ${p([19, 4.4])} ${p([20, 7.6])}C${p([17.2, 7.4])} ${p([14, 9.2])} ${p([12, 12])}Z` }
const fold = k => { const p = q => P(...ROT(k, q)); return `M${p([12, 12])}L${p([12, 2.2])}C${p([14.2, 2.2])} ${p([16.2, 3])} ${p([17.6, 4.4])}Z` }
const COLS = [C.c1, C.c3, C.c2, C.c3]
export default function render() {
  const out = [['defs', {}, [['linearGradient', { id: id(0), x1: 3, y1: 3, x2: 21, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine, 0.3), st(0.45, C.shine, 0), st(0.6, C.shadow, 0), st(1, C.shadow, 0.22)]]]]]
  for (let k = 0; k < 4; k++) {
    out.push(['path', { d: blade(k), fill: COLS[k], ...INK, 'stroke-width': 0.75, class: 'wm-k' }])
    out.push(['path', { d: fold(k), fill: C.shadow, 'fill-opacity': 0.28, class: 'wm-k' }])
  }
  const all = [0, 1, 2, 3].map(blade).join('')
  out.push(['path', { d: all, fill: url(0), class: 'wm-shine' }])
  out.push(['path', { d: [0, 1, 2, 3].map(k => line([ROT(k, [12, 12]), ROT(k, [12, 2.2])])).join(''), fill: 'none', ...INK, 'stroke-width': 0.75, 'stroke-linecap': 'round', class: 'wm-k' }])
  out.push(['path', { d: circ(12, 12, 1.7), fill: C.c3, ...INK, class: 'wm-k' }])
  out.push(['path', { d: circ(11.6, 11.6, 0.5), fill: C.shine, 'fill-opacity': 0.85, class: 'wm-shine' }])
  return out
}
