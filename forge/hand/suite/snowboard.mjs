// forge/hand/suite/snowboard.mjs — a snowboard on the diagonal: a long blue board with rounded nose and tail and a waisted sidecut,
// two violet boot bindings with straps and an orange slanted graphic stripe between them; the generated drawing was a pill with two dots.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'snowboard'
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
// local frame: u along the board (nose up-right), v across; rotated -45 degrees about the centre
const K = Math.SQRT1_2
const tr = d => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (_, c, a) => {
  const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
  const pt = (u, v) => [r2(12 + (u + v) * K), r2(12 + (v - u) * K)]
  if (c === 'A') { const [x, y] = pt(n[5], n[6]); return `A${n.slice(0, 5).join(' ')} ${x} ${y}` }
  const out = []
  for (let i = 0; i < n.length; i += 2) out.push(...pt(n[i], n[i + 1]))
  return c + out.join(' ')
})
const BOARD = tr('M-5.5 -3.25Q0 -2.5 5.5 -3.25C9 -3.6 11.4 -2.6 11.4 0C11.4 2.6 9 3.6 5.5 3.25Q0 2.5 -5.5 3.25C-9 3.6 -11.4 2.6 -11.4 0C-11.4 -2.6 -9 -3.6 -5.5 -3.25Z')
const boot = u => tr(`M${u - 0.9} -2.6L${u + 0.9} -2.6A1 1 0 0 1 ${u + 1.9} -1.6L${u + 1.9} 1.6A1 1 0 0 1 ${u + 0.9} 2.6L${u - 0.9} 2.6A1 1 0 0 1 ${u - 1.9} 1.6L${u - 1.9} -1.6A1 1 0 0 1 ${u - 0.9} -2.6Z`)
const BOOTS = boot(-5) + boot(5)
const STRAPS = tr('M-5.6 -2.9L-5.6 2.9M4.4 -2.9L4.4 2.9')
const STRIPE = tr('M-0.4 -2.65L1.4 -2.65L0.4 2.65L-1.4 2.65Z')

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 3.5, 3.5, 20.5, 20.5), lipG(2, 'c2'), sheenG(3, 5, 5, 19, 19)]],
    ...plane(BOARD, 'c1', 0, 1, 'wm-k'),
    
    ['path', { d: STRIPE, fill: col('accent'), class: 'wm-k' }],
    ...plane(BOOTS, 'c2', 2, 3, 'wm-a'),
    line(STRAPS, 'edge', 0.8, 'wm-a', 0.75),
  ]
}
