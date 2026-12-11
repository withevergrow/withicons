// forge/hand/suite/mehndi-hand.mjs — an open blue palm with five clear fingers, orange mehndi tips and a flower on the palm, over a violet wrist cuff
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'mehndi-hand'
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

const HAND = 'M6.6 13V7.4A1.15 1.15 0 0 1 8.9 7.4V11.25H9.5V5.4A1.15 1.15 0 0 1 11.8 5.4V11H12.4V6.15A1.15 1.15 0 0 1 14.7 6.15V11.25H15.3V8.55A1.05 1.05 0 0 1 17.4 8.55V15C17.4 17.75 16.25 19 15.5 19.75H8.5C8 19.25 7.25 18.25 6.6 17.25L3.75 13.2A1.15 1.15 0 0 1 5.6 11.85Z'
const cap = (x0, x1, top) => { const r = r2((x1 - x0) / 2), y = r2(top + r); return `M${x0} ${y}A${r} ${r} 0 0 1 ${x1} ${y}V${r2(y + 0.8)}H${x0}Z` }
const TIPS = cap(6.6, 8.9, 6.25) + cap(9.5, 11.8, 4.25) + cap(12.4, 14.7, 5) + cap(15.3, 17.4, 7.5)
const PETALS = Array.from({ length: 6 }, (_, k) => { const a = k * Math.PI / 3 - Math.PI / 2; return [r2(12 + 1.85 * Math.cos(a)), r2(14.5 + 1.85 * Math.sin(a))] })

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 3.5, 4, 17.5, 20), sheenG(2, 7.5, 18.75, 16.5, 22)]],
    ['path', { d: down(HAND, 0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: HAND, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: HAND, fill: url(1), class: 'wm-k' }],
    // mehndi: dyed fingertips, a flower on the palm, dotted vines up the fingers
    ['path', { d: TIPS, fill: col('accent'), class: 'wm-a' }],
    ...PETALS.map(([cx, cy]) => ['circle', { cx, cy, r: 0.75, fill: col('accent'), class: 'wm-a' }]),
    ['circle', { cx: 12, cy: 14.5, r: 1.05, fill: col('edge'), class: 'wm-a' }],
    ['path', { d: 'M10.65 7.5V9.75M13.55 8.25V10M7.75 9.25V11', stroke: col('edge'), 'stroke-width': 0.85, 'stroke-linecap': 'round', 'stroke-dasharray': '0.01 1.6', 'stroke-opacity': 0.9, class: 'wm-a' }],
    // wrist cuff
    ['path', { d: 'M8.75 18.75H15.25A1.25 1.25 0 0 1 16.5 20V20.75A1.25 1.25 0 0 1 15.25 22H8.75A1.25 1.25 0 0 1 7.5 20.75V20A1.25 1.25 0 0 1 8.75 18.75Z', fill: col('c2'), class: 'wm-k' }],
    ['path', { d: 'M8.75 18.75H15.25A1.25 1.25 0 0 1 16.5 20V20.75A1.25 1.25 0 0 1 15.25 22H8.75A1.25 1.25 0 0 1 7.5 20.75V20A1.25 1.25 0 0 1 8.75 18.75Z', fill: url(2), class: 'wm-k' }],
    ['path', { d: 'M9.75 20.4H14.25', stroke: col('edge'), 'stroke-width': 0.85, 'stroke-linecap': 'round', 'stroke-dasharray': '0.01 1.5', 'stroke-opacity': 0.9, class: 'wm-k' }],
  ]
}
