// forge/hand/suite/lasso.mjs — a bold rope loop with a knot and a trailing, curling tail
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'lasso'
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

const LOOP = 'M7.5 14.25C4.25 13.25 2.75 11.25 2.75 9.25C2.75 5.5 7 3.25 12 3.25C17 3.25 21.25 5.5 21.25 9.25C21.25 13 17 15.25 12 15.25C10.25 15.25 8.75 15 7.5 14.25'
const TAIL = 'M8.5 15.25C8 17.5 9.5 18.75 11 18.5C12.75 18.2 13.25 20.25 11.75 21.25'
const rope = (d, w, role, cls, extra = {}) => ['path', { d, stroke: col(role), 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls, ...extra }]

export default function render() {
  return [
    ['defs', {}, [lin(0, 2, 3, 21, 16, [stop(0, 'c4'), stop(1, 'c1')])]],
    rope(down(LOOP, 0.6), 2.75, 'shadow', 'wm-shadow', { 'stroke-opacity': 0.35 }),
    rope(LOOP, 2.75, 'c1', 'wm-k'),
    ['path', { d: LOOP, stroke: url(0), 'stroke-width': 2.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    // twist of the rope strands
    rope(LOOP, 0.8, 'edge', 'wm-k', { 'stroke-dasharray': '1.2 1.6', 'stroke-opacity': 0.75 }),
    rope(TAIL, 2.25, 'c2', 'wm-a'),
    // knot where the tail leaves the loop
    ['ellipse', { cx: 8.25, cy: 14.6, rx: 2, ry: 1.7, fill: col('c2'), class: 'wm-a' }],
    ['ellipse', { cx: 7.8, cy: 14.1, rx: 0.8, ry: 0.55, fill: col('shine'), 'fill-opacity': 0.5, class: 'wm-shine' }],
  ]
}
