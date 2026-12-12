// forge/hand/suite/peacock-feather.mjs — a peacock feather on the diagonal: a violet quill running from the bottom left into a long teal vane whose lower edges fray into barbs, ending in a clear eye of orange, violet and blue rings near the tip; the generated drawing was a round head on a thin stem that read as a key or a music note.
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

const NAME = 'peacock-feather'

const B = [6.2, 17.8], T = [20.6, 3.4]
const L = Math.hypot(T[0] - B[0], T[1] - B[1])
const U = [(T[0] - B[0]) / L, (T[1] - B[1]) / L], N = [-U[1], U[0]]
const at = (t, w) => [B[0] + U[0] * L * t + N[0] * w, B[1] + U[1] * L * t + N[1] * w]
// vane half-width along the axis: slim at the quill, full around the eye, round at the tip
const T0 = 0
const W = t => t > 0.7 ? 4.3 * Math.sqrt(Math.max(0, 1 - ((t - 0.7) / 0.3) ** 2)) : 4.3 * Math.pow(Math.sin(Math.PI / 2 * t / 0.7), 1.3)
const vane = () => {
  const side = sgn => {
    const p = []
    const n = 72
    for (let i = 0; i <= n; i++) {
      const t = T0 + (1 - T0) * i / n
      // barbs: the lower two thirds of each edge fray into a zigzag
      const fray = t < 0.56 && t > 0.03 ? (i % 6 < 3 ? 0.3 : -1.3 * (1 - t / 0.56) - 0.25) : 0
      p.push(at(t, sgn * Math.max(0, W(t) + fray)))
    }
    return p
  }
  const a = side(1), b = side(-1).reverse()
  return 'M' + [...a, ...b].map(([x, y]) => `${r2(x)} ${r2(y)}`).join('L') + 'Z'
}
const VANE = vane()
const ell = (t, a, b, off = 0) => {
  const c = at(t, off)
  const p = [c[0] - U[0] * a, c[1] - U[1] * a], q = [c[0] + U[0] * a, c[1] + U[1] * a]
  return `M${r2(p[0])} ${r2(p[1])}A${a} ${b} -45 1 1 ${r2(q[0])} ${r2(q[1])}A${a} ${b} -45 1 1 ${r2(p[0])} ${r2(p[1])}Z`
}
const TE = 0.72
export default function render() {
  const q0 = at(-0.2, 0), q1 = at(0.62, 0)
  return [
    ['defs', {}, [lipG(0, 'c3'), sheenG(1, 3, 3, 21, 21)]],
    ['path', { d: `M${r2(q0[0])} ${r2(q0[1])}L${r2(q1[0])} ${r2(q1[1])}`, stroke: col('c2'), 'stroke-width': 1.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: down(VANE), fill: url(0), stroke: url(0), 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-shadow' }],
    ['path', { d: VANE, fill: col('c3'), stroke: col('c3'), 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: VANE, fill: url(1), class: 'wm-k' }],
    // midrib inlay up to the eye
    ['path', { d: `M${r2(at(0.04, 0)[0])} ${r2(at(0.04, 0)[1])}L${r2(at(0.5, 0)[0])} ${r2(at(0.5, 0)[1])}`, stroke: col('edge'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-k' }],
    // the eye
    ['path', { d: ell(TE, 3.5, 2.9), fill: col('accent'), class: 'wm-a' }],
    ['path', { d: ell(TE - 0.015, 2.55, 2.05), fill: col('c2'), class: 'wm-a' }],
    ['path', { d: ell(TE - 0.03, 1.55, 1.25), fill: col('c1'), class: 'wm-a' }],
    ['circle', { cx: r2(at(TE - 0.015, 0.45)[0]), cy: r2(at(TE - 0.015, 0.45)[1]), r: 0.45, fill: col('shine'), 'fill-opacity': 0.85, class: 'wm-shine' }],
  ]
}
