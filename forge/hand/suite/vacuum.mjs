// forge/hand/suite/vacuum.mjs — a canister vacuum cleaner: an upright blue cylinder with a violet lid and a wheel, a violet
// hose arcing to a rigid wand that ends in a wide floor nozzle; the generated dome-and-pipe read as a mop or a bucket.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'vacuum'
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
const BODY = rr(2.5, 7.5, 8.5, 12, 2.5)
const LID = 'M4.5 5.25H9A2 2 0 0 1 11 7.25V9H2.5V7.25A2 2 0 0 1 4.5 5.25Z'
const NOZZLE = rr(13.5, 18.25, 8.5, 2.75, 1.375)

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2.5, 5.25, 22, 21), lipG(2, 'c2'), sheenG(3, 2.5, 5.25, 11, 9), lipG(4, 'c4')]],
    // hose (moving part) and wand
    ...bar('M10.25 12.5C14.5 12.5 13 4.5 17 4.5', 'c2', 1.8, 2, 3, 'wm-a'),
    ...bar('M17 4.5L18.25 18.25', 'c4', 1.9, 4, 1, 'wm-k'),
    ...plane(NOZZLE, 'c1', 0, 1, 'wm-k'),
    line('M15.25 20.25H20.25', 'edge', 0.8, 'wm-k', 0.6),
    ...plane(BODY, 'c1', 0, 1, 'wm-k'),
    ...plane(LID, 'c2', 2, 3, 'wm-k'),
    // dust window and wheel
    ['path', { d: rr(4.25, 11, 5, 4.5, 1.25), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M5.25 14.5H8.25V13.75H5.25Z', fill: col('c4'), class: 'wm-k' }],
    ['circle', { cx: 6.75, cy: 20, r: 2.25, fill: col('c2'), class: 'wm-k' }],
    ['circle', { cx: 6.75, cy: 20, r: 0.8, fill: col('tint'), class: 'wm-k' }],
    line('M3.5 9.9V11.5', 'shine', 0.7, 'wm-shine', 0.5),
  ]
}
