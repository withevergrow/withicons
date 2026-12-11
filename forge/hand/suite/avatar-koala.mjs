// forge/hand/suite/avatar-koala.mjs — a calm koala face: two big round fluffy ears with light tufted insides, a wide head, small gentle eyes and a large dark oval nose.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'avatar-koala'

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

const FLUFF = v('c2', '#E4EEFF'), DARK = v('c4', '#0B1E5B')

export default function render() {
  const ears = circ(4.9, 8.1, 4.1) + circ(19.1, 8.1, 4.1)
  const head = ell(12, 13.6, 7.4, 6.8)
  // tufted inner ear: a few overlapping puffs
  const tuft = (x, s) => circ(x, 8.6, 1.9) + circ(r2(x - s * 0.9), 7, 1.2) + circ(r2(x - s * 1.4), 8.9, 1.1)
  return [
    ['defs', {}, [lipG(0, col('c1')), sheenG(1, 0.8, 4, 23.2, 20.4)]],
    P(down(ears, 0.6), { fill: url(0) }, 'wm-shadow'),
    P(ears, { fill: col('c1') }),
    P(ears, { fill: url(1) }),
    P(tuft(5.4, 1) + tuft(18.6, -1), { fill: FLUFF }),
    P(down(head, 0.6), { fill: url(0) }, 'wm-shadow'),
    P(head, { fill: col('c1') }),
    P(head, { fill: url(1) }),
    // calm eyes
    P(circ(8.4, 12.4, 1.05) + circ(15.6, 12.4, 1.05), { fill: col('edge') }, 'wm-a'),
    P(circ(8.5, 12.55, 0.6) + circ(15.5, 12.55, 0.6), { fill: DARK }, 'wm-a'),
    // big oval nose with a glint, small mouth
    P('M12 11.4C13.5 11.4 14.3 12.6 14.3 14.4C14.3 16.3 13.3 17.4 12 17.4C10.7 17.4 9.7 16.3 9.7 14.4C9.7 12.6 10.5 11.4 12 11.4Z', { fill: DARK }),
    P('M11 12.9C11.2 12.5 11.5 12.3 11.9 12.2', { ...ST(col('shine'), 0.7, 0.6) }),
    P('M10.8 18.6C11.5 19.1 12.5 19.1 13.2 18.6', { ...ST(DARK, 0.8, 0.7) }),
    P('M6.6 10.4A6.6 6 0 0 1 9.6 7.6', { ...ST(col('shine'), 1, 0.5) }, 'wm-shine'),
  ]
}
