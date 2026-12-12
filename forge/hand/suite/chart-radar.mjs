// forge/hand/suite/chart-radar.mjs — a radar chart: a blue pentagon plate holding a light page with one inner pentagon
// grid ring and five faint spokes, and a single violet data polygon with five clean vertices (wm-a); the generated
// drawing stacked several thick outlines that went muddy at 24px.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'chart-radar'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])

const r2 = v => Math.round(v * 100) / 100
const CX = 12, CY = 12.85
const vert = (k, r, dy = 0) => {
  const a = -Math.PI / 2 + k * 2 * Math.PI / 5
  return [r2(CX + r * Math.cos(a)), r2(CY + dy + r * Math.sin(a))]
}
const poly = (rs, dy = 0) => 'M' + rs.map((r, k) => vert(k, r, dy).join(' ')).join('L') + 'Z'
const ring = (r, dy = 0) => poly([r, r, r, r, r], dy)
// a pentagon with softened corners (each corner cut t along both edges and bridged by a quadratic)
const soft = (r, t, dy = 0) => {
  const V = [0, 1, 2, 3, 4].map(k => vert(k, r, dy))
  const lerp = (a, b, f) => [r2(a[0] + (b[0] - a[0]) * f), r2(a[1] + (b[1] - a[1]) * f)]
  let d = ''
  for (let k = 0; k < 5; k++) {
    const p = V[(k + 4) % 5], v = V[k], n = V[(k + 1) % 5]
    const a = lerp(v, p, t), b = lerp(v, n, t)
    d += `${k ? 'L' : 'M'}${a.join(' ')}Q${v.join(' ')} ${b.join(' ')}`
  }
  return d + 'Z'
}

const R = 9.7      // plate
const P = 7.2      // light page
const G = 3.9      // inner grid ring
const DATA = [0.84, 0.56, 0.74, 0.36, 0.62].map(f => f * P)

export default function render() {
  const spokes = [0, 1, 2, 3, 4].map(k => `M${CX} ${CY}L${vert(k, P).join(' ')}`).join('')
  return [
    ['defs', {}, [
      lipG(0, 'c1'),
      sheenG(1, 2.5, 3.5, 21.5, 21),
      sheenG(2, 5, 6, 19, 19),
    ]],
    ['path', { d: soft(R, 0.16, 0.6), fill: url(0), class: 'wm-shadow' }],
    ['path', { d: soft(R, 0.16), fill: col('c1'), class: 'wm-k' }],
    ['path', { d: soft(R, 0.16), fill: url(1), class: 'wm-k' }],
    ['path', { d: soft(P, 0.1), fill: col('tint'), class: 'wm-k' }],
    ['path', { d: ring(G), stroke: col('ink'), 'stroke-width': 0.6, 'stroke-opacity': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: spokes, stroke: col('ink'), 'stroke-width': 0.6, 'stroke-opacity': 0.3, 'stroke-linecap': 'round', class: 'wm-k' }],
    // the data shape
    ['path', { d: poly(DATA), fill: col('c2'), 'fill-opacity': 0.9, stroke: col('c2'), 'stroke-width': 1.1, 'stroke-linejoin': 'round', 'stroke-opacity': 1, class: 'wm-a' }],
    ['path', { d: poly(DATA), fill: url(2), class: 'wm-a' }],
    ...DATA.map((r, k) => { const [x, y] = vert(k, r); return ['circle', { cx: x, cy: y, r: 0.85, fill: col('c2'), class: 'wm-a' }] }),
  ]
}
