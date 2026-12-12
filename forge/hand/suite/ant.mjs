// forge/hand/suite/ant.mjs — a side-view ant: three distinct blue segments (big abdomen, small thorax, round head) on a thin
// waist, three sturdy bent violet legs and an elbowed antenna; the generated drawing's blobs and hair legs read as a horse.
const NAME = 'ant'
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

const BODY = [
  'M1.7 13.2A4.3 3.5 0 1 0 10.3 13.2A4.3 3.5 0 1 0 1.7 13.2Z',          // abdomen
  'M10.3 12.5A2.4 1.95 0 1 0 15.1 12.5A2.4 1.95 0 1 0 10.3 12.5Z',   // thorax
  'M15.3 10.8A2.8 2.8 0 1 0 20.9 10.8A2.8 2.8 0 1 0 15.3 10.8Z',           // head
  'M9.6 12.1H10.9V13.5H9.6ZM14.6 11.6L15.7 11L16.1 12.2L15 12.9Z', // waist and neck
].join('')
const LEGS = 'M14 13.8L16.4 16.6L17.8 20.2M12.7 14L13 17L12 20.4M11.4 13.8L9.2 16.8L7.2 20'

export default function render() {
  return [
    ['defs', {}, [
      lipG(0, 'c1'),
      sheenG(1, 1.7, 8, 20.9, 16.7),
    ]],
    ['path', { d: LEGS, stroke: col('c2'), 'stroke-width': 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: 'M18.4 8.2L19.4 4.8L22.4 3.4', stroke: col('c2'), 'stroke-width': 1.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none', class: 'wm-a' }],
    ['path', { d: shift(BODY), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: BODY, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: BODY, fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M3.9 11.2A3.8 2.8 0 0 1 7.2 10.2M4 15.1C5.4 15.9 7 15.9 8.6 15.2', stroke: col('edge'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, fill: 'none', class: 'wm-k' }],
    ['circle', { cx: 18.9, cy: 10.1, r: 0.9, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 19.2, cy: 9.8, r: 0.3, fill: col('shine'), class: 'wm-shine' }],
  ]
}
