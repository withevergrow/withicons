// forge/hand/christmas/kayak.mjs — a long pointed cranberry kayak seen from above with a cream-rimmed cockpit and a snowy
// deck stripe, crossed by a gold double-bladed paddle; replaces the leaf-like green blob.
import { C, num, loopsD } from '../../styles/_christmas-core.mjs'

const N = 'kayak'
const id = n => `wg-christmas-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const disc = (cx, cy, r) => `M${num(cx - r)} ${num(cy)}a${num(r)} ${num(r)} 0 1 0 ${num(2 * r)} 0a${num(r)} ${num(r)} 0 1 0 ${num(-2 * r)} 0z`
// the style's warm light over a box: shine top-left, shade bottom-right
const light = (n, x1, y1, x2, y2) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' },
  [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]]
const snowGrad = (n, y0, y1) => ['linearGradient', { id: id(n), x1: 0, y1: y0, x2: 0, y2: y1, gradientUnits: 'userSpaceOnUse' }, [st(0.25, C.shine), st(1, C.tint)]]
const ROUND = { 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
// a limb, rod or rail: an ink tube with a coloured core of width w
const tube = (d, w, paint, cls = 'wm-k') => [
  ['path', { d, stroke: C.ink, 'stroke-width': num(w + 1.2), ...ROUND, class: cls }],
  ['path', { d, stroke: paint, 'stroke-width': w, ...ROUND, class: cls }]]
// overlapping shapes merged into one outlined silhouette: every ink outline first, then every fill
const mass = (ds, paint, cls = 'wm-k') => [
  ...ds.map(d => ['path', { d, fill: C.ink, stroke: C.ink, 'stroke-width': 1.2, 'stroke-linejoin': 'round', class: cls }]),
  ...ds.map(d => ['path', { d, fill: paint, class: cls }])]
// a snow cap resting on the surface y = top(x): thick on flats, thin on steep sides and at the ends, soft drips
function snowCap(top, xa, xb, { up = 1.2, dn = 0.75, drips = [], ph = 0.7, ph2 = 2.1, taper = 1.1 } = {}) {
  const U = [], D = []
  for (let x = xa; x <= xb + 1e-6; x += 0.25) {
    const s = Math.abs(top(x + 0.4) - top(x - 0.4)) / 0.8
    const e = Math.max(0, Math.min(1, (x - xa) / taper, (xb - x) / taper))
    const q = Math.sqrt(Math.max(0, Math.min(1, 1 - (s - 0.5) / 1.1)) * e * e * (3 - 2 * e))
    let d = dn * q * (1 + 0.18 * Math.sin(x * 2.1 + ph2))
    for (const p of drips) { const u = (x - p.x) / p.w; if (Math.abs(u) < 1) d = Math.max(d, dn * q + p.l * q * Math.sqrt(1 - u * u)) }
    U.push([x, top(x) - up * q * (1 + 0.1 * Math.sin(x * 1.4 + ph))]); D.push([x, top(x) + d])
  }
  return {
    cap: loopsD([[...U, ...D.slice().reverse()]]),
    shadow: loopsD([[...U.map(([x]) => [x, top(x) + 0.05]), ...D.map(([x, y]) => [x, y + 0.42]).reverse()]]),
  }
}
const snow = (s, g) => [
  ['path', { d: s.shadow, fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-deco' }],
  ['path', { d: s.cap, fill: url(g), stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round', class: 'wm-deco' }]]
// top edge of a rounded rectangle, and of a circle
const rrTop = (x0, x1, y, r) => x => { const dx = x < x0 + r ? x0 + r - x : x > x1 - r ? x - (x1 - r) : 0; return y + r - Math.sqrt(Math.max(0, r * r - Math.min(dx, r) ** 2)) }
const cTop = (cx, cy, r) => x => cy - Math.sqrt(Math.max(0, r * r - (x - cx) ** 2))
// the style's holly sprig: two wavy pointed leaves and three berries
function holly(x, y, s = 1) {
  const leaf = dir => {
    const a = dir > 0 ? -0.32 : Math.PI + 0.32, ca = Math.cos(a), sa = Math.sin(a), L = 2.05 * s, W = 0.62 * s
    const p0 = [x + ca * 0.25 * s, y + sa * 0.25 * s], tip = [x + ca * L, y + sa * L]
    const pt = (t, side) => { const w = W * Math.sin(Math.PI * t) * (1 + 0.28 * Math.cos(t * Math.PI * 4)); return [p0[0] + (tip[0] - p0[0]) * t - sa * w * side, p0[1] + (tip[1] - p0[1]) * t + ca * w * side] }
    const P = []
    for (let k = 0; k <= 8; k++) P.push(pt(k / 8, 1))
    for (let k = 7; k >= 1; k--) P.push(pt(k / 8, -1))
    return P
  }
  const b = 0.46 * s
  return [
    ['path', { d: loopsD([leaf(1), leaf(-1)]), fill: C.c2, stroke: C.ink, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: disc(x - 0.42 * s, y + 0.18 * s, b) + disc(x + 0.42 * s, y + 0.18 * s, b) + disc(x, y - 0.42 * s, b), fill: C.c1, stroke: C.ink, 'stroke-width': 0.28, class: 'wm-deco' }],
    ['path', { d: disc(x - 0.12 * s, y - 0.58 * s, 0.13 * s), fill: C.shine, class: 'wm-deco' }],
  ]
}
// the gold sparkle
const spark = (x, y, r = 1.2) => { const q = r * 0.22, P = (a, b) => `${num(a)} ${num(b)}`
  return ['path', { d: `M${P(x, y - r)}Q${P(x + q, y - q)} ${P(x + r, y)}Q${P(x + q, y + q)} ${P(x, y + r)}Q${P(x - q, y + q)} ${P(x - r, y)}Q${P(x - q, y - q)} ${P(x, y - r)}z`,
    fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }] }

const HULL = 'M2.6 21.4C5.1 11.1 11.1 5.1 21.4 2.6C18.9 12.9 12.9 18.9 2.6 21.4Z'
function ellipse(cx, cy, rx, ry, a) {
  const ca = Math.cos(a), sa = Math.sin(a), k = 0.5523
  const p = (u, v) => `${num(cx + u * ca - v * sa)} ${num(cy + u * sa + v * ca)}`
  return `M${p(rx, 0)}C${p(rx, k * ry)} ${p(k * rx, ry)} ${p(0, ry)}C${p(-k * rx, ry)} ${p(-rx, k * ry)} ${p(-rx, 0)}` +
    `C${p(-rx, -k * ry)} ${p(-k * rx, -ry)} ${p(0, -ry)}C${p(k * rx, -ry)} ${p(rx, -k * ry)} ${p(rx, 0)}Z`
}
export default function render() {
  const A = -Math.PI / 4, B = Math.PI / 4
  const blades = ellipse(5, 5, 2.4, 1.2, B) + ellipse(19, 19, 2.4, 1.2, B)
  return [
    ['defs', {}, [light(0, 5, 5, 19, 19), light(1, 2, 2, 22, 22)]],
    ['path', { d: HULL, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: HULL, fill: url(0), class: 'wm-shine' }],
    ['path', { d: 'M5.4 18.6L8.2 15.8M15.8 8.2L18.6 5.4', stroke: C.c4, 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-dasharray': '1.4 1.2', class: 'wm-k' }],
    ['path', { d: ellipse(12, 12, 3.4, 2, A), fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: ellipse(12.15, 12.15, 2.6, 1.3, A), fill: C.shadow, 'fill-opacity': 0.75, class: 'wm-k' }],
    ...tube('M6.6 6.6L17.4 17.4', 0.9, C.c3, 'wm-a'),
    ['path', { d: blades, fill: C.c3, ...INK, class: 'wm-a' }],
    ['path', { d: blades, fill: url(1), class: 'wm-a wm-shine' }],
    spark(20.4, 10.4, 1.2),
  ]
}
