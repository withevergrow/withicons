// forge/hand/suite/chart-bubble.mjs — a bubble chart: light L-axes with three separate bubbles of different sizes in blue, teal and violet, spaced apart; the generated drawing stacked overlapping bubbles with no clear axis.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'chart-bubble'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy = 0.6) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = Math.round((v[i] + dy) * 100) / 100
  return c + v.join(' ')
})
const r2 = v => Math.round(v * 100) / 100
// one suite plane: deep lip just below, the hue, then the sheen
const plane = (d, role, lip, sheen, cls = 'wm-k') => [
  ['path', { d: down(d), fill: url(lip), class: cls === 'wm-k' ? 'wm-shadow' : cls }],
  ['path', { d, fill: col(role), class: cls }],
  ['path', { d, fill: url(sheen), class: cls }],
]

const bub = (cx, cy, r, role, lip, sheen) => {
  const d = `M${cx - r} ${cy}A${r} ${r} 0 1 0 ${cx + r} ${cy}A${r} ${r} 0 1 0 ${cx - r} ${cy}Z`
  return [
    ...plane(d, role, lip, sheen, 'wm-k'),
    ['circle', { cx: r2(cx - r * 0.4), cy: r2(cy - r * 0.4), r: r2(r * 0.22), fill: col('shine'), 'fill-opacity': 0.55, class: 'wm-shine' }],
  ]
}

export default function render() {
  return [
    ['defs', {}, [
      lipG(0, 'c1'), lipG(1, 'c3'), lipG(2, 'c2'),
      sheenG(3, 10.5, 4, 19.5, 13), sheenG(4, 5.75, 11.5, 11.25, 17), sheenG(5, 15, 14.75, 18.5, 18.25),
    ]],
    ['path', { d: 'M3.5 3.25V20.5H20.75', stroke: col('c4'), 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ...bub(15, 8.5, 4.5, 'c1', 0, 3),
    ...bub(8.5, 14.25, 2.75, 'c3', 1, 4),
    ...bub(16.75, 16.5, 1.75, 'c2', 2, 5),
  ]
}
