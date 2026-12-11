// forge/hand/suite/taco.mjs — a taco side-on: a golden half-moon shell standing on its fold with a lighter inner fold edge, and teal lettuce and violet onion spilling over the curved top as jagged leaves; the generated drawing was a cloud on a slab.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'taco'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy = 0.6) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = Math.round((v[i] + dy) * 100) / 100
  return c + v.join(' ')
})
const r2 = v => Math.round(v * 100) / 100
// one suite plane: deep lip just below, the hue, then the sheen
const plane = (d, role, lip, sheen, cls = 'wm-k') => [
  ['path', { d: down(d), fill: url(lip), class: cls === 'wm-k' ? 'wm-shadow' : cls }],
  ['path', { d, fill: col(role), class: cls }],
  ['path', { d, fill: url(sheen), class: cls }],
]

const CX = 12, CY = 19.5
const pt = (a, rx, ry) => `${r2(CX + rx * Math.cos(a))} ${r2(CY - ry * Math.sin(a))}`
// jagged lettuce: alternating peaks and valleys around a half ellipse
const LEAVES = (() => {
  const n = 13
  let d = `M${pt(Math.PI, 8.5, 8)}`
  for (let i = 0; i <= n; i++) {
    const a = Math.PI * (0.93 - 0.86 * i / n)
    const peak = i % 2 === 1
    d += `L${pt(a, peak ? 10.5 : 9.3, peak ? 11.25 : 9.25)}`
  }
  return d + `L${pt(0, 8.5, 8)}Z`
})()
const SHELL = 'M2.5 19.5A9.5 8.5 0 0 1 21.5 19.5Z'
const FOLD = 'M5 19.5A7 6 0 0 1 19 19.5'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'accent'), sheenG(1, 2.5, 11, 21.5, 19.5), sheenG(3, 1.5, 8, 22.5, 19.5)]],
    ['path', { d: LEAVES, fill: col('c3'), stroke: col('c3'), 'stroke-width': 0.6, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: LEAVES, fill: url(3), class: 'wm-a' }],
    // tomato
    ['circle', { cx: 6.25, cy: 11.6, r: 1.4, fill: col('c2'), class: 'wm-a' }],
    ['circle', { cx: 13.6, cy: 9.3, r: 1.4, fill: col('c2'), class: 'wm-a' }],
    ['circle', { cx: 18.6, cy: 12.4, r: 1.3, fill: col('c2'), class: 'wm-a' }],
    ...plane(SHELL, 'accent', 0, 1),
    ['path', { d: FOLD, stroke: col('edge'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-k' }],
    ['circle', { cx: 8.5, cy: 15.75, r: 0.5, fill: col('edge'), 'fill-opacity': 0.6, class: 'wm-k' }],
    ['circle', { cx: 12, cy: 17.25, r: 0.5, fill: col('edge'), 'fill-opacity': 0.6, class: 'wm-k' }],
    ['circle', { cx: 15.5, cy: 15.75, r: 0.5, fill: col('edge'), 'fill-opacity': 0.6, class: 'wm-k' }],
  ]
}
