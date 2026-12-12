// forge/hand/suite/keyboard-off.mjs — a blue keyboard slab with two rows of clear key pills and a spacebar, crossed by a
// full-length orange slash that cuts a real gap through slab and keys; the generated keys collapsed into slivers.
const NAME = 'keyboard-off'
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
import { parsePath, setD } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'

const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
const ring = d => normalize(parsePath(d)[0].pts)
const KEYS = [
  ...[4.5, 7.75, 11, 14.25, 17.5].map(x => rr(x, 8, 2, 1.75, 0.6)),
  ...[6.1, 9.37, 12.63, 15.9].map(x => rr(x, 11.25, 2, 1.75, 0.6)),
  rr(7, 14.5, 10, 1.75, 0.6),
]
const SLASH = 'M3 3L21 21'

export default function render() {
  const cut = roundStrokeSet([[3, 3], [21, 21]], 4.6)
  const slab = setD(differenceSets(ring(rr(2, 5.5, 20, 13, 2.5)), cut), 0.02)
  const keys = setD(differenceSets(unionSets(KEYS.map(ring)), cut), 0.02)
  return [
    ['defs', {}, [
      lipG(0, 'c1'),
      sheenG(1, 2, 5.5, 22, 18.5),
      lipG(2, 'accent'),
    ]],
    ['path', { d: shift(slab), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: slab, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: slab, fill: url(1), class: 'wm-k' }],
    ['path', { d: keys, fill: col('edge'), class: 'wm-k' }],
    ['path', { d: shift(SLASH), stroke: url(2), 'stroke-width': 2.2, 'stroke-linecap': 'round', fill: 'none', class: 'wm-shadow' }],
    ['path', { d: SLASH, stroke: col('accent'), 'stroke-width': 2.2, 'stroke-linecap': 'round', fill: 'none', class: 'wm-s' }],
  ]
}
