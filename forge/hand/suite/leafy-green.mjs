// forge/hand/suite/leafy-green.mjs — a head of leafy greens: a broad blue leaf with a frilly, ruffled edge and a pale midrib with
// side veins, a second teal leaf peeking behind, on a short stem; the generated drawing was a cloud with a slash through it.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'leafy-green'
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
// leaf in its own frame: base B, tip T; u along the leaf (0..1), v across
const leaf = (B, T, Wmax, lobes) => {
  const L = Math.hypot(T[0] - B[0], T[1] - B[1]), ux = (T[0] - B[0]) / L, uy = (T[1] - B[1]) / L, px = uy, py = -ux
  const P = (u, v) => `${r2(B[0] + ux * u * L + px * v)} ${r2(B[1] + uy * u * L + py * v)}`
  const W = u => Wmax * Math.pow(Math.sin(Math.PI * (0.06 + 0.94 * Math.min(u, 1))), 0.5) * (0.6 + 0.4 * u)
  const edge = (s, from, to) => {
    let d = ''
    const step = (to - from) / lobes
    for (let i = 0; i < lobes; i++) {
      const a = from + step * i, b = a + step, m = (a + b) / 2
      d += `Q${P(m, s * W(m) * 1.14)} ${P(b, s * W(b) * (Math.abs(b - 1) < 1e-6 ? 0 : 0.88))}`
    }
    return d
  }
  return { P, W, d: `M${P(0, 0)}${edge(1, 0, 1)}${edge(-1, 1, 0)}Z` }
}
const FRONT = leaf([7, 17], [19.75, 4.25], 6.4, 7)
const BACK = leaf([6.5, 17.5], [4.25, 4], 4.6, 5)
const RIB = `M${FRONT.P(0, 0)}L${FRONT.P(0.84, 0)}`
const VEINS = [0.3, 0.52].map(u => `M${FRONT.P(u, 0)}Q${FRONT.P(u + 0.08, 0.3 * FRONT.W(u))} ${FRONT.P(u + 0.14, 0.55 * FRONT.W(u + 0.14))}M${FRONT.P(u, 0)}Q${FRONT.P(u + 0.08, -0.3 * FRONT.W(u))} ${FRONT.P(u + 0.14, -0.55 * FRONT.W(u + 0.14))}`).join('')

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 4, 3.5, 21, 20), lipG(2, 'c3'), sheenG(3, 2, 3, 12, 21.5)]],
    ...bar(`M3.25 21.25Q4.75 19.5 ${FRONT.P(0.04, 0)}`, 'c3', 2.4, 2, 3, 'wm-k'),
    ...plane(BACK.d, 'c3', 2, 3, 'wm-k'),
    ...plane(FRONT.d, 'c1', 0, 1, 'wm-k'),
    line(RIB, 'edge', 1.5, 'wm-k', 0.8),
    line(VEINS, 'edge', 0.85, 'wm-k', 0.7),
  ]
}
