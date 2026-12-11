// forge/hand/suite/skateboard.mjs — a skateboard side-on: a thick blue deck with kicked-up nose and tail, two light trucks and
// two small violet wheels beneath; the generated drawing was a thin curve on oversized wheels.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'skateboard'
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
const DECK = 'M2.6 8.6C3.3 8.3 4 8.6 4.25 9.3C4.7 10.5 5.5 11 6.75 11H17.25C18.5 11 19.3 10.5 19.75 9.3C20 8.6 20.7 8.3 21.4 8.6C22.1 8.9 22.3 9.6 22 10.4C21.2 12.4 19.6 13.5 17.25 13.5H6.75C4.4 13.5 2.8 12.4 2 10.4C1.7 9.6 1.9 8.9 2.6 8.6Z'
const TRUCKS = 'M5.25 13.25H9.25L8.4 15.25H6.1ZM14.75 13.25H18.75L17.9 15.25H15.6Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2, 8.5, 22, 13.5), lipG(2, 'c2'), sheenG(3, 4.5, 14.5, 19.5, 19.5)]],
    ['path', { d: TRUCKS, fill: col('c4'), class: 'wm-k' }],
    ...plane('M7.25 14.75A2.25 2.25 0 1 1 7.25 19.25A2.25 2.25 0 1 1 7.25 14.75Z', 'c2', 2, 3, 'wm-a'),
    ...plane('M16.75 14.75A2.25 2.25 0 1 1 16.75 19.25A2.25 2.25 0 1 1 16.75 14.75Z', 'c2', 2, 3, 'wm-a'),
    ['circle', { cx: 7.25, cy: 17, r: 0.8, fill: col('tint'), class: 'wm-a' }],
    ['circle', { cx: 16.75, cy: 17, r: 0.8, fill: col('tint'), class: 'wm-a' }],
    ...plane(DECK, 'c1', 0, 1, 'wm-k'),
    line('M6.75 12.25H17.25', 'edge', 0.8, 'wm-k', 0.55),
  ]
}
