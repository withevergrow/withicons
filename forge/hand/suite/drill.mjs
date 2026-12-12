// forge/hand/suite/drill.mjs — a cordless pistol-grip drill side-on: a rounded motor body with vent slots, an angled handle with a
// trigger, a violet battery base, and a ribbed chuck with a bit pointing right; the generated drawing was stacked blocks.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'drill'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = Math.round((v[i] + dy) * 100) / 100
  return c + v.join(' ')
})

const BODY = 'M6 4.5H14.5A1 1 0 0 1 15.5 5.5V9.5A1 1 0 0 1 14.5 10.5H6A3 3 0 0 1 3 7.5A3 3 0 0 1 6 4.5Z' +
  'M7 9.5H11.5L10.25 17.5H5.75Z'
const BATT = 'M4.5 17H12.25A1.5 1.5 0 0 1 13.75 18.5V19.5A1.5 1.5 0 0 1 12.25 21H4.5A1.5 1.5 0 0 1 3 19.5V18.5A1.5 1.5 0 0 1 4.5 17Z'
const CHUCK = 'M15.25 5.25H17.25L18.75 6.25V8.75L17.25 9.75H15.25Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 3, 4.5, 15.5, 17.5), lipG(2, 'c2'), sheenG(3, 3, 17, 13.75, 21), sheenG(4, 15.25, 5.25, 22, 9.75)]],
    // chuck and bit (the moving part)
    ['path', { d: 'M18.5 6.9H21.25L22.25 7.5L21.25 8.1H18.5Z', fill: col('c4'), class: 'wm-a' }],
    ['path', { d: 'M19.5 6.9L20.2 8.1M20.7 6.9L21.4 8.1', stroke: col('shadow'), 'stroke-width': 0.4, 'stroke-opacity': 0.5, class: 'wm-a' }],
    ['path', { d: CHUCK, fill: col('c2'), stroke: col('c2'), 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: CHUCK, fill: url(4), class: 'wm-a' }],
    ['path', { d: 'M16.4 5.75V9.25M17.6 6V9', stroke: col('shadow'), 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.4, class: 'wm-a' }],
    // trigger
    ['path', { d: 'M11.4 11.25H12A.75 .75 0 0 1 12.75 12V12.75A.75 .75 0 0 1 12 13.5H11.05Z', fill: col('c2'), class: 'wm-k' }],
    ['path', { d: down(BODY, 0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: BODY, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: BODY, fill: url(1), class: 'wm-k' }],
    // vent slots
    ['path', { d: 'M5.5 6.5V8.5M7 6.5V8.5', stroke: col('edge'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-k' }],
    ['path', { d: down(BATT, 0.6), fill: url(2), class: 'wm-shadow' }],
    ['path', { d: BATT, fill: col('c2'), class: 'wm-k' }],
    ['path', { d: BATT, fill: url(3), class: 'wm-k' }],
    ['path', { d: 'M5.25 19H8.5', stroke: col('edge'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-k' }],
    ['path', { d: 'M9.25 5.6H13.75', stroke: col('shine'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-shine' }],
  ]
}
