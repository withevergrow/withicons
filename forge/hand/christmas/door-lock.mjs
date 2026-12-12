// forge/hand/christmas/door-lock.mjs — a cranberry panelled door in a gold frame with a knob and a snow-capped lintel,
// plus a pine padlock badge with a gold shackle at the lower right; replaces the gold slab that read as neither.
import { C, num, loopsD } from '../../styles/_christmas-core.mjs'

const N = 'door-lock'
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

const FRAME = 'M3.5 21.5V4.5A2 2 0 0 1 5.5 2.5H15.5A2 2 0 0 1 17.5 4.5V21.5Z'
const DOOR = 'M5.6 21.5V5.2A.6 .6 0 0 1 6.2 4.6H14.8A.6 .6 0 0 1 15.4 5.2V21.5Z'
const PANELS = 'M8.4 6.4H13.4A.5 .5 0 0 1 13.9 6.9V10.9A.5 .5 0 0 1 13.4 11.4H8.4A.5 .5 0 0 1 7.9 10.9V6.9A.5 .5 0 0 1 8.4 6.4Z' +
  'M8.4 13.2H12.4A.5 .5 0 0 1 12.9 13.7V19.4A.5 .5 0 0 1 12.4 19.9H8.4A.5 .5 0 0 1 7.9 19.4V13.7A.5 .5 0 0 1 8.4 13.2Z'
const LOCK = 'M15.8 16H21.2A1.2 1.2 0 0 1 22.4 17.2V21A1.2 1.2 0 0 1 21.2 22.2H15.8A1.2 1.2 0 0 1 14.6 21V17.2A1.2 1.2 0 0 1 15.8 16Z'
const SHACKLE = 'M16.6 16V14.6A1.9 1.9 0 0 1 20.4 14.6V16'
export default function render() {
  return [
    ['defs', {}, [light(0, 3.5, 2.5, 13, 21.5), snowGrad(1, 1.2, 3.6), light(2, 14.6, 12.7, 22.4, 22.2)]],
    ['path', { d: FRAME, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: DOOR, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: PANELS, fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-k' }],
    ['path', { d: 'M8.4 6.9H13.3M8.4 13.7H12.3', stroke: C.shine, 'stroke-width': 0.45, 'stroke-opacity': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: FRAME, fill: url(0), class: 'wm-shine' }],
    ['path', { d: disc(6.75, 13.4, 0.8), fill: C.c3, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ...snow(snowCap(rrTop(3.5, 17.5, 2.5, 2), 3.8, 17.2, { up: 1.1, dn: 0.75, drips: [{ x: 13.2, w: 0.7, l: 0.5 }] }), 1),
    ...holly(6.3, 2.3, 0.95),
    ...tube(SHACKLE, 1.2, C.c3, 'wm-a'),
    ['path', { d: LOCK, fill: C.c2, ...INK, class: 'wm-s' }],
    ['path', { d: LOCK, fill: url(2), class: 'wm-s wm-shine' }],
    ['path', { d: disc(18.5, 18.5, 0.75) + 'M18.1 18.9H18.9L19.15 20.7H17.85Z', fill: C.c4, stroke: C.ink, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-s' }],
  ]
}
