// forge/hand/suite/door-lock.mjs — a clear blue door slab with two inlaid panels and a knob, and a separate orange padlock
// badge at the lower right sitting in a cut-out moat; the generated drawing was a lumpy L blob merging into the lock.
const NAME = 'door-lock'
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
import { parsePath, circle, rect, setD } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets } from '../../kernel/bool.mjs'

const DOOR = 'M5.75 2.5H13.75A1.75 1.75 0 0 1 15.5 4.25V21H4V4.25A1.75 1.75 0 0 1 5.75 2.5Z'
const MOAT = unionSets([normalize(rect(13, 15.1, 23, 23)), normalize(circle(17.75, 14.5, 3.75, 0.15))])
const LOCK = dy => `M15.6 ${16 + dy}H19.9A1.6 1.6 0 0 1 21.5 ${17.6 + dy}V${19.9 + dy}A1.6 1.6 0 0 1 19.9 ${21.5 + dy}H15.6A1.6 1.6 0 0 1 14 ${19.9 + dy}V${17.6 + dy}A1.6 1.6 0 0 1 15.6 ${16 + dy}Z`
const SHACKLE = dy => `M15.85 ${16.5 + dy}V${14.5 + dy}A1.9 1.9 0 0 1 19.65 ${14.5 + dy}V${16.5 + dy}`

export default function render() {
  const door = setD(differenceSets(normalize(parsePath(DOOR)[0].pts), MOAT), 0.02)
  return [
    ['defs', {}, [
      lipG(0, 'c1'),
      sheenG(1, 4, 2.5, 15.5, 21),
      lipG(2, 'accent'),
      sheenG(3, 14, 16, 21.5, 21.5),
    ]],
    ['path', { d: shift(door), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: door, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: door, fill: url(1), class: 'wm-k' }],
    // panels and knob
    ['path', { d: 'M7 5.25H12.5V9.75H7ZM7 12.25H11V18.25H7Z', stroke: col('edge'), 'stroke-width': 1, 'stroke-linejoin': 'round', 'stroke-opacity': 0.5, fill: 'none', class: 'wm-k' }],
    ['circle', { cx: 13.1, cy: 11, r: 1, fill: col('edge'), class: 'wm-k' }],
    // padlock badge
    ['path', { d: SHACKLE(0.6), stroke: col('shadow'), 'stroke-opacity': 0.5, 'stroke-width': 1.8, fill: 'none', class: 'wm-a' }],
    ['path', { d: SHACKLE(0), stroke: col('accent'), 'stroke-width': 1.8, fill: 'none', class: 'wm-a' }],
    ['path', { d: LOCK(0.6), fill: url(2), class: 'wm-shadow' }],
    ['path', { d: LOCK(0), fill: col('accent'), class: 'wm-s' }],
    ['path', { d: LOCK(0), fill: url(3), class: 'wm-s' }],
    ['path', { d: 'M17.75 17.7V19.6', stroke: col('shine'), 'stroke-width': 1.3, 'stroke-linecap': 'round', fill: 'none', class: 'wm-s' }],
  ]
}
