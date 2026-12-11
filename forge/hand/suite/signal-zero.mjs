// forge/hand/suite/signal-zero.mjs — the same four-bar signal ladder as signal-high, every bar empty and muted, with an orange
// no-signal badge (a disc with a white x) in the free corner; the generated drawing was four tiny beads.
const NAME = 'signal-zero'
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

const BARS = [[3.2, 15.5], [8, 12], [12.8, 8.5], [17.6, 4.5]]
const bar = ([x, y], dy = 0) => `M${x + 1.1} ${y + dy}H${+(x + 2.1).toFixed(2)}A1.1 1.1 0 0 1 ${+(x + 3.2).toFixed(2)} ${+(y + 1.1 + dy).toFixed(2)}V${18.4 + dy}A1.1 1.1 0 0 1 ${+(x + 2.1).toFixed(2)} ${19.5 + dy}H${+(x + 1.1).toFixed(2)}A1.1 1.1 0 0 1 ${x} ${18.4 + dy}V${+(y + 1.1 + dy).toFixed(2)}A1.1 1.1 0 0 1 ${+(x + 1.1).toFixed(2)} ${y + dy}Z`
const BADGE = dy => `M6.5 ${3 + dy}A3.75 3.75 0 1 1 6.5 ${10.5 + dy}A3.75 3.75 0 1 1 6.5 ${3 + dy}Z`

export default function render() {
  return [
    ['defs', {}, [
      lipG(0, 'accent'),
      sheenG(1, 2.75, 3, 10.25, 10.5),
    ]],
    ['path', { d: BARS.map(b => bar(b)).join(''), fill: col('c1'), 'fill-opacity': 0.38, class: 'wm-k' }],
    ['path', { d: BADGE(0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: BADGE(0), fill: col('accent'), class: 'wm-s' }],
    ['path', { d: BADGE(0), fill: url(1), class: 'wm-s' }],
    ['path', { d: 'M5 5.25L8 8.25M8 5.25L5 8.25', stroke: col('shine'), 'stroke-width': 1.5, 'stroke-linecap': 'round', fill: 'none', class: 'wm-s' }],
  ]
}
