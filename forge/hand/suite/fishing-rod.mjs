// forge/hand/suite/fishing-rod.mjs — a fishing rod: a thick blue rod tapering from a violet grip at the lower left to a fine tip,
// a light reel with a crank on the grip, and a line hanging from the tip to an orange float and a hook; the generated
// drawing was a thin stick with a blob reel and a stray hook.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'fishing-rod'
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
const ROD = 'M4.6 18.15L18.9 3.05C19.25 2.7 19.8 3.2 19.5 3.6L5.85 19.4Z'
const GRIP = 'M2.4 19.4L5.4 16.4C5.95 15.85 6.85 15.85 7.4 16.4C7.95 16.95 7.95 17.85 7.4 18.4L4.4 21.4C3.85 21.95 2.95 21.95 2.4 21.4C1.85 20.85 1.85 19.95 2.4 19.4Z'
const FLOAT = 'M19.25 11.25C20.35 11.25 21 12.1 21 13C21 13.9 20.35 14.75 19.25 14.75C18.15 14.75 17.5 13.9 17.5 13C17.5 12.1 18.15 11.25 19.25 11.25Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 4, 3, 20, 19.5), lipG(2, 'c2'), sheenG(3, 2, 15.5, 8, 22), lipG(4, 'c4'), sheenG(5, 7, 13, 12, 18), lipG(6, 'accent'), sheenG(7, 17.5, 11.25, 21, 14.75)]],
    // line, float and hook (the part that drops)
    line('M19.25 3.4V11.25M19.25 14.75V18.5A1.5 1.5 0 0 1 16.25 18.5V17.5', 'c2', 1, 'wm-a'),
    ...plane(FLOAT, 'accent', 6, 7, 'wm-a'),
    ['path', { d: 'M17.5 13H21V13.15C21 14.05 20.35 14.75 19.25 14.75C18.15 14.75 17.5 14.05 17.5 13.15Z', fill: col('edge'), class: 'wm-a' }],
    ...plane(ROD, 'c1', 0, 1, 'wm-k'),
    ...plane(GRIP, 'c2', 2, 3, 'wm-k'),
    // reel on the grip with a crank
    line('M9.6 16.4L10.9 17.6', 'c4', 1.1, 'wm-k'),
    ...plane('M8.75 13.25A2.25 2.25 0 1 1 8.75 17.75A2.25 2.25 0 1 1 8.75 13.25Z', 'c4', 4, 5, 'wm-k'),
    ['circle', { cx: 8.75, cy: 15.5, r: 0.8, fill: col('tint'), class: 'wm-k' }],
    ['circle', { cx: 11.2, cy: 17.9, r: 0.75, fill: col('c2'), class: 'wm-k' }],
  ]
}
