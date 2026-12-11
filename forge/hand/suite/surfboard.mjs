// forge/hand/suite/surfboard.mjs — a surfboard on the diagonal: a pointed nose up-right, a rounded tail with a violet fin, a bold
// orange stripe across the deck, and a tiny curling wave below; the generated plain shape with a line read as a leaf.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'surfboard'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
const r2 = v => Math.round(v * 100) / 100
// move an absolute path (M L H V C Q A Z, numbers space-separated) down by dy: the depth lip
const YS = { M: [1], L: [1], H: [], V: [0], C: [1, 3, 5], Q: [1, 3], A: [6], Z: [] }, PER = { M: 2, L: 2, H: 1, V: 1, C: 6, Q: 4, A: 7, Z: 1 }
const shift = (d, dy = 0.6) => d.replace(/([MLHVCQAZ])([^MLHVCQAZ]*)/g, (_, c, args) => {
  const n = (args.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((v, i) => YS[c].includes(i % PER[c]) ? r2(v + dy) : v).join(' ')
})
const rr = (x, y, w, h, r) => `M${r2(x + r)} ${y}H${r2(x + w - r)}A${r} ${r} 0 0 1 ${r2(x + w)} ${r2(y + r)}V${r2(y + h - r)}A${r} ${r} 0 0 1 ${r2(x + w - r)} ${r2(y + h)}H${r2(x + r)}A${r} ${r} 0 0 1 ${x} ${r2(y + h - r)}V${r2(y + r)}A${r} ${r} 0 0 1 ${r2(x + r)} ${y}Z`
// a flat plane: depth lip, base colour, sheen
const plane = (d, role, lip, sheen, cls = 'wm-k', extra = {}) => [
  ['path', { d: shift(d), fill: url(lip), class: 'wm-shadow', ...extra }],
  ['path', { d, fill: col(role), class: cls, ...extra }],
  ['path', { d, fill: url(sheen), class: cls, ...extra }],
]
// a thick stroked bar painted like a plane
const bar = (d, role, w, lip, sheen, cls = 'wm-k') => {
  const s = { fill: 'none', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
  return [
    ['path', { d: shift(d), stroke: url(lip), class: 'wm-shadow', ...s }],
    ['path', { d, stroke: col(role), class: cls, ...s }],
    ['path', { d, stroke: url(sheen), class: cls, ...s }],
  ]
}
const line = (d, role, w, cls = 'wm-k', op) => ['path', { d, fill: 'none', stroke: col(role), 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }), class: cls }]
const K = Math.SQRT1_2
const tr = d => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (_, c, a) => {
  const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
  const pt = (u, v) => [r2(11 + (u + v) * K), r2(11.5 + (v - u) * K)]
  if (c === 'A') { const [x, y] = pt(n[5], n[6]); return `A${n.slice(0, 5).join(' ')} ${x} ${y}` }
  const out = []
  for (let i = 0; i < n.length; i += 2) out.push(...pt(n[i], n[i + 1]))
  return c + out.join(' ')
})
const BOARD = tr('M11 0C8 -2.1 4 -3.4 -0.5 -3.4C-5.5 -3.4 -9.5 -2.7 -10.25 -1.1C-10.5 -0.4 -10.5 0.4 -10.25 1.1C-9.5 2.7 -5.5 3.4 -0.5 3.4C4 3.4 8 2.1 11 0Z')
const FIN = tr('M-8.75 2.4L-7 5.6C-6.8 6 -6.3 6 -6.2 5.5L-5.5 2.6Z')
const STRIPE = tr('M3.25 -3.1L5 -2.8L5 2.8L3.25 3.1Z')

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 3, 3, 19.5, 19.5), lipG(2, 'c2'), sheenG(3, 3, 14, 10, 21)]],
    ...plane(FIN, 'c2', 2, 3, 'wm-k'),
    ...plane(BOARD, 'c1', 0, 1, 'wm-k'),
    line(tr('M-8.5 0L8.5 0'), 'edge', 0.7, 'wm-k', 0.45),
    ['path', { d: STRIPE, fill: col('accent'), class: 'wm-a' }],
    // tiny curling wave
    line('M14.25 20.5C15.25 19.25 16.25 19.25 17.25 20.25C18.25 21.25 19.25 21.25 20.25 20C21 19 20.6 17.6 19.4 17.6C18.6 17.6 18.3 18.4 18.75 18.9', 'c3', 1.3, 'wm-deco'),
  ]
}
