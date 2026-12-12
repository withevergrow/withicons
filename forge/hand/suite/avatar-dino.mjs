// forge/hand/suite/avatar-dino.mjs — a friendly side-view T-rex facing right: big rounded head with an eye and smile, a
// short neck, round body, stubby legs and arm, a tapering tail and violet back spikes; the generated drawing was a lumpy blob.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'avatar-dino'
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
const BODY = [
  'M4 14.5A5.5 4.5 0 1 1 15 14.5A5.5 4.5 0 1 1 4 14.5Z',                              // body
  'M5.25 12.25C3.25 13.5 2 15.75 1.25 19C3.25 18.5 5.25 18 7 17.25Z',                   // tail
  'M10.75 12L12.5 7H16.75L15.5 14Z',                                                    // neck
  'M14.75 2.75H18.25A3 3 0 0 1 21.25 5.75V6.75A3 3 0 0 1 18.25 9.75H14.5A3 3 0 0 1 11.5 6.75V6A3.25 3.25 0 0 1 14.75 2.75Z', // head
  'M6.25 17H9.25V20.5A1 1 0 0 1 8.25 21.5H7.25A1 1 0 0 1 6.25 20.5Z',                   // back leg
  'M11.25 17H14.25V20.5A1 1 0 0 1 13.25 21.5H12.25A1 1 0 0 1 11.25 20.5Z',              // front leg
].join('')
const spike = (a, t, b) => `M${a[0]} ${a[1]}L${t[0]} ${t[1]}L${b[0]} ${b[1]}Z`
const SPIKES = spike([3.75, 13.25], [3.25, 10.25], [6, 11.5]) + spike([6.5, 11], [7, 7.75], [9.25, 10.25]) + spike([10, 10.5], [9.75, 7.5], [11.75, 8.5]) + spike([11.5, 6], [12, 2.75], [13.75, 3.5])

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 1.25, 2.75, 21.25, 21.5)]],
    ['path', { d: SPIKES, fill: col('c2'), stroke: col('c2'), 'stroke-width': 0.9, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: down(BODY, 0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: BODY, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: BODY, fill: url(1), class: 'wm-k' }],
    // arm
    ['path', { d: 'M15.25 12.25L17 13.5', stroke: col('c1'), 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    // eye, smile, nostril
    ['circle', { cx: 17.25, cy: 5.5, r: 1.25, fill: col('edge'), class: 'wm-k' }],
    ['circle', { cx: 17.5, cy: 5.6, r: 0.65, fill: col('shadow'), class: 'wm-k' }],
    ['path', { d: 'M15.75 8C17.25 8.6 19 8.5 20.25 7.5', stroke: col('shadow'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-k' }],
    ['circle', { cx: 20.1, cy: 4.75, r: 0.4, fill: col('shadow'), 'fill-opacity': 0.55, class: 'wm-k' }],
    ['path', { d: 'M13.4 4.6A2.4 2.4 0 0 1 15.1 3.7', stroke: col('shine'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-shine' }],
  ]
}
