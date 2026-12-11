// forge/hand/suite/pichkari.mjs — a Holi pichkari tilted up to the right: a fat blue barrel with two violet bands, a violet T-handle plunger at the back, a tapered nozzle and a fan of orange, teal and violet colour drops spraying from it; the generated drawing was a thin syringe.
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

const NAME = 'pichkari'

// drawn level around (12, 12), then baked at a 30 degree upward tilt
const A = -Math.PI / 6, CA = Math.cos(A), SA = Math.sin(A)
const P = (x, y) => { const dx = x - 12, dy = y - 12; return `${r2(11.1 + dx * CA - dy * SA)} ${r2(13.3 + dx * SA + dy * CA)}` }
const poly = pts => 'M' + pts.map(p => P(...p)).join('L') + 'Z'
const BARREL = poly([[6.4, 8.9], [15.4, 8.9], [15.4, 15.1], [6.4, 15.1]])
const BANDS = poly([[8.2, 8.9], [9.4, 8.9], [9.4, 15.1], [8.2, 15.1]]) + poly([[12.6, 8.9], [13.8, 8.9], [13.8, 15.1], [12.6, 15.1]])
const NOZZLE = poly([[15.4, 10.3], [17.2, 11.3], [19.2, 11.5], [19.2, 12.5], [17.2, 12.7], [15.4, 13.7]])
const ROD = poly([[2.9, 11.3], [6.4, 11.3], [6.4, 12.7], [2.9, 12.7]])
const GRIP = poly([[1.9, 8.4], [3.2, 8.4], [3.2, 15.6], [1.9, 15.6]])
const CAP = poly([[5.6, 8.4], [6.6, 8.4], [6.6, 15.6], [5.6, 15.6]])

const SPRAY = ([x, y]) => {
  const pt = (deg, d) => `${r2(x + Math.cos(deg * Math.PI / 180) * d)} ${r2(y + Math.sin(deg * Math.PI / 180) * d)}`
  return `M${pt(-30, 0.2)}L${pt(-54, 4)}A4 4 0 0 1 ${pt(-6, 4)}Z`
}

export default function render() {
  const sj = { 'stroke-linejoin': 'round' }
  const tip = P(19.2, 12).split(' ').map(Number)
  return [
    ['defs', {}, [lipG(0, 'c1'), lipG(1, 'c2'), sheenG(2, 4, 5, 18, 21)]],
    // plunger
    ['path', { d: down(ROD + GRIP), fill: url(1), stroke: url(1), 'stroke-width': 0.8, ...sj, class: 'wm-shadow' }],
    ['path', { d: ROD + GRIP, fill: col('c2'), stroke: col('c2'), 'stroke-width': 0.8, ...sj, class: 'wm-k' }],
    // barrel and nozzle
    ['path', { d: down(BARREL + NOZZLE), fill: url(0), stroke: url(0), 'stroke-width': 1.2, ...sj, class: 'wm-shadow' }],
    ['path', { d: BARREL + NOZZLE, fill: col('c1'), stroke: col('c1'), 'stroke-width': 1.2, ...sj, class: 'wm-k' }],
    ['path', { d: BANDS + CAP, fill: col('c2'), class: 'wm-k' }],
    ['path', { d: BARREL + NOZZLE, fill: url(2), stroke: url(2), 'stroke-width': 1.2, ...sj, class: 'wm-k' }],
    ['path', { d: `M${P(10.2, 10.6)}L${P(11.8, 10.6)}`, stroke: col('edge'), 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-opacity': 0.8, class: 'wm-shine' }],
    // the colour spray: a jet that fans out of the nozzle into a splash, with loose drops beyond it
    ['path', { d: SPRAY(tip), fill: col('accent'), stroke: col('accent'), 'stroke-width': 0.6, 'stroke-linejoin': 'round', class: 'wm-s' }],
    ...[[-54, 'accent', 1.05], [-30, 'accent', 1.2], [-6, 'accent', 1.05]].map(([deg, role, rr]) => ['circle', { cx: r2(tip[0] + Math.cos(deg * Math.PI / 180) * 4), cy: r2(tip[1] + Math.sin(deg * Math.PI / 180) * 4), r: rr, fill: col(role), class: 'wm-s' }]),
    ...[[-66, 'c3', 6, 0.8], [-38, 'c2', 6.4, 0.85], [-12, 'c3', 6.1, 0.75]].map(([deg, role, d, rr]) => ['circle', { cx: r2(tip[0] + Math.cos(deg * Math.PI / 180) * d), cy: r2(tip[1] + Math.sin(deg * Math.PI / 180) * d), r: rr, fill: col(role), class: 'wm-s' }]),
  ]
}
