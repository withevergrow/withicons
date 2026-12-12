// forge/hand/suite/person-dancing.mjs — a dancer mid-move: solid blue head and torso, one violet arm flung up and one out, a
// kicked leg and a planted leg in bold strokes, with a small sparkle; the generated figure was spindly and light.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'person-dancing'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
const r2 = v => Math.round(v * 100) / 100
// move an absolute path (M L H V C Q A Z, numbers space-separated) down by dy: the depth lip
const YS = { M: [1], L: [1], H: [], V: [0], C: [1, 3, 5], Q: [1, 3], A: [6], Z: [] }, PER = { M: 2, L: 2, H: 1, V: 1, C: 6, Q: 4, A: 7, Z: 1 }
const shift = (d, dy = 0.6) => d.replace(/([MLHVCQAZ])([^MLHVCQAZ]*)/g, (_, c, args) => {
  const n = (args.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((v, i) => YS[c].includes(i % PER[c]) ? r2(v + dy) : v).join(' ')
})
const rr = (x, y, w, h, r) => `M${r2(x + r)} ${y}H${r2(x + w - r)}A${r} ${r} 0 0 1 ${r2(x + w)} ${r2(y + r)}V${r2(y + h - r)}A${r} ${r} 0 0 1 ${r2(x + w - r)} ${r2(y + h)}H${r2(x + r)}A${r} ${r} 0 0 1 ${x} ${r2(y + h - r)}V${r2(y + r)}A${r} ${r} 0 0 1 ${r2(x + r)} ${y}Z`
// a flat plane: depth lip, base colour, sheen
const plane = (d, role, lip, sheen, cls = 'wm-k', extra = {}) => [
  ['path', { d: shift(d), fill: url(lip), class: 'wm-shadow', ...extra }],
  ['path', { d, fill: col(role), class: cls, ...extra }],
  ['path', { d, fill: url(sheen), class: cls, ...extra }],
]
// a thick stroked bar painted like a plane
const bar = (d, role, w, lip, sheen, cls = 'wm-k') => {
  const s = { fill: 'none', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  return [
    ['path', { d: shift(d), stroke: url(lip), class: 'wm-shadow', ...s }],
    ['path', { d, stroke: col(role), class: cls, ...s }],
    ['path', { d, stroke: url(sheen), class: cls, ...s }],
  ]
}
const line = (d, role, w, cls = 'wm-k', op) => ['path', { d, fill: 'none', stroke: col(role), 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }), class: cls }]
const TORSO = 'M11.35 7.9C12.15 7.5 13.85 7.6 14.4 8.4C14.9 9.2 14.4 12.6 13.9 13.9C13.4 15.1 10.9 15 10.6 13.6C10.3 12.2 10.4 8.4 11.35 7.9Z'
const SPARK = 'M5 2.5L5.5 4L7 4.5L5.5 5L5 6.5L4.5 5L3 4.5L4.5 4Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 8, 2, 20, 22), lipG(2, 'c2'), sheenG(3, 4, 2, 20, 14)]],
    // arms (back plane): one flung up-right, one out to the left
    ...bar('M13.6 9L16.6 7L18.6 3.25', 'c2', 2.2, 2, 3, 'wm-k'),
    ...bar('M11.6 9.5L8.6 11.25L5.4 10', 'c2', 2.2, 2, 3, 'wm-k'),
    // legs: planted leg, kicked leg
    ...bar('M11.6 13.6L10.4 17.4L11.4 21.25', 'c1', 2.6, 0, 1, 'wm-k'),
    ...bar('M13 13.8L16.6 15.6L19.6 14.1', 'c1', 2.6, 0, 1, 'wm-k'),
    ...plane(TORSO, 'c1', 0, 1, 'wm-k'),
    ...plane('M12.75 1.75A2.5 2.5 0 1 1 12.75 6.75A2.5 2.5 0 1 1 12.75 1.75Z', 'c1', 0, 1, 'wm-k'),
    ['path', { d: SPARK, fill: col('accent'), class: 'wm-deco' }],
    ['circle', { cx: 19.5, cy: 19.25, r: 0.9, fill: col('accent'), class: 'wm-deco' }],
  ]
}
