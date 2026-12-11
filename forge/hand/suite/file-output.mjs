// forge/hand/suite/file-output.mjs — page on the left with a slot cut into its right edge; an orange arrow leaves through the notch
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'file-output'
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

const page = (dy = 0) => `M5.5 ${2.5 + dy}H10.25L15.25 ${7.5 + dy}V${10.55 + dy}H9.75A2.45 2.45 0 0 0 9.75 ${15.45 + dy}H15.25V${19.5 + dy}A2 2 0 0 1 13.25 ${21.5 + dy}H5.5A2 2 0 0 1 3.5 ${19.5 + dy}V${4.5 + dy}A2 2 0 0 1 5.5 ${2.5 + dy}Z`
const FOLD = 'M10.25 2.5V6A1.5 1.5 0 0 0 11.75 7.5H15.25Z'
const ARROW = 'M9.75 11.9H16.75V9.6L20.55 13.0L16.75 16.4V14.1H9.75A1.1 1.1 0 0 1 9.75 11.9Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 3.5, 2.5, 15.25, 21.5), sheenG(2, 8, 11, 21.5, 18)]],
    ['path', { d: page(0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: page(), fill: col('c1'), class: 'wm-k' }],
    ['path', { d: page(), fill: url(1), class: 'wm-k' }],
    ['path', { d: FOLD, fill: col('shadow'), 'fill-opacity': 0.38, class: 'wm-k' }],
    ['path', { d: 'M6 6H7.75M6 18.5H11.5', stroke: col('edge'), 'stroke-width': 1.2, 'stroke-linecap': 'round', 'stroke-opacity': 0.8, class: 'wm-k' }],
    ['path', { d: ARROW, fill: col('accent'), stroke: col('accent'), 'stroke-width': 0.9, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: ARROW, fill: url(2), class: 'wm-a' }],
  ]
}
