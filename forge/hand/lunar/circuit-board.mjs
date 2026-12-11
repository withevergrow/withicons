// forge/hand/lunar/circuit-board.mjs — a red lacquer circuit board with a gold-foil rim: a deep crimson chip in the centre
// with gold pins, four gold traces running out to round gold pads with cream centres; the generated drawing was a slab.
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

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const board = 'M5 3.5H19Q21 3.5 21 5.5V18.5Q21 20.5 19 20.5H5Q3 20.5 3 18.5V5.5Q3 3.5 5 3.5Z'
  const chip = 'M9.6 9H14.4Q15 9 15 9.6V14.4Q15 15 14.4 15H9.6Q9 15 9 14.4V9.6Q9 9 9.6 9Z'
  const traces = 'M9 11H6.5V7.6M15 13H17.5V16.4M13 9V6.5H16.4M11 15V17.5H7.6'
  const pads = [[6.5, 7], [17.5, 17], [17, 6.5], [7, 17.5]]
  return [
    grads(id, 3.5, 20.5),
    ['path', { d: board, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: traces, fill: 'none', stroke: url(1), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: pads.map(([x, y]) => disc(x, y, 1.15)).join(''), fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: pads.map(([x, y]) => disc(x, y, 0.42)).join(''), fill: C.tint, class: 'wm-a' }],
    ['path', { d: chip, fill: C.c2, ...rim, class: 'wm-k' }],
    ['path', { d: disc(10.3, 10.3, 0.45), fill: C.accent, class: 'wm-shine' }],
    ['path', { d: glint(5.3, 5.8, 0.8), fill: C.shine, class: 'wm-shine' }],
  ]
}
