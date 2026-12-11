// forge/hand/suite/snowman.mjs — a bold snowman filling the canvas: two big stacked snow spheres, a beanie with a pompom, a thick scarf with a hanging end, stubby twig arms, coal eyes and buttons and a big carrot nose.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'snowman'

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

const SNOW = v('c1', '#FFFFFF'), SNOW2 = v('tint', '#C9D8F4'), HAT = v('c2', '#7B61F0'), SCARF = v('accent', '#FF5D5D')
const CARROT = v('c4', '#FF8A1F'), COAL = v('ink', '#1E2A4A'), TWIG = v('c3', '#6B4A33')

export default function render() {
  const balls = circ(12, 16.6, 5.4) + circ(12, 9.2, 3.9)
  const cuff = rrect(7.4, 4.9, 16.6, 6.9, 1)
  const dome = 'M8.4 5.2C8.4 2.9 10 1.9 12 1.9C14 1.9 15.6 2.9 15.6 5.2Z'
  const band = 'M7.9 12.1C10.4 13.3 13.6 13.3 16.1 12.1L16.6 14C13.8 15.5 10.2 15.5 7.4 14Z'
  const tail = 'M13.4 14.2L15.8 13.7L16.9 18.3A0.7 0.7 0 0 1 16.4 19.1L15 19.4A0.7 0.7 0 0 1 14.2 18.9Z'
  return [
    ['defs', {}, [
      lin(0, 8, 5, 17, 22, [stp(0, SNOW), stp(1, SNOW2)]),
      lipG(1, SNOW2), sheenG(2, 6.5, 5, 17.5, 22),
      lipG(3, SCARF), sheenG(4, 7, 1.5, 17, 19.5),
    ]],
    // stubby twig arms with one finger each
    P('M7.4 15.4L3.9 12.6M4.9 13.4L4.2 11.4M16.6 15.4L20.1 12.6M19.1 13.4L19.8 11.4', { ...ST(TWIG, 1.5) }, 'wm-a'),
    // snow: deep lip, faint rim so it reads on white, base, sheen
    P(down(balls, 0.6), { fill: url(1) }, 'wm-shadow'),
    P(balls, { fill: url(0), stroke: col('shadow'), 'stroke-width': 0.6, 'stroke-opacity': 0.22 }),
    P(balls, { fill: url(2) }),
    // coal eyes, buttons, carrot
    P(circ(10.5, 8.6, 0.62) + circ(13.5, 8.6, 0.62) + circ(12, 17.4, 0.7) + circ(12, 19.9, 0.7), { fill: COAL }),
    P('M11.6 9.7C11.8 9.2 12.4 9.15 12.7 9.4L17.4 10.6C17.7 10.7 17.7 11 17.4 11.05L12.6 11.3C12 11.3 11.4 10.6 11.6 9.7Z', { fill: CARROT }),
    // thick scarf with a hanging end
    P(down(tail + band, 0.5), { fill: url(3) }, 'wm-a'),
    P(tail, { fill: SCARF }, 'wm-a'),
    P(band, { fill: SCARF }, 'wm-a'),
    P(tail + band, { fill: url(4) }, 'wm-a'),
    P('M14.4 16.7L16.4 16.3', { ...ST(col('shine'), 0.6, 0.6) }, 'wm-a'),
    // beanie + pompom
    P(dome + cuff, { fill: HAT }, 'wm-a'),
    P(dome + cuff, { fill: url(4) }, 'wm-a'),
    P(circ(12, 1.9, 1.15), { fill: SNOW, stroke: col('shadow'), 'stroke-width': 0.5, 'stroke-opacity': 0.22 }, 'wm-a'),
    P('M8.6 6.9H15.4', { ...ST(col('shadow'), 0.6, 0.25) }, 'wm-a'),
    P('M8.9 13.6A5 4 0 0 0 7.6 16.2', { ...ST(col('shine'), 1, 0.9) }, 'wm-shine'),
  ]
}
