// forge/hand/suite/balloon.mjs — a party balloon: a glossy blue egg-shaped balloon tapering to a pointed knot, with a curly string trailing below.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'balloon'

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

export default function render() {
  const bal = 'M12 1.6C16.3 1.6 19.3 4.8 19.3 9C19.3 13.4 15.8 17.1 12 17.1C8.2 17.1 4.7 13.4 4.7 9C4.7 4.8 7.7 1.6 12 1.6Z'
  const knot = 'M12 16.6L13.4 18.5C13.55 18.75 13.4 19 13.1 19H10.9C10.6 19 10.45 18.75 10.6 18.5Z'
  return [
    ['defs', {}, [lipG(0, col('c1')), sheenG(1, 4.7, 1.6, 19.3, 17.1)]],
    P('M12 19C12.9 19.9 12.9 20.5 12 21.1C11.1 21.7 11.2 22.3 12.2 22.6', { ...ST(col('c2'), 1.1) }),
    P(knot, { fill: url(0) }),
    P(down(bal, 0.6), { fill: url(0) }, 'wm-shadow'),
    P(bal, { fill: col('c1') }),
    P(bal, { fill: url(1) }),
    P('M7.4 7.6A5 5 0 0 1 10.4 4.3', { ...ST(col('shine'), 1.5, 0.6) }, 'wm-shine'),
    P(circ(7.2, 10, 0.55), { fill: col('shine'), 'fill-opacity': 0.5 }, 'wm-shine'),
  ]
}
