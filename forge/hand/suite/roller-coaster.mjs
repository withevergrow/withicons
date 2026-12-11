// forge/hand/suite/roller-coaster.mjs — a roller coaster: a thick blue track climbing a hill into a loop-the-loop, violet support pillars down to the ground, and an orange car riding on the crest; the generated drawing was a thin wave with a stray pill.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'roller-coaster'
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

const TRACK = 'M2 20.5C4.5 20.5 5 7.25 8.75 7.25C12.25 7.25 12.5 17 17.25 17A3.75 3.75 0 1 0 13.5 13.25'
const PILLARS = 'M5 14.5V21M8.75 8V21M12.75 12.5V21M17.25 17V21M20.25 14V21'
const CAR = 'M6.25 3.5H10C11.1 3.5 11.9 4.3 12.25 5.75H5.5V4.25A.75 .75 0 0 1 6.25 3.5Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2, 3, 22, 21), lipG(2, 'accent'), sheenG(3, 5.5, 3.25, 12, 6.5)]],
    ['path', { d: PILLARS, stroke: col('c2'), 'stroke-width': 1.25, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M1.75 21.25H22.25', stroke: col('c2'), 'stroke-width': 1.25, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: down(TRACK), stroke: url(0), 'stroke-width': 2.25, 'stroke-linecap': 'round', class: 'wm-shadow' }],
    ['path', { d: TRACK, stroke: col('c1'), 'stroke-width': 2.25, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: TRACK, stroke: url(1), 'stroke-width': 2.25, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: TRACK, stroke: col('edge'), 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-dasharray': '0.6 1.4', 'stroke-opacity': 0.7, class: 'wm-k' }],
    // the car on the crest
    ['path', { d: down(CAR), fill: url(2), class: 'wm-s' }],
    ['path', { d: CAR, fill: col('accent'), class: 'wm-s' }],
    ['path', { d: CAR, fill: url(3), class: 'wm-s' }],
    ['path', { d: 'M8.5 3.5V5', stroke: col('shadow'), 'stroke-width': 0.6, 'stroke-opacity': 0.35, class: 'wm-s' }],
    ['circle', { cx: 7, cy: 6, r: 0.9, fill: col('c2'), class: 'wm-s' }],
    ['circle', { cx: 10.5, cy: 6, r: 0.9, fill: col('c2'), class: 'wm-s' }],
  ]
}
