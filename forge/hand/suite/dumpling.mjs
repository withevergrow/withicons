// forge/hand/suite/dumpling.mjs — a crescent jiaozi dumpling: a half-moon on a flat base whose top edge is a row of pleats,
// each pleat fold drawn down into the body; the generated drawing was a flat dome that read as a bun or a hat.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'dumpling'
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

const r2 = v => Math.round(v * 100) / 100
const CX = 12, CY = 19, RX = 9.25, RY = 11.75, N = 8
const pt = deg => [r2(CX + RX * Math.cos(deg * Math.PI / 180)), r2(CY + RY * Math.sin(deg * Math.PI / 180))]
const P = Array.from({ length: N + 1 }, (_, i) => pt(198 + (144 * i) / N))
const bumps = P.slice(1).map((p, i) => {
  const q = P[i], rr = r2(Math.hypot(p[0] - q[0], p[1] - q[1]) * 0.6)
  return `A${rr} ${rr} 0 0 1 ${p[0]} ${p[1]}`
}).join('')
const BODY = `M4.25 19.5C3.25 19.5 2.75 18.75 2.75 17.75C2.75 17 2.75 16 ${P[0][0]} ${P[0][1]}${bumps}` +
  `C21.25 16 21.25 17 21.25 17.75C21.25 18.75 20.75 19.5 19.75 19.5Z`
// pleat folds: from each valley between two bumps, running in toward the base centre
const FOLDS = P.slice(1, -1).map(([x, y]) => {
  const dx = CX - x, dy = 21 - y, l = Math.hypot(dx, dy)
  return `M${x} ${y}L${r2(x + (dx / l) * 2.6)} ${r2(y + (dy / l) * 3.25)}`
}).join('')

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2.75, 7, 21.25, 19.5)]],
    ['path', { d: down(BODY, 0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: BODY, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: BODY, fill: url(1), class: 'wm-k' }],
    ['path', { d: FOLDS, stroke: col('shadow'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: 'M5.5 17C7 15.25 9.5 14.5 12 14.5', stroke: col('shine'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-shine' }],
  ]
}
