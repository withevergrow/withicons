// forge/hand/suite/caravan.mjs — a touring caravan side-on: a rounded box with a flat roof and a sloped nose, a light window, a violet door with a handle, a stripe, one wheel in its arch and an A-frame tow bar; the generated drawing was a lumpy blob.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'caravan'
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

const BODY = 'M5 4.75H15C17.25 4.75 18.25 6 18.75 8.5L19.75 13.5V15.75A1.5 1.5 0 0 1 18.25 17.25H4A1.5 1.5 0 0 1 2.5 15.75V7.25A2.5 2.5 0 0 1 5 4.75Z'
const WIN = 'M11 7.25H16.1C16.6 7.25 16.9 7.5 17 8L17.4 9.9C17.5 10.4 17.2 10.75 16.7 10.75H11A.75 .75 0 0 1 10.25 10V8A.75 .75 0 0 1 11 7.25Z'
const DOOR = 'M5.25 7.5H8A.75 .75 0 0 1 8.75 8.25V17.25H4.5V8.25A.75 .75 0 0 1 5.25 7.5Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2.5, 4.75, 19.75, 17.25), lipG(2, 'c2'), sheenG(3, 10, 15, 14, 20)]],
    // tow bar with hitch
    ['path', { d: 'M19.25 14.5L22 16.25L19.25 16.75', stroke: col('c2'), 'stroke-width': 1.25, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['circle', { cx: 22, cy: 16.25, r: 0.9, fill: col('c2'), class: 'wm-k' }],
    ...plane(BODY, 'c1', 0, 1),
    // stripe
    ['path', { d: 'M8.75 12.5H19.45V13.5H8.75Z', fill: col('edge'), 'fill-opacity': 0.55, class: 'wm-k' }],
    ['path', { d: WIN, fill: col('tint'), class: 'wm-k' }],
    ['path', { d: 'M11.25 9.75L13 8', stroke: col('shine'), 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: DOOR, fill: col('c2'), class: 'wm-k' }],
    ['circle', { cx: 7.75, cy: 12.75, r: 0.45, fill: col('edge'), class: 'wm-k' }],
    // wheel arch and wheel
    ['path', { d: 'M9.25 17.25A3.25 3.25 0 0 1 15.75 17.25Z', fill: col('shadow'), 'fill-opacity': 0.55, class: 'wm-k' }],
    ['circle', { cx: 12.5, cy: 18.25, r: 2.6, fill: url(2), class: 'wm-shadow' }],
    ['circle', { cx: 12.5, cy: 17.75, r: 2.6, fill: col('c2'), class: 'wm-k' }],
    ['circle', { cx: 12.5, cy: 17.75, r: 2.6, fill: url(3), class: 'wm-k' }],
    ['circle', { cx: 12.5, cy: 17.75, r: 1, fill: col('tint'), class: 'wm-k' }],
  ]
}
