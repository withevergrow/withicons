// forge/hand/suite/kayak.mjs — a kayak seen from above: a pointed blue hull tilted across the frame with a light deck line and a deep cockpit oval, crossed by a thin violet paddle with two separate orange blades; the generated drawing merged paddle and hull into a blob.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'kayak'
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

const CX = 12, CY = 13
const TH = -20 * Math.PI / 180
const U = [Math.cos(TH), Math.sin(TH)], V = [-Math.sin(TH), Math.cos(TH)]
const P = (u, v) => [r2(CX + U[0] * u + V[0] * v), r2(CY + U[1] * u + V[1] * v)]
const s = p => `${p[0]} ${p[1]}`
const L = 10, H = 3.1
const HULL = `M${s(P(-L, 0))}Q${s(P(0, -2 * H))} ${s(P(L, 0))}Q${s(P(0, 2 * H))} ${s(P(-L, 0))}Z`
const ell = (c, rx, ry, deg) => {
  const a = deg * Math.PI / 180, dx = r2(rx * Math.cos(a)), dy = r2(rx * Math.sin(a))
  const p1 = `${r2(c[0] - dx)} ${r2(c[1] - dy)}`, p2 = `${r2(c[0] + dx)} ${r2(c[1] + dy)}`
  return `M${p1}A${rx} ${ry} ${deg} 0 1 ${p2}A${rx} ${ry} ${deg} 0 1 ${p1}Z`
}
const COCKPIT = ell(P(0.5, 0), 2.9, 1.45, -20)
// paddle: from upper right to lower left through the cockpit
const D = [0.6, -0.8]
const Q = t => [r2(CX + D[0] * t), r2(CY + D[1] * t)]
const SHAFT = `M${s(Q(-6.2))}L${s(Q(6.2))}`
const BLADES = ell(Q(8), 2.1, 1.05, -53.13) + ell(Q(-8), 2.1, 1.05, -53.13)

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2.5, 6, 21.5, 20), lipG(2, 'accent'), sheenG(3, 5, 4, 19, 22)]],
    // water ripples
    ['path', { d: 'M14 20.5H19.5M16.5 22H20.5', stroke: col('c4'), 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-deco' }],
    ...plane(HULL, 'c1', 0, 1),
    ['path', { d: `M${s(P(-8.5, 0))}L${s(P(-3.4, 0))}M${s(P(4.4, 0))}L${s(P(8.5, 0))}`, stroke: col('edge'), 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-k' }],
    ['path', { d: COCKPIT, fill: col('c2'), class: 'wm-k' }],
    ['path', { d: ell(P(0.5, 0.25), 2.1, 0.85, -20), fill: col('shadow'), 'fill-opacity': 0.55, class: 'wm-k' }],
    // paddle
    ['path', { d: SHAFT, stroke: col('c2'), 'stroke-width': 1.1, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: down(BLADES), fill: url(2), class: 'wm-a' }],
    ['path', { d: BLADES, fill: col('accent'), class: 'wm-a' }],
    ['path', { d: BLADES, fill: url(3), class: 'wm-a' }],
  ]
}
