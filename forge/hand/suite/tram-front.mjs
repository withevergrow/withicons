// forge/hand/suite/tram-front.mjs — a tram head-on: a rounded blue car with a wide windscreen and two headlights, a tall violet
// pantograph reaching up to an overhead wire, and a rail line beneath; the generated drawing read as a bus on legs.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'tram-front'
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
const BODY = 'M8 8H16C18 8 19 9.25 19 11.25V18A2 2 0 0 1 17 20H7A2 2 0 0 1 5 18V11.25C5 9.25 6 8 8 8Z'
const RAIL = rr(2.5, 21.25, 19, 1.25, 0.625)

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 5, 8, 19, 20), lipG(2, 'c2'), sheenG(3, 2.5, 20, 21.5, 22.5)]],
    // overhead wire and pantograph
    line('M2.5 2.25H21.5', 'c2', 1, 'wm-k'),
    line('M9.5 2.75H14.5M10.25 7.5L13.5 5.25L10.75 2.75', 'c2', 1.3, 'wm-k'),
    // bogie and rail
    ['path', { d: 'M8 19.5H16V20.25A.75 .75 0 0 1 15.25 21H8.75A.75 .75 0 0 1 8 20.25Z', fill: col('c2'), class: 'wm-k' }],
    ...plane(RAIL, 'c2', 2, 3, 'wm-k'),
    ...plane(BODY, 'c1', 0, 1, 'wm-k'),
    // windscreen with a route sign strip, headlights
    ['path', { d: rr(7, 10, 10, 4.75, 1.25), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: rr(9.5, 8.6, 5, 0.9, 0.45), fill: col('edge'), 'fill-opacity': 0.8, class: 'wm-k' }],
    ['circle', { cx: 8.5, cy: 17.25, r: 1.15, fill: col('edge'), class: 'wm-k' }],
    ['circle', { cx: 15.5, cy: 17.25, r: 1.15, fill: col('edge'), class: 'wm-k' }],
    ['path', { d: 'M11 17.25H13', fill: 'none', stroke: col('shadow'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.35, class: 'wm-k' }],
  ]
}
