// forge/hand/suite/stop.mjs — a media stop sign: a blue octagon with the suite sheen and a light rounded-square stop glyph, so it can never be mistaken for the plain square shape.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'stop'

const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const v = (role, hex) => hex ? `var(--with-suite-${role}, ${hex})` : col(role)
const stp = (offset, c, op) => ['stop', op == null ? { offset, 'stop-color': c } : { offset, 'stop-color': c, 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, c) => lin(n, 0, -40, 0, 80, [stp(0, c), stp(1, col('shadow'))])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stp(0, col('shine'), 0.3), stp(0.5, col('shine'), 0), stp(0.5, col('shadow'), 0), stp(1, col('shadow'), 0.24)])
const r2 = x => Math.round(x * 100) / 100
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const n = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < n.length; i++) if (NY[c].includes(i % NN[c])) n[i] = r2(n[i] + dy)
  return c + n.join(' ')
})
const circ = (x, y, r) => `M${r2(x - r)} ${y}A${r} ${r} 0 1 1 ${r2(x + r)} ${y}A${r} ${r} 0 1 1 ${r2(x - r)} ${y}Z`
const ell = (x, y, rx, ry) => `M${r2(x - rx)} ${y}A${rx} ${ry} 0 1 1 ${r2(x + rx)} ${y}A${rx} ${ry} 0 1 1 ${r2(x - rx)} ${y}Z`
const rrect = (x0, y0, x1, y1, r) => `M${r2(x0 + r)} ${y0}H${r2(x1 - r)}A${r} ${r} 0 0 1 ${x1} ${r2(y0 + r)}V${r2(y1 - r)}A${r} ${r} 0 0 1 ${r2(x1 - r)} ${y1}H${r2(x0 + r)}A${r} ${r} 0 0 1 ${x0} ${r2(y1 - r)}V${r2(y0 + r)}A${r} ${r} 0 0 1 ${r2(x0 + r)} ${y0}Z`
const P = (d, attrs, cls = 'wm-k') => ['path', { d, ...attrs, class: cls }]
const ST = (c, w, op) => ({ stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) })

// rounded regular octagon, apothem a, corner radius r
function octagon(a, r, dy = 0) {
  const t = a * Math.tan(Math.PI / 8)
  const V = [[-t, -a], [t, -a], [a, -t], [a, t], [t, a], [-t, a], [-a, t], [-a, -t]].map(([x, y]) => [12 + x, 12 + y + dy])
  let d = ''
  V.forEach((p, i) => {
    const pr = V[(i + 7) % 8], nx = V[(i + 1) % 8]
    const k = (q, s) => { const dx = q[0] - p[0], dyy = q[1] - p[1], L = Math.hypot(dx, dyy); return [r2(p[0] + dx / L * s), r2(p[1] + dyy / L * s)] }
    const a0 = k(pr, r), a1 = k(nx, r)
    d += `${i ? 'L' : 'M'}${a0[0]} ${a0[1]}Q${r2(p[0])} ${r2(p[1])} ${a1[0]} ${a1[1]}`
  })
  return d + 'Z'
}

export default function render() {
  const O = octagon(10, 1.6)
  return [
    ['defs', {}, [lipG(0, col('c1')), sheenG(1, 2, 2, 22, 22)]],
    P(octagon(10, 1.6, 0.6), { fill: url(0) }, 'wm-shadow'),
    P(O, { fill: col('c1') }),
    P(O, { fill: url(1) }),
    P(rrect(8, 8, 16, 16, 1.5), { fill: col('edge') }),
    P('M6.1 8.4L8.4 6.1', { ...ST(col('shine'), 1.4, 0.5) }, 'wm-shine'),
  ]
}
