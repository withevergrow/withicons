// forge/hand/suite/iron.mjs — a clothes iron side-on, nose to the left: a blue body on a pointed violet soleplate, a violet
// handle arch on top, a temperature dial and a burst of steam above the nose; the generated drawing was a flat mound.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'iron'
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
const BODY = 'M3.25 16.25C4 12.5 7.25 10 11.75 10H19A2.5 2.5 0 0 1 21.5 12.5V16.25Z'
const SOLE = 'M3.25 16.25H21.5V17.75A1.5 1.5 0 0 1 20 19.25H2.25C2.25 18.25 2.6 17.1 3.25 16.25Z'
const HANDLE = 'M9.5 10.75V8.5A3.5 3.5 0 0 1 13 5H19A2.5 2.5 0 0 1 21.5 7.5V10.75H19.25V8.25A1 1 0 0 0 18.25 7.25H13.25A1.5 1.5 0 0 0 11.75 8.75V10.75Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2.25, 10, 21.5, 19.25), lipG(2, 'c2'), sheenG(3, 9.5, 5, 21.5, 10.75)]],
    ...plane(HANDLE, 'c2', 2, 3, 'wm-k'),
    ...plane(SOLE, 'c2', 2, 1, 'wm-k'),
    ...plane(BODY, 'c1', 0, 1, 'wm-k'),
    // dial with a warm marker, waterline seam
    ['circle', { cx: 15, cy: 13.1, r: 1.6, fill: col('edge'), class: 'wm-k' }],
    ['circle', { cx: 15, cy: 12.35, r: 0.5, fill: col('accent'), class: 'wm-k' }],
    ['path', { d: 'M7.5 12.4C8.5 11.75 9.75 11.4 11 11.4', fill: 'none', stroke: col('shine'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-shine' }],
    // steam
    line('M3.75 8.75C2.9 7.75 4.6 6.75 3.75 5.75C3.2 5.1 3.6 4.4 4 4M6.75 8.75C5.9 7.75 7.6 6.75 6.75 5.75C6.2 5.1 6.6 4.4 7 4', 'c4', 1.4, 'wm-a'),
  ]
}
