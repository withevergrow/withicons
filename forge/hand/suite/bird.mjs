// forge/hand/suite/bird.mjs — a round songbird facing right: plump body with a round head, a violet wing and tail, an orange beak, a clear eye and two thin legs with toes.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'bird'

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

const LEG = v('c4', '#1F4FB8')

export default function render() {
  const body = 'M14.5 3.6C17.1 3.6 18.9 5.5 18.9 8C18.9 8.9 18.7 9.7 18.3 10.4C18.8 11.3 19 12.3 19 13.4C19 17.1 15.7 19.6 11.7 19.6C7.7 19.6 4.6 17.1 4.6 13.6C4.6 10.6 7.2 8.6 10.3 8.2C10.4 5.6 12.2 3.6 14.5 3.6Z'
  const tail = 'M6.2 11.4L1.6 8.8C1.1 8.5 0.7 8.9 0.9 9.4L3.4 15.2C3.6 15.7 4.1 15.8 4.6 15.5L6 14.6Z'
  const wing = 'M7.4 12.4C9.6 11.4 13.4 11.8 15 14.2C15.3 14.6 15.2 14.9 14.8 15.1C12.4 16.6 8.8 16 7.2 13.4C7 13 7.1 12.6 7.4 12.4Z'
  return [
    ['defs', {}, [lipG(0, col('c1')), lipG(1, col('c2')), sheenG(2, 1, 3.6, 21.5, 19.6)]],
    P('M10.4 19.2V21.4M13.4 19.2V21.4M9.2 21.6H11.2M12.2 21.6H14.2', { ...ST(LEG, 1) }),
    P(down(tail, 0.5), { fill: url(1) }, 'wm-shadow'),
    P(tail, { fill: col('c2') }),
    P(tail, { fill: url(2) }),
    P(down(body, 0.6), { fill: url(0) }, 'wm-shadow'),
    P(body, { fill: col('c1') }),
    P(body, { fill: url(2) }),
    P(wing, { fill: col('c2') }),
    P(wing, { fill: url(2) }),
    P('M18.6 6.6L21.9 7.9C22.3 8.05 22.3 8.45 21.9 8.6L18.6 9.9Z', { fill: col('accent'), stroke: col('accent'), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }),
    P(circ(15.6, 7.3, 1.1), { fill: col('edge') }),
    P(circ(15.85, 7.35, 0.6), { fill: v('ink', '#0B1E5B') }),
    P('M11.4 7.2A3.6 3.6 0 0 1 13.4 4.6', { ...ST(col('shine'), 0.9, 0.55) }, 'wm-shine'),
  ]
}
