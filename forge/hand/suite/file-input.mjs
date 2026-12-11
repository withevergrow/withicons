// forge/hand/suite/file-input.mjs — page on the right with a notch cut into its left edge; an orange arrow slides in through the notch
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'file-input'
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

const page = (dy = 0) => `M10.75 ${2.5 + dy}H15.5L20.5 ${7.5 + dy}V${19.5 + dy}A2 2 0 0 1 18.5 ${21.5 + dy}H10.75A2 2 0 0 1 8.75 ${19.5 + dy}V${15.45 + dy}H10.25V${19.41 + dy}L17.42 ${13.0 + dy}L10.25 ${6.59 + dy}V${10.55 + dy}H8.75V${4.5 + dy}A2 2 0 0 1 10.75 ${2.5 + dy}Z`
const FOLD = 'M15.5 2.5V6A1.5 1.5 0 0 0 17 7.5H20.5Z'
const ARROW = 'M3.25 11.9H11.6V9.6L15.4 13.0L11.6 16.4V14.1H3.25A1.1 1.1 0 0 1 3.25 11.9Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 8.75, 2.5, 20.5, 21.5), sheenG(2, 2, 11, 15.5, 18)]],
    ['path', { d: page(0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: page(), fill: col('c1'), class: 'wm-k' }],
    ['path', { d: page(), fill: url(1), class: 'wm-k' }],
    ['path', { d: FOLD, fill: col('shadow'), 'fill-opacity': 0.38, class: 'wm-k' }],
    ['path', { d: 'M12.25 5.25H13M15.5 18.75H18', stroke: col('edge'), 'stroke-width': 1.2, 'stroke-linecap': 'round', 'stroke-opacity': 0.8, class: 'wm-k' }],
    ['path', { d: ARROW, fill: col('accent'), stroke: col('accent'), 'stroke-width': 0.9, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: ARROW, fill: url(2), class: 'wm-a' }],
  ]
}
