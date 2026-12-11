// forge/hand/suite/gold-ingot.mjs — one bar: a front trapezoid (wider at the foot) under a narrower top face; x = left foot, y = foot line
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'gold-ingot'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
const r2 = v => Math.round(v * 100) / 100
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = r2(v[i] + dy)
  return c + v.join(' ')
})

const front = (x, y, dy = 0) => `M${x + 1.4} ${y - 4.25 + dy}H${x + 7.6}L${x + 9} ${y + dy}H${x}Z`
const top = (x, y) => `M${x + 1.4} ${y - 4.25}L${x + 2.6} ${y - 6.1}H${x + 6.4}L${x + 7.6} ${y - 4.25}Z`
const bar = (x, y, g, cls) => [
  ['path', { d: front(x, y, 0.6), fill: url(0), stroke: col('shadow'), 'stroke-width': 0.8, 'stroke-linejoin': 'round', 'stroke-opacity': 0.3, class: 'wm-shadow' }],
  ['path', { d: front(x, y), fill: col('accent'), stroke: col('accent'), 'stroke-width': 0.8, 'stroke-linejoin': 'round', class: cls }],
  ['path', { d: front(x, y), fill: url(g), class: cls }],
  ['path', { d: top(x, y), fill: col('accent'), stroke: col('accent'), 'stroke-width': 0.8, 'stroke-linejoin': 'round', class: cls }],
  ['path', { d: top(x, y), fill: col('shine'), 'fill-opacity': 0.42, class: 'wm-shine' }],
]

export default function render() {
  return [
    ['defs', {}, [
      lipG(0, 'accent'),
      sheenG(1, 2.5, 15, 11.5, 20.5),
      sheenG(2, 12.5, 15, 21.5, 20.5),
      sheenG(3, 7.5, 9, 16.5, 14.5),
    ]],
    ...bar(2.25, 20, 1, 'wm-k'),
    ...bar(12.75, 20, 2, 'wm-k'),
    ...bar(7.5, 13.85, 3, 'wm-a'),
    ['path', { d: 'M18.5 4.25V6.75M17.25 5.5H19.75', stroke: col('accent'), 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-deco' }],
  ]
}
