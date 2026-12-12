// forge/hand/suite/hand-grab.mjs — a grabbing fist seen from the front: four curled blue fingers with clear cuts and knuckle
// creases over the palm, a violet thumb lying across the front; the generated drawing was a glove-like blob.
const NAME = 'hand-grab'
import { col } from '../../styles/_suite-core.mjs'

const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
// move an absolute path (M L H V C A Z, numbers space-separated) down by dy: the depth lip
const YS = { M: [1], L: [1], H: [], V: [0], C: [1, 3, 5], A: [6], Z: [] }, PER = { M: 2, L: 2, H: 1, V: 1, C: 6, A: 7, Z: 1 }
const shift = (d, dy = 0.6) => d.replace(/([MLHVCAZ])([^MLHVCAZ]*)/g, (_, c, args) => {
  const n = (args.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((v, i) => YS[c].includes(i % PER[c]) ? +(v + dy).toFixed(2) : v).join(' ')
})
const rr = (x, y, w, h, r) => `M${x + r} ${y}H${+(x + w - r).toFixed(2)}A${r} ${r} 0 0 1 ${+(x + w).toFixed(2)} ${+(y + r).toFixed(2)}V${+(y + h - r).toFixed(2)}A${r} ${r} 0 0 1 ${+(x + w - r).toFixed(2)} ${+(y + h).toFixed(2)}H${+(x + r).toFixed(2)}A${r} ${r} 0 0 1 ${x} ${+(y + h - r).toFixed(2)}V${+(y + r).toFixed(2)}A${r} ${r} 0 0 1 ${+(x + r).toFixed(2)} ${y}Z`

const HAND = [
  rr(3.5, 7.5, 3.6, 6, 1.8), rr(7.9, 6.5, 3.6, 7, 1.8), rr(12.3, 6.75, 3.6, 7, 1.8), rr(16.7, 8, 3.6, 6, 1.8),
  'M3.5 11.25H20.3V16.25C20.3 19.3 18 21.5 15 21.5H8.8C5.8 21.5 3.5 19.3 3.5 16.25Z',
].join('')
const THUMB = 'M3.2 13.8C5.6 12.9 9.2 12.3 12.3 12.4C13.6 12.45 14.3 13.4 14.2 14.4C14.1 15.5 13.2 16.2 12.1 16.2C9.8 16.3 7.8 17.2 6.4 18.6C5.4 19.6 3.2 19.2 3.2 17.4Z'

export default function render() {
  return [
    ['defs', {}, [
      lipG(0, 'c1'),
      sheenG(1, 3.5, 6.5, 20.3, 21.5),
      lipG(2, 'c2'),
    ]],
    ['path', { d: shift(HAND), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: HAND, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: HAND, fill: url(1), class: 'wm-k' }],
    // knuckle creases of the curled fingers
    ['path', { d: 'M4.6 10.6H6M9 9.6H10.4M13.4 9.85H14.8M17.8 11H19.2', stroke: col('edge'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.65, fill: 'none', class: 'wm-k' }],
    // the thumb across the front
    ['path', { d: shift(THUMB), fill: url(2), class: 'wm-shadow' }],
    ['path', { d: THUMB, fill: col('c2'), class: 'wm-k' }],
    ['path', { d: 'M4.6 14.4C6.8 13.7 9.4 13.3 11.6 13.3', stroke: col('shine'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.4, fill: 'none', class: 'wm-shine' }],
  ]
}
