// forge/hand/suite/avatar-fox.mjs — a fox face: tall pointed ears with violet insides, wide cheeks tapering to a pointed muzzle, a light cheek ruff, almond eyes with pupils and a dark nose at the snout tip.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'avatar-fox'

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

const RUFF = v('c3', '#F2F7FF'), INNER = v('c2', '#7B61F0'), DARK = v('c4', '#0B1E5B')

export default function render() {
  const head = 'M12 21C10.4 19.6 7.4 17.8 2.6 15.2C3.6 13.6 4.2 11.9 4.2 10.2L3.2 2.8C3.1 2.2 3.6 1.9 4.1 2.3L9.4 6.6C11.1 6.1 12.9 6.1 14.6 6.6L19.9 2.3C20.4 1.9 20.9 2.2 20.8 2.8L19.8 10.2C19.8 11.9 20.4 13.6 21.4 15.2C16.6 17.8 13.6 19.6 12 21Z'
  const ears = 'M4.9 4.6L8.2 7.3C7 8 6.1 8.9 5.5 10Z' + 'M19.1 4.6L15.8 7.3C17 8 17.9 8.9 18.5 10Z'
  const ruff = 'M2.6 15.2C5.2 14.2 8.1 13.7 9.9 14.9C10.9 15.6 11.5 16.6 12 17.8C12.5 16.6 13.1 15.6 14.1 14.9C15.9 13.7 18.8 14.2 21.4 15.2C16.6 17.8 13.6 19.6 12 21C10.4 19.6 7.4 17.8 2.6 15.2Z'
  const eyes = 'M7.3 11.6C7.9 10.6 9.4 10.4 10.4 11.3C9.8 12.4 8.3 12.6 7.3 11.6Z' + 'M16.7 11.6C16.1 10.6 14.6 10.4 13.6 11.3C14.2 12.4 15.7 12.6 16.7 11.6Z'
  return [
    ['defs', {}, [lipG(0, col('c1')), sheenG(1, 2.6, 2, 21.4, 21)]],
    P(down(head, 0.6), { fill: url(0) }, 'wm-shadow'),
    P(head, { fill: col('c1') }),
    P(ears, { fill: INNER }),
    P(ruff, { fill: RUFF }),
    P(head, { fill: url(1) }),
    P(eyes, { fill: col('edge') }, 'wm-a'),
    P(circ(8.9, 11.45, 0.55) + circ(15.1, 11.45, 0.55), { fill: DARK }, 'wm-a'),
    P('M10.6 18.4H13.4C13.7 18.4 13.8 18.7 13.6 18.9L12.4 20.1C12.2 20.3 11.8 20.3 11.6 20.1L10.4 18.9C10.2 18.7 10.3 18.4 10.6 18.4Z', { fill: DARK }),
    P('M9.6 6.9C10.7 6.6 11.6 6.5 12.4 6.55', { ...ST(col('shine'), 0.9, 0.55) }, 'wm-shine'),
  ]
}
