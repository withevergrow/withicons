// forge/hand/suite/hand-metal.mjs — the rock-on horns: a blue palm with the index and pinky raised, the middle and ring
// fingers folded down as two knuckle bumps, and a violet thumb across them; the generated drawing read as bunny ears.
const NAME = 'hand-metal'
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
  rr(5.5, 2.5, 3.1, 11, 1.55), rr(15.9, 4.5, 2.6, 9, 1.3),
  rr(9.35, 9.25, 2.7, 4.5, 1.35), rr(12.8, 9.75, 2.35, 4, 1.175),
  'M5.5 12.5H18.5V17C18.5 19.8 16.6 21.75 13.8 21.75H10.2C7.4 21.75 5.5 19.8 5.5 17Z',
].join('')
const THUMB = 'M5.2 15C7.6 14 11 13.1 13.6 13C14.9 12.95 15.6 13.9 15.5 14.9C15.4 16 14.5 16.7 13.4 16.7C11.2 16.8 9.2 17.7 7.8 19C6.8 20 5.2 19.6 5.2 17.8Z'

export default function render() {
  return [
    ['defs', {}, [
      lipG(0, 'c1'),
      sheenG(1, 5.5, 2.5, 18.5, 21.75),
      lipG(2, 'c2'),
    ]],
    ['path', { d: shift(HAND), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: HAND, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: HAND, fill: url(1), class: 'wm-k' }],
    // knuckle creases on the raised fingers
    ['path', { d: 'M6.5 8.4H7.6M16.7 9.4H17.7', stroke: col('edge'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, fill: 'none', class: 'wm-k' }],
    ['path', { d: shift(THUMB), fill: url(2), class: 'wm-shadow' }],
    ['path', { d: THUMB, fill: col('c2'), class: 'wm-k' }],
    ['path', { d: 'M6.6 15.5C8.6 14.7 10.8 14.1 12.8 14', stroke: col('shine'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.4, fill: 'none', class: 'wm-shine' }],
  ]
}
