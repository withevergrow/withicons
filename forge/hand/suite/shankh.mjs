// forge/hand/suite/shankh.mjs — a shankh (conch) on the diagonal: a pointed spire of stacked whorls at the upper left, a fat body with three knobs on its shoulder tapering to a narrow canal tip at the lower right, and a long light lip opening along its belly; the generated drawing was a blob that read as a hat or a leaf.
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

const NAME = 'shankh'

// drawn level (spire left, canal right) around (12, 12), then baked at a 24 degree tilt
const K = 1.08, A = 24 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A)
const xy = (x, y) => { const dx = x - 12, dy = y - 12; return [12 + K * (dx * CA - dy * SA), 13.6 + K * (dx * SA + dy * CA)] }
const P = (x, y) => xy(x, y).map(r2).join(' ')
const ell = (cx, cy, a, b) => `M${P(cx - a, cy)}A${r2(a * K)} ${r2(b * K)} 24 1 1 ${P(cx + a, cy)}A${r2(a * K)} ${r2(b * K)} 24 1 1 ${P(cx - a, cy)}Z`
const circ = (cx, cy, rr) => ell(cx, cy, rr, rr)
const SPIRE = `M${P(1, 11.3)}L${P(3.6, 10)}L${P(3.6, 12.4)}Z` + ell(3.9, 11.2, 2.2, 1.4) + ell(6.5, 11.1, 2.4, 2.3) + ell(9.6, 11, 3, 3.4)
const BODY = `M${P(9.4, 7.4)}C${P(13.2, 5.6)} ${P(17.4, 6.2)} ${P(19.8, 9.2)}L${P(22.6, 11.3)}L${P(19.9, 12.6)}C${P(18, 15.6)} ${P(13.6, 17.4)} ${P(9.4, 14.8)}Z`
const KNOBS = circ(12.2, 6.6, 1.05) + circ(15.3, 6.6, 1.05) + circ(18.1, 7.8, 0.95)
const SHELL = SPIRE + BODY + KNOBS
const LIP = `M${P(10.2, 14.2)}C${P(13.6, 13)} ${P(17.4, 12.2)} ${P(21.4, 11.6)}C${P(18.8, 14.8)} ${P(14.4, 16.8)} ${P(10.2, 14.2)}Z`
const SEAMS = `M${P(5.4, 10)}C${P(5.9, 10.8)} ${P(5.9, 11.6)} ${P(5.4, 12.4)}M${P(8.3, 9.2)}C${P(9, 10.4)} ${P(9, 11.8)} ${P(8.3, 13)}M${P(12, 8.6)}C${P(12.8, 10)} ${P(12.8, 11.6)} ${P(12.2, 13)}`

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2, 3, 22, 21)]],
    ['path', { d: down(SHELL), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: SHELL, fill: col('c1'), class: 'wm-k' }],
    ['path', { d: SHELL, fill: url(1), class: 'wm-k' }],
    ['path', { d: SEAMS, stroke: col('edge'), 'stroke-width': 1, 'stroke-linecap': 'round', fill: 'none', 'stroke-opacity': 0.8, class: 'wm-k' }],
    // the lip opening
    ['path', { d: LIP, fill: col('tint'), class: 'wm-a' }],
    ['path', { d: `M${P(12.4, 14.4)}C${P(15, 13.8)} ${P(17.4, 13.1)} ${P(19.6, 12.4)}`, stroke: col('c2'), 'stroke-width': 0.9, 'stroke-linecap': 'round', fill: 'none', class: 'wm-a' }],
  ]
}
