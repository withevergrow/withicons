// forge/hand/suite/volcano.mjs — a volcano: a blue cone with a cut-off crater top, orange lava filling the crater and running down the side in drips, and a light puff of smoke rising above; the generated drawing was a flat triangle with a notch.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'volcano'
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

const CONE = 'M9 8H15L21.75 20.5H2.25Z'
const LAVA = 'M9 8H15L16.2 10.25C15.5 10.75 15 10.25 14.5 10.75C14 11.25 14.25 13.5 13.25 13.5C12.25 13.5 12.5 11.25 11.75 11C11 10.75 11 15.75 9.75 15.75C8.5 15.75 8.75 12.75 8 12L7.5 11.25Z'
const PUFF = 'M9.25 5.5A1.75 1.75 0 0 1 10 2.25A2.25 2.25 0 0 1 14 1.75A1.75 1.75 0 0 1 15.5 5.25A1.25 1.25 0 0 1 14.25 6H10.25A1 1 0 0 1 9.25 5.5Z'
const rd = { 'stroke-width': 1.5, 'stroke-linejoin': 'round' }

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2.25, 8, 21.75, 20.5), sheenG(3, 7.5, 8, 16.2, 15.75), sheenG(4, 9, 1, 16, 6)]],
    // smoke puff
    ['path', { d: PUFF, fill: col('c4'), stroke: col('c4'), 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: PUFF, fill: url(4), class: 'wm-a' }],
    ['path', { d: down(CONE), fill: url(0), stroke: url(0), ...rd, class: 'wm-shadow' }],
    ['path', { d: CONE, fill: col('c1'), stroke: col('c1'), ...rd, class: 'wm-k' }],
    ['path', { d: CONE, fill: url(1), class: 'wm-k' }],
    ['path', { d: LAVA, fill: col('accent'), stroke: col('accent'), 'stroke-width': 0.75, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: LAVA, fill: url(3), class: 'wm-k' }],
    // crater mouth
    ['path', { d: 'M9.5 8.1H14.5', stroke: col('shadow'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.45, class: 'wm-k' }],
    // sparks
    ['circle', { cx: 7.25, cy: 4.5, r: 0.6, fill: col('accent'), class: 'wm-deco' }],
    ['circle', { cx: 17.5, cy: 3.5, r: 0.6, fill: col('accent'), class: 'wm-deco' }],
  ]
}
