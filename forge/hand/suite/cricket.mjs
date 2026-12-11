// forge/hand/suite/cricket.mjs — a cricket bat on the diagonal (wide flat blade with sloped shoulders, thin handle with a
// violet grip) and a warm ball with a seam beside the blade; the generated drawing read as a baton or a syringe.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'cricket'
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

const BLADE = 'M2.75 17.75L10.75 9.75L13.4 9.4L14.6 10.6L14.25 13.25L6.25 21.25Z'
const rd = { 'stroke-width': 1.5, 'stroke-linejoin': 'round' }

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2.75, 9.4, 14.6, 21.25), sheenG(2, 15.25, 14.75, 20.75, 20.25)]],
    // handle and grip
    ['path', { d: 'M13.75 10.25L19.5 4.5', stroke: col('c1'), 'stroke-width': 1.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M16 8L19.6 4.4', stroke: col('c2'), 'stroke-width': 2.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M16.6 6.4L17.6 7.4M18 5L19 6', stroke: col('shadow'), 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.4, class: 'wm-k' }],
    // blade
    ['path', { d: down(BLADE, 0.6), fill: url(0), stroke: url(0), ...rd, class: 'wm-shadow' }],
    ['path', { d: BLADE, fill: col('c1'), stroke: col('c1'), ...rd, class: 'wm-k' }],
    ['path', { d: BLADE, fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M4.9 18L12 10.9', stroke: col('shine'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-opacity': 0.45, class: 'wm-shine' }],
    // ball
    ['circle', { cx: 18, cy: 17.5, r: 2.75, fill: col('accent'), class: 'wm-a' }],
    ['circle', { cx: 18, cy: 17.5, r: 2.75, fill: url(2), class: 'wm-a' }],
    ['path', { d: 'M16 15.6C17.4 16.4 18.9 17.9 19.9 19.5', stroke: col('shine'), 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-dasharray': '0.6 0.7', 'stroke-opacity': 0.9, class: 'wm-a' }],
  ]
}
