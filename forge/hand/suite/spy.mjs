// forge/hand/suite/spy.mjs — an incognito spy: a pinched fedora with an orange band over a wide brim, and below it a pair of dark framed shades joined by a bridge, each lens with a glint.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'spy'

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

const LENS = v('ink', '#1E2A4A')

export default function render() {
  const crown = 'M6.3 9.9L7.35 5.2C7.75 3.5 9 3.1 10.4 3.7L12 4.5L13.6 3.7C15 3.1 16.25 3.5 16.65 5.2L17.7 9.9Z'
  const brim = 'M2 10.9C2 9.95 3.7 9.5 6.5 9.5H17.5C20.3 9.5 22 9.95 22 10.9C22 11.85 20.3 12.3 17.5 12.3H6.5C3.7 12.3 2 11.85 2 10.9Z'
  const hat = crown + brim
  const lens = x => `M${x} 14.6H${r2(x + 7)}V16.4C${r2(x + 7)} 18.4 ${r2(x + 5.6)} 19.6 ${r2(x + 3.75)} 19.6H${r2(x + 3.25)}C${r2(x + 1.4)} 19.6 ${x} 18.4 ${x} 16.4Z`
  const L = lens(2.75) + lens(14.25)
  return [
    ['defs', {}, [lipG(0, col('c1')), sheenG(1, 2, 3, 22, 12.3), lin(2, 3, 14, 20, 20, [stp(0, col('c2')), stp(1, LENS)]), sheenG(3, 2.75, 14.6, 21.25, 19.6)]],
    P(down(hat, 0.6), { fill: url(0) }, 'wm-shadow'),
    P(hat, { fill: col('c1') }),
    P(hat, { fill: url(1) }),
    P('M6.75 7.9H17.25L17.62 9.5H6.38Z', { fill: col('accent') }),
    // shades: frame bar, bridge, lenses, glints
    P('M2.75 14.6H21.25', { ...ST(col('c1'), 1.4) }, 'wm-a'),
    P(L, { fill: url(2), stroke: col('c1'), 'stroke-width': 0.9, 'stroke-linejoin': 'round' }, 'wm-a'),
    P(L, { fill: url(3) }, 'wm-a'),
    P('M9.75 15.3C10.9 14.7 13.1 14.7 14.25 15.3', { ...ST(col('c1'), 1.2) }, 'wm-a'),
    P('M4.6 16.1L6 17.5M16.1 16.1L17.5 17.5', { ...ST(col('shine'), 0.9, 0.8) }, 'wm-a'),
  ]
}
