// forge/hand/suite/blinds.mjs — window blinds: a violet head rail over four evenly spaced blue slats, with a pull cord and
// knob hanging at the right; the generated drawing was mixed-hue slabs with a stray bar.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'blinds'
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
const SLATS = [6.25, 9.75, 13.25, 16.75].map(y => rr(3.5, y, 14.5, 2.25, 0.75)).join('')
const RAIL = rr(2.5, 2.5, 19, 2.75, 1.25)
const KNOB = rr(19.25, 16.5, 2, 3.75, 1)

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 3.5, 6.25, 18, 19), lipG(2, 'c2'), sheenG(3, 2.5, 2.5, 21.5, 5.25), sheenG(4, 19.25, 16.5, 21.25, 20.25)]],
    // ladder strings behind the slats
    line('M6.5 5V18.5M15 5V18.5', 'c2', 0.8, 'wm-k', 0.55),
    ...plane(SLATS, 'c1', 0, 1, 'wm-k'),
    ...plane(RAIL, 'c2', 2, 3, 'wm-k'),
    ['path', { d: 'M4.25 3.6H14', fill: 'none', stroke: col('shine'), 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-shine' }],
    // pull cord with a knob
    line('M20.25 5.25V16.5', 'c2', 1.1, 'wm-a'),
    ...plane(KNOB, 'c2', 2, 4, 'wm-a'),
  ]
}
