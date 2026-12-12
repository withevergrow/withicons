// forge/hand/christmas/tablet-smartphone.mjs — a landscape cranberry tablet with a cream screen, a home button and a
// snow cap, and a smaller pine phone standing in front with its own screen and home button; replaces the snowed-over block.
import { C, num, loopsD } from '../../styles/_christmas-core.mjs'

const N = 'tablet-smartphone'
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

const TAB = 'M3.5 3H15.5A2 2 0 0 1 17.5 5V12.5A2 2 0 0 1 15.5 14.5H3.5A2 2 0 0 1 1.5 12.5V5A2 2 0 0 1 3.5 3Z'
const TSCR = 'M5.4 5H15A.6 .6 0 0 1 15.6 5.6V11.9A.6 .6 0 0 1 15 12.5H5.4A.6 .6 0 0 1 4.8 11.9V5.6A.6 .6 0 0 1 5.4 5Z'
const PH = 'M15 10H20.5A1.6 1.6 0 0 1 22.1 11.6V20.6A1.6 1.6 0 0 1 20.5 22.2H15A1.6 1.6 0 0 1 13.4 20.6V11.6A1.6 1.6 0 0 1 15 10Z'
const PSCR = 'M15.2 11.6H20.3A.4 .4 0 0 1 20.7 12V18.6A.4 .4 0 0 1 20.3 19H15.2A.4 .4 0 0 1 14.8 18.6V12A.4 .4 0 0 1 15.2 11.6Z'
export default function render() {
  return [
    ['defs', {}, [light(0, 1.5, 3, 12, 14.5), snowGrad(1, 1.6, 4), light(2, 13.4, 10, 22.1, 22.2),
      ['linearGradient', { id: id(3), x1: 4.8, y1: 5, x2: 11, y2: 12.5, gradientUnits: 'userSpaceOnUse' }, [st(0.3, C.tint, 0), st(1, C.tint, 0.75)]]]],
    ['path', { d: TAB, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: TAB, fill: url(0), class: 'wm-shine' }],
    ['path', { d: TSCR, fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: TSCR, fill: url(3), class: 'wm-shine' }],
    ['path', { d: 'M6.3 9.4L9.6 6.1M6.3 7.1L7.3 6.1', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: disc(3.15, 8.75, 0.55), fill: C.c4, stroke: C.ink, 'stroke-width': 0.35, class: 'wm-k' }],
    ...snow(snowCap(rrTop(1.5, 17.5, 3, 2), 1.8, 17.2, { up: 1.1, dn: 0.7, drips: [{ x: 6.6, w: 0.7, l: 0.45 }] }), 1),
    ...holly(13.4, 2.8, 0.9),
    ['path', { d: PH, fill: C.c2, ...INK, class: 'wm-a' }],
    ['path', { d: PH, fill: url(2), class: 'wm-a wm-shine' }],
    ['path', { d: PSCR, fill: C.c4, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: 'M15.7 14.6L18 12.3', stroke: C.tint, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-a wm-shine' }],
    ['path', { d: disc(17.75, 20.6, 0.55), fill: C.c4, stroke: C.ink, 'stroke-width': 0.35, class: 'wm-a' }],
    spark(21.2, 4.4, 1.2),
  ]
}
