// forge/hand/suite/hand-helping.mjs — a helping hand: an open blue palm held flat and facing up, thumb raised and three stacked
// fingers reaching right from a violet cuff, offering a small warm heart; the generated drawing read as a wrench or a ramp.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'hand-helping'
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
const CUFF = rr(2, 12.5, 3.75, 8, 1)
const HAND = 'M5.25 13.5C7 13.5 8.1 12.8 9.4 11.8L12.6 9.6C13.9 8.8 15.4 10.4 14.3 11.6L12.75 13.25H19.9C21 13.25 21.9 13.9 21.9 14.6C21.9 15.3 21.1 15.6 20.4 15.6C21.1 15.6 21.6 16.1 21.6 16.6C21.6 17.2 21 17.6 20.25 17.6H19.6C20.1 17.6 20.5 18 20.5 18.5C20.5 19.1 19.9 19.5 19.25 19.5H14C12 19.5 10.75 20.25 8.5 20.25H5.25Z'
const HEART = 'M17 10.5C16.1 9.75 13.75 8.35 13.75 6.35C13.75 5.25 14.5 4.5 15.45 4.5C16.1 4.5 16.65 4.85 17 5.45C17.35 4.85 17.9 4.5 18.55 4.5C19.5 4.5 20.25 5.25 20.25 6.35C20.25 8.35 17.9 9.75 17 10.5Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 5, 9.5, 21.5, 20), lipG(2, 'c2'), sheenG(3, 2, 12.5, 5.75, 20.5), lipG(4, 'accent'), sheenG(5, 13.75, 4.5, 20.25, 10.5)]],
    ...plane(HAND, 'c1', 0, 1, 'wm-k'),
    // finger splits
    line('M14.25 15.6H19.9M14 17.6H19.25', 'edge', 0.8, 'wm-k', 0.7),
    ...plane(CUFF, 'c2', 2, 3, 'wm-k'),
    ...plane(HEART, 'accent', 4, 5, 'wm-deco'),
  ]
}
