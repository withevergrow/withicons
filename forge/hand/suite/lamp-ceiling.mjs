// forge/hand/suite/lamp-ceiling.mjs — a pendant ceiling lamp: a violet ceiling cap and cord holding a flared blue shade, a warm
// bulb glowing under it and three clear light rays; the generated dome with little feet read as a jellyfish.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'lamp-ceiling'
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
const CAP = rr(8.5, 1.75, 7, 1.75, 0.875)
const SHADE = 'M10.25 7.25H13.75C14.5 7.25 15 7.6 15.35 8.2L19.6 14.1C20.1 14.85 19.6 15.75 18.7 15.75H5.3C4.4 15.75 3.9 14.85 4.4 14.1L8.65 8.2C9 7.6 9.5 7.25 10.25 7.25Z'
const BULB = 'M9.5 15.75H14.5C14.5 17.15 13.4 18.25 12 18.25C10.6 18.25 9.5 17.15 9.5 15.75Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 4.25, 7.25, 19.75, 15.75), lipG(2, 'c2'), sheenG(3, 8.5, 1.75, 15.5, 3.5)]],
    line('M12 3.25V7.5', 'c2', 1.2, 'wm-k'),
    ...plane(CAP, 'c2', 2, 3, 'wm-k'),
    // bulb glow and rays (flicker)
    ['path', { d: BULB, fill: col('accent'), class: 'wm-a' }],
    line('M12 20V22M7.4 18.4L6.1 19.9M16.6 18.4L17.9 19.9', 'accent', 1.6, 'wm-a'),
    ...plane(SHADE, 'c1', 0, 1, 'wm-k'),
    line('M5.5 14.25H18.5', 'edge', 0.8, 'wm-k', 0.55),
    line('M10 9.1L8 11.9', 'shine', 0.8, 'wm-shine', 0.55),
  ]
}
