// forge/hand/suite/hot-dog.mjs — a hot dog side-on: a light split bun (back half above, front half below) with a violet sausage poking out of both ends and an orange mustard squiggle on top; the generated drawing was two overlapping beans.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'hot-dog'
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

const BACK = 'M4.5 11.5C4.5 9.25 5.75 7.5 8 7.5H16C18.25 7.5 19.5 9.25 19.5 11.5Z'
const SAUSAGE = 'M3.5 9.5H20.5A2 2 0 0 1 20.5 13.5H3.5A2 2 0 0 1 3.5 9.5Z'
const FRONT = 'M4.5 12.5H19.5C19.5 15 18 16.75 15.5 16.75H8.5C6 16.75 4.5 15 4.5 12.5Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c4'), sheenG(1, 4.5, 7.5, 19.5, 16.75), lipG(2, 'c2'), sheenG(3, 1.5, 9.5, 22.5, 13.5)]],
    ['path', { d: BACK, fill: col('c4'), class: 'wm-k' }],
    ['path', { d: BACK, fill: url(1), class: 'wm-k' }],
    ...plane(SAUSAGE, 'c2', 2, 3, 'wm-a'),
    ['path', { d: 'M5.75 11.5C6.5 10.5 7.25 10.5 8 11.5C8.75 12.5 9.5 12.5 10.25 11.5C11 10.5 11.75 10.5 12.5 11.5C13.25 12.5 14 12.5 14.75 11.5C15.5 10.5 16.25 10.5 17 11.5C17.5 12.15 17.9 12.3 18.25 12.25', stroke: col('accent'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    ...plane(FRONT, 'c4', 0, 1),
    ['path', { d: 'M6.75 14.25C7.25 15 8 15.25 9.25 15.25', stroke: col('shine'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-shine' }],
  ]
}
