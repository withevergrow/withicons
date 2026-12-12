// forge/hand/suite/hockey.mjs — an ice hockey stick: a long shaft leaning from the top right with a violet grip, a wide taped blade lying flat on the ice line, and a flat violet puck just ahead of the heel; the generated drawing was a thin club with a pill.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'hockey'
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

const STICK = 'M15.16 1.99A1.2 1.2 0 0 1 17.34 3.01L10.84 17.01C10.3 18.4 10.75 21 9 21H4.5C3 21 2.4 19.75 2.75 18.75C2.95 18.2 3.5 18.1 4 18.25H7.61Z'
const GRIP = 'M15.16 1.99A1.2 1.2 0 0 1 17.34 3.01L15.88 6.15L13.7 5.13Z'
const PUCK_SIDE = 'M13.5 18.75V20.25A3.25 1.1 0 0 0 20 20.25V18.75Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2.5, 2, 17.5, 21), lipG(2, 'c2'), sheenG(3, 13.5, 17.5, 20, 21.5)]],
    // ice line
    ['path', { d: 'M2.5 22.25H21.5', stroke: col('c4'), 'stroke-width': 0.75, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-deco' }],
    ...plane(STICK, 'c1', 0, 1),
    ['path', { d: GRIP, fill: col('c2'), class: 'wm-k' }],
    ['path', { d: 'M15.4 3.6L14.7 5.1', stroke: col('edge'), 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-k' }],
    // tape wraps on the blade
    ['path', { d: 'M5.25 18.75V20.5M6.75 18.75V20.5M8.25 18.75V20.5', stroke: col('edge'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.8, class: 'wm-k' }],
    ['path', { d: 'M14.2 6.9L10.4 15.2', stroke: col('shine'), 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.45, class: 'wm-shine' }],
    // puck
    ['path', { d: down(PUCK_SIDE), fill: url(2), class: 'wm-a' }],
    ['path', { d: PUCK_SIDE, fill: url(2), class: 'wm-a' }],
    ['ellipse', { cx: 16.75, cy: 18.75, rx: 3.25, ry: 1.1, fill: col('c2'), class: 'wm-a' }],
    ['ellipse', { cx: 16.75, cy: 18.75, rx: 3.25, ry: 1.1, fill: url(3), class: 'wm-a' }],
  ]
}
