// forge/hand/suite/jalebi.mjs — a jalebi: one thick, crinkled open coil of fried batter (about two turns, the outer end free) with a glossy syrup highlight; the generated drawing was a smooth blob with white lines that read as a snail shell.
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

const NAME = 'jalebi'

// the coil: an Archimedean spiral whose radius ripples a little along its length (the crinkled batter)
const coil = (dr = 0, wob = 0.32) => {
  const pts = []
  const T0 = 0.6, T1 = Math.PI * 2 * 1.85
  let s = 0, prev = null
  for (let t = T0; t <= T1 + 1e-9; t += 0.07) {
    const base = 1.0 + (t / (Math.PI * 2)) * 3.95 + dr
    const ph = s / 1.9 * Math.PI * 2
    const rr = base + wob * Math.sin(ph)
    const p = [12 + rr * Math.cos(t + 1.3), 12.2 + rr * Math.sin(t + 1.3)]
    if (prev) s += Math.hypot(p[0] - prev[0], p[1] - prev[1])
    prev = p
    pts.push(p)
  }
  return pts
}
const RAW = coil()
const xs = RAW.map(p => p[0]), ys = RAW.map(p => p[1])
const OX = 12 - (Math.min(...xs) + Math.max(...xs)) / 2, OY = 12 - (Math.min(...ys) + Math.max(...ys)) / 2
const toD = (pts, dy = 0) => 'M' + pts.map(([x, y]) => `${r2(x + OX)} ${r2(y + OY + dy)}`).join('L')
const C = coil()
const D = toD(C)
// the highlight rides the outer turn's upper left, just inside its crest
const HI = toD(coil(-0.35, 0).filter(([x, y], i, a) => i > a.length * 0.62 && i < a.length * 0.86))

export default function render() {
  const s = { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 3, 3, 21, 21)]],
    ['path', { d: toD(C, 0.6), stroke: url(0), 'stroke-width': 2.3, ...s, class: 'wm-shadow' }],
    ['path', { d: D, stroke: col('c1'), 'stroke-width': 2.3, ...s, class: 'wm-k' }],
    ['path', { d: D, stroke: url(1), 'stroke-width': 2.3, ...s, class: 'wm-k' }],
    ['path', { d: HI, stroke: col('shine'), 'stroke-width': 0.8, ...s, 'stroke-opacity': 0.75, class: 'wm-shine' }],
  ]
}
