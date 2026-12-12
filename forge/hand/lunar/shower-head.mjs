// forge/hand/lunar/shower-head.mjs — an angled shower head on a gold pipe from the wall: a red lacquer cone, a cream faceplate dotted with nozzles and gold spray streaks; the generated drawing read as an umbrella.
import { C } from '../../styles/_lunar-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const disc = (cx, cy, r) => `M${r2(cx - r)} ${r2(cy)}a${r2(r)} ${r2(r)} 0 1 0 ${r2(2 * r)} 0a${r2(r)} ${r2(r)} 0 1 0 ${r2(-2 * r)} 0z`
const glint = (x, y, r) => {
  const w = r * 0.09
  return `M${r2(x)} ${r2(y - r)}Q${r2(x + w)} ${r2(y - w)} ${r2(x + r)} ${r2(y)}Q${r2(x + w)} ${r2(y + w)} ${r2(x)} ${r2(y + r)}` +
    `Q${r2(x - w)} ${r2(y + w)} ${r2(x - r)} ${r2(y)}Q${r2(x - w)} ${r2(y - w)} ${r2(x)} ${r2(y - r)}z`
}
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
// red lacquer (0) and gold foil (1) gradients, shared by every shape
const grads = (id, y0, y1) => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: y0, x2: 0, y2: y1, gradientUnits: 'userSpaceOnUse' }, [st(0, C.c1), st(0.45, C.c1), st(1, C.c2)]],
  ['linearGradient', { id: id(1), x1: 3.5, y1: y0, x2: 20.5, y2: y1, gradientUnits: 'userSpaceOnUse' },
    [st(0, C.accent), st(0.28, C.shine), st(0.5, C.accent), st(0.78, C.edge), st(1, C.accent)]],
]]

// the head is drawn pointing down and turned 35 degrees so it sprays down and to the right
const TH = -35 * Math.PI / 180, CS = Math.cos(TH), SN = Math.sin(TH), CX = 10.5, CY = 10
const rp = (x, y) => [CX + x * CS - y * SN, CY + x * SN + y * CS]
const rot = d => d.replace(/([MLQA])([^MLQAZ]*)/g, (m, c, a) => {
  const n = a.trim().split(/[\s,]+/).map(Number)
  if (c === 'A') { const [x, y] = rp(n[5], n[6]); return `A${n[0]} ${n[1]} ${r2(n[2] - 35)} ${n[3]} ${n[4]} ${r2(x)} ${r2(y)}` }
  const o = []
  for (let i = 0; i < n.length; i += 2) { const [x, y] = rp(n[i], n[i + 1]); o.push(r2(x) + ' ' + r2(y)) }
  return c + o.join(' ')
})
const rdisc = (x, y, r) => { const [a, b] = rp(x, y); return disc(a, b, r) }

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const [nx, ny] = rp(0, -4.75), [px, py] = rp(0, -6.5)
  const pipe = `M2 3.5H5.5Q${r2(px - 1)} 3.5 ${r2(px)} ${r2(py)}L${r2(nx)} ${r2(ny)}`
  const cone = rot('M-1.4 -4L1.4 -4L4.9 0.1L-4.9 0.1Z')
  const plate = rot('M-5.1 0.4A5.1 1.7 0 0 0 5.1 0.4A5.1 1.7 0 0 0 -5.1 0.4Z')
  const holes = [-3, -1, 1, 3].map(x => rdisc(x, 0.55, 0.38)).join('')
  const spray = [[-3.5, -4.6], [-1.2, -1.5], [1.2, 1.5], [3.5, 4.6]].map(([a, b]) =>
    rot(`M${a} 3.2L${r2(a + (b - a) * 0.35)} 4.8`) + rot(`M${r2(a + (b - a) * 0.65)} 6.2L${b} 7.8`)).join('')
  return [
    grads(id, 2, 21),
    ['path', { d: pipe, fill: 'none', stroke: url(1), 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: 'M1.5 1.75V5.25', fill: 'none', stroke: url(1), 'stroke-width': 1.2, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: cone, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: plate, fill: C.tint, ...rim, class: 'wm-k' }],
    ['path', { d: holes, fill: C.c2, class: 'wm-k' }],
    ['path', { d: spray, fill: 'none', stroke: url(1), 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-s' }],
  ]
}
