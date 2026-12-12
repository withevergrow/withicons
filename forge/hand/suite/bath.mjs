// forge/hand/suite/bath.mjs — a bathtub: a rounded blue basin under a raised rim, a tap curving over the edge, orange clawed feet and a few foam bubbles rising above the water.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'bath'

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

const FOAM = v('tint', '#E4EEFF'), TAP = v('c2', '#7B61F0'), FEET = v('accent', '#FF7A3D')

export default function render() {
  const rim = rrect(1.8, 10.6, 22.2, 12.8, 1.1)
  const basin = 'M3.2 12.4H20.8V14.6C20.8 17.4 18.6 19.6 15.8 19.6H8.2C5.4 19.6 3.2 17.4 3.2 14.6Z'
  const tub = rim + basin
  return [
    ['defs', {}, [lipG(0, col('c1')), sheenG(1, 1.8, 10.6, 22.2, 19.6)]],
    // tap: pipe up from the rim and over, 
    P('M4.6 10.8V5.6C4.6 4.2 5.6 3.3 6.9 3.3C8.2 3.3 9.1 4.2 9.1 5.6V6.6', { ...ST(TAP, 1.6) }),
    // feet
    P('M5.6 18.6L4.6 21.4M18.4 18.6L19.4 21.4', { ...ST(FEET, 1.7) }),
    // foam bubbles over the rim
    P(circ(12.6, 9.6, 1.9) + circ(16, 8.8, 2.4) + circ(19.1, 9.8, 1.6), { fill: FOAM, stroke: col('c1'), 'stroke-width': 0.6, 'stroke-opacity': 0.6 }, 'wm-deco'),
    P(circ(11.4, 5.6, 0.7), { fill: FOAM, stroke: col('c1'), 'stroke-width': 0.6, 'stroke-opacity': 0.6 }, 'wm-deco'),
    P(down(tub, 0.6), { fill: url(0) }, 'wm-shadow'),
    P(tub, { fill: col('c1') }),
    P(tub, { fill: url(1) }),
    P('M6.2 14.6C6.2 16.2 7.3 17.2 8.8 17.2', { ...ST(col('edge'), 1.1, 0.75) }),
    P('M3.6 11.7H8', { ...ST(col('shine'), 0.8, 0.6) }, 'wm-shine'),
  ]
}
