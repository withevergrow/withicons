// forge/hand/suite/banana.mjs — a plump curved banana lying like a smile, a ridge line along its belly, a dark tip on the
// left and a violet stem with a dark cut end on the right; the generated drawing was a thin crescent that read as a smile.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'banana'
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

const BODY = 'M2.75 8.25C2.75 15.5 8.25 20 14.25 19.25C19 18.6 21.25 14 20.25 7.5L17 7.5C17 10.75 15.25 12.75 12 12.75C8.75 12.75 6.5 11 5.25 8C4.75 6.75 2.75 6.75 2.75 8.25Z'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 3.25, 6, 20, 19)]],
    // stem
    ['path', { d: 'M17.25 8.5C17.6 6.75 17.75 5.25 17.75 3.75H19.75C19.75 5.25 20 6.75 20.5 8.5Z', fill: col('c2'), class: 'wm-k' }],
    ['path', { d: 'M18.25 2.75H19.25A.75 .75 0 0 1 20 3.5V4.25H17.5V3.5A.75 .75 0 0 1 18.25 2.75Z', fill: col('shadow'), class: 'wm-k' }],
    ['path', { d: down(BODY, 0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: BODY, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: BODY, fill: url(1), class: 'wm-k' }],
    // ridge and tip
    ['path', { d: 'M4.75 10.75C6.5 14.75 10.25 16.6 14 16.25C16.75 16 18.4 13.75 18.75 10.5', stroke: col('shadow'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.3, class: 'wm-k' }],
    ['path', { d: 'M2.75 8.25C2.75 6.75 4.75 6.75 5.25 8L5.6 9.1L2.8 9.6Z', fill: col('shadow'), class: 'wm-k' }],
    ['path', { d: 'M6 14.5C7.5 16.25 9.75 17.4 12 17.6', stroke: col('shine'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-shine' }],
  ]
}
