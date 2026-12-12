// forge/hand/suite/stroller.mjs — a pram in side view: a deep blue basket body with a violet folding hood over its back half, a push handle rising from its front edge to a grip, and two violet wheels with light hubs fixed to the body by short struts; the generated drawing floated the wheels as loose coloured blobs.
import { col } from '../../styles/_suite-core.mjs'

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
const down = (d, dy = 0.6) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = r2(v[i] + dy)
  return c + v.join(' ')
})

const NAME = 'stroller'

const BASKET = 'M2.8 10.4H18.2A.8 .8 0 0 1 19 11.2C19 14.6 16.2 17 12.6 17H8.6C5.4 17 2.8 14.6 2.8 11.4V11.2A.8 .8 0 0 1 3.6 10.4Z'
const HOOD = 'M2.8 9.6C2.8 5.6 5.8 2.6 9.8 2.6H10.6V9.6Z'
const wheel = (cx, cy) => [
  ['circle', { cx, cy: r2(cy + 0.6), r: 2.5, fill: url(1), class: 'wm-shadow' }],
  ['circle', { cx, cy, r: 2.5, fill: col('c2'), class: 'wm-k' }],
  ['circle', { cx, cy, r: 1, fill: col('tint'), class: 'wm-k' }],
]

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), lipG(1, 'c2'), sheenG(2, 2.8, 10.4, 19, 17), sheenG(3, 2.8, 2.6, 10.6, 9.6)]],
    // handle
    ['path', { d: 'M17.4 10.8L19.8 4.6H21.6', stroke: col('c2'), 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none', class: 'wm-k' }],
    // struts
    ['path', { d: 'M7.4 16.2L6.4 19.2M14 16.2L15 19.2', stroke: col('c2'), 'stroke-width': 1.3, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: down(BASKET), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: BASKET, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: BASKET, fill: url(2), class: 'wm-k' }],
    ['path', { d: 'M5.4 13H16.2', stroke: col('edge'), 'stroke-width': 1.1, 'stroke-linecap': 'round', 'stroke-opacity': 0.8, class: 'wm-k' }],
    // hood (sways)
    ['path', { d: HOOD, fill: col('c2'), class: 'wm-a' }],
    ['path', { d: HOOD, fill: url(3), class: 'wm-a' }],
    ['path', { d: 'M5.2 9.4C5.2 7.2 6.4 5.6 8 4.9', stroke: col('edge'), 'stroke-width': 0.9, 'stroke-linecap': 'round', fill: 'none', 'stroke-opacity': 0.6, class: 'wm-a' }],
    ...wheel(6.2, 19.6), ...wheel(15.2, 19.6),
  ]
}
