// forge/hand/christmas/bug-off.mjs — the christmas bug (cranberry shell, pine head and legs, ink seam) crossed by one clean
// cranberry slash with a cream gap, the same slash as the other -off icons. Replaces the generated washed-out fragments.
// Roles: shell c1, head + legs c2, seam + outlines ink, slash c1 with c4 gap, snow shine->tint. Motion: seam + antennae wm-a, slash wm-s.
import { C, num } from '../../styles/_christmas-core.mjs'

const id = n => `wg-christmas-${NAME}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (a, b) => `${num(a)} ${num(b)}`
const poly = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L') + 'Z'
const circ = (cx, cy, r) => `M${P(cx - r, cy)}a${num(r)} ${num(r)} 0 1 0 ${num(2 * r)} 0a${num(r)} ${num(r)} 0 1 0 ${num(-2 * r)} 0z`
const rr = (x0, y0, x1, y1, r) => `M${P(x0 + r, y0)}H${num(x1 - r)}A${num(r)} ${num(r)} 0 0 1 ${P(x1, y0 + r)}V${num(y1 - r)}A${num(r)} ${num(r)} 0 0 1 ${P(x1 - r, y1)}H${num(x0 + r)}A${num(r)} ${num(r)} 0 0 1 ${P(x0, y1 - r)}V${num(y0 + r)}A${num(r)} ${num(r)} 0 0 1 ${P(x0 + r, y0)}Z`
const sparkle = (x, y, r) => { const q = r * 0.22; return ['path', { d: `M${P(x, y - r)}Q${P(x + q, y - q)} ${P(x + r, y)}Q${P(x + q, y + q)} ${P(x, y + r)}Q${P(x - q, y + q)} ${P(x - r, y)}Q${P(x - q, y - q)} ${P(x, y - r)}z`, fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }] }
const light = (n, x1, y1, x2, y2) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' },
  [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]]
const snowG = (n, y1, y2) => ['linearGradient', { id: id(n), x1: 0, y1, x2: 0, y2, gradientUnits: 'userSpaceOnUse' }, [st(0.25, C.shine), st(1, C.tint)]]
// a snow cap resting on the surface top(x) between xa and xb: thick in the middle, thinning to nothing, soft drips
function snow(xa, xb, top, { up = 1.1, dn = 0.7, drips = [], ph = 0.7, maxDn = 1.2 } = {}) {
  const n = 24, U = [], L = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = xa + (xb - xa) * t, e = Math.pow(Math.sin(Math.PI * t), 0.45)
    let d = dn * e * (1 + 0.16 * Math.sin(x * 2.1 + ph))
    for (const [cx, w, l] of drips) { const u = (x - cx) / w; if (Math.abs(u) < 1) d = Math.max(d, (dn + l * Math.sqrt(1 - u * u)) * e) }
    U.push([x, top(x) - up * e * (1 + 0.08 * Math.sin(x * 1.4 + ph))]); L.push([x, top(x) + Math.min(d, maxDn)])
  }
  return [...U, ...L.reverse().slice(1, -1)]
}
const snowNodes = (cap, n) => [
  ['path', { d: poly(cap.map(([x, y]) => [x, y + 0.36])), fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-deco' }],
  ['path', { d: poly(cap), fill: url(n), stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round', class: 'wm-deco' }],
]
// an ink-cased stroke: ink underneath, colour on top
const line2 = (d, col, w, cls, extra = {}) => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': num(w + 1.2), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra, class: cls }],
  ['path', { d, fill: 'none', stroke: col, 'stroke-width': num(w), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra, class: cls }],
]
// the style's holly sprig: two leaves and three berries
const holly = (x, y) => [
  ['path', { d: `M${P(x, y)}q-1 -1.1 -2.2 -.5q.5 1.2 2.2 .5zM${P(x, y)}q1 -1.1 2.2 -.5q-.5 1.2 -2.2 .5z`, fill: C.c2, stroke: C.ink, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ['circle', { cx: num(x - 0.45), cy: num(y + 0.15), r: 0.55, fill: C.c1, stroke: C.ink, 'stroke-width': 0.28, class: 'wm-deco' }],
  ['circle', { cx: num(x + 0.45), cy: num(y + 0.15), r: 0.55, fill: C.c1, stroke: C.ink, 'stroke-width': 0.28, class: 'wm-deco' }],
  ['circle', { cx: num(x), cy: num(y - 0.55), r: 0.55, fill: C.c1, stroke: C.ink, 'stroke-width': 0.28, class: 'wm-deco' }],
]

const NAME = 'bug-off'
const SHELL = 'M7 11.75A2 2 0 0 1 9 9.75H15A2 2 0 0 1 17 11.75V15A5 5 0 0 1 7 15Z'
const HR = 2.85, HY = 8.75
const HEAD = `M${12 - HR} ${HY}A${HR} ${HR} 0 0 1 ${12 + HR} ${HY}Z`
const LEGS = 'M8 12.25L3.75 10.5M8 15.5H3.25M9.25 18.25L5.75 20.75M16 12.25L20.25 10.5M16 15.5H20.75M14.75 18.25L18.25 20.75'
const ANTENNAE = 'M10.6 6.6L8.6 3.6M13.4 6.6L15.4 3.6'
const SL = 'M3.5 3.5L20.5 20.5'
export default function render() {
  const top = x => HY - Math.sqrt(Math.max(0, HR * HR - (x - 12) ** 2))
  const cap = snow(10.05, 13.95, top, { up: 1.05, dn: 0.6, maxDn: 1.1 })
  const line = { fill: 'none', stroke: C.ink, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  return [
    ['defs', {}, [light(0, 7, 5.9, 12.5, 20), snowG(1, 4.8, 7.2)]],
    ['path', { d: LEGS, ...line, 'stroke-width': 2.3, class: 'wm-k' }],
    ['path', { d: LEGS, ...line, stroke: C.c2, 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: ANTENNAE, ...line, 'stroke-width': 2.1, class: 'wm-a' }],
    ['path', { d: ANTENNAE, ...line, stroke: C.c2, 'stroke-width': 0.9, class: 'wm-a' }],
    ['path', { d: HEAD, fill: C.c2, ...INK, class: 'wm-k' }],
    ['path', { d: SHELL, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: HEAD + SHELL, fill: url(0), class: 'wm-shine' }],
    ['path', { d: 'M12 10.05V19.7', ...line, 'stroke-width': 0.9, class: 'wm-a' }],
    ...snowNodes(cap, 1),
    // the slash: a cream gap over the bug, then the ink-cased cranberry bar
    ['path', { d: 'M6.6 6.6L18.2 18.2', fill: 'none', stroke: C.c4, 'stroke-width': 4.6, 'stroke-linecap': 'round', class: 'wm-s' }],
    ...line2(SL, C.c1, 2.2, 'wm-s'),
    ['path', { d: 'M4.6 4.2L9 8.6', fill: 'none', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-shine' }],
  ]
}
