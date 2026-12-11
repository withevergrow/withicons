// forge/hand/suite/mandarin-orange.mjs — a round mandarin with a dimple at the top, a short violet stem and a teal leaf, peel pores and a soft highlight
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'mandarin-orange'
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

const PORES = [[8.5, 15.5], [11.25, 17.9], [14.75, 16.75], [16.4, 12.75], [12.6, 10.2], [9.4, 11.6], [15, 9.6], [12.4, 14.4]]

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'accent'), lin(1, 5, 6, 19, 21, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.28)]), sheenG(2, 12.5, 2, 19, 6.5)]],
    ['circle', { cx: 12, cy: 13.85, r: 7.75, fill: url(0), class: 'wm-shadow' }],
    ['circle', { cx: 12, cy: 13.25, r: 7.75, fill: col('accent'), class: 'wm-k' }],
    ['circle', { cx: 12, cy: 13.25, r: 7.75, fill: url(1), class: 'wm-k' }],
    ...PORES.map(([cx, cy]) => ['circle', { cx, cy, r: 0.42, fill: col('shadow'), 'fill-opacity': 0.24, class: 'wm-k' }]),
    ['ellipse', { cx: 12, cy: 6.4, rx: 1.6, ry: 0.65, fill: col('shadow'), 'fill-opacity': 0.3, class: 'wm-k' }],
    ['path', { d: 'M6.9 11.1A5.6 5.6 0 0 1 9.4 8', stroke: col('shine'), 'stroke-width': 1.15, 'stroke-linecap': 'round', 'stroke-opacity': 0.65, class: 'wm-shine' }],
    // stem and leaf
    ['path', { d: 'M12 6.25V3.75', stroke: col('c2'), 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: 'M12.5 4.9C13.4 2.6 16.4 1.6 19.25 2.6C18.25 5 15.25 6.1 12.5 4.9Z', fill: col('c3'), stroke: col('c3'), 'stroke-width': 0.6, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: 'M12.5 4.9C13.4 2.6 16.4 1.6 19.25 2.6C18.25 5 15.25 6.1 12.5 4.9Z', fill: url(2), class: 'wm-a' }],
    ['path', { d: 'M13.6 4.4C15 3.6 16.5 3.1 17.9 3', stroke: col('edge'), 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-a' }],
  ]
}
