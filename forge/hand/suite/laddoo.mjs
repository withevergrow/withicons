// forge/hand/suite/laddoo.mjs — one round sweet sitting in a blue dish
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'laddoo'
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

const DISH = 'M3 15.75H21C20.75 19.25 17.25 21.25 12 21.25C6.75 21.25 3.25 19.25 3 15.75Z'
const SPECKS = [[9, 9.5, 0.7], [12.6, 7.4, 0.6], [15.2, 10.4, 0.7], [11.2, 12.3, 0.65], [14.1, 13.7, 0.6], [8.4, 13, 0.55], [16.3, 7.9, 0.5], [10.4, 5.9, 0.45]]

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'accent'), lin(1, 6, 4, 18, 17, [stop(0, 'shine', 0.32), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.3)]), lipG(2, 'c1'), sheenG(3, 3, 15.75, 21, 21.25)]],
    ['circle', { cx: 12, cy: 10.9, r: 7.25, fill: url(0), class: 'wm-shadow' }],
    ['circle', { cx: 12, cy: 10.3, r: 7.25, fill: col('accent'), class: 'wm-k' }],
    ['circle', { cx: 12, cy: 10.3, r: 7.25, fill: url(1), class: 'wm-k' }],
    // grainy boondi texture
    ...SPECKS.map(([cx, cy, r]) => ['circle', { cx, cy, r, fill: col('shadow'), 'fill-opacity': 0.26, class: 'wm-k' }]),
    ...SPECKS.slice(0, 5).map(([cx, cy]) => ['circle', { cx: r2(cx - 0.7), cy: r2(cy + 1.1), r: 0.4, fill: col('shine'), 'fill-opacity': 0.6, class: 'wm-shine' }]),
    ['path', { d: 'M7.4 7.6A5.5 5.5 0 0 1 10.6 4.9', stroke: col('shine'), 'stroke-width': 1.1, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-shine' }],
    // dish
    ['path', { d: down(DISH, 0.6), fill: url(2), class: 'wm-shadow' }],
    ['path', { d: DISH, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: DISH, fill: url(3), class: 'wm-k' }],
    ['path', { d: 'M6.25 18H17.75', stroke: col('edge'), 'stroke-width': 1.1, 'stroke-linecap': 'round', 'stroke-opacity': 0.8, class: 'wm-k' }],
  ]
}
