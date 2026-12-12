// forge/hand/lunar/pinata.mjs — a plump gold-foil donkey piñata hanging from a cord, banded with red paper fringe, with stubby legs, perked ears and a red tassel tail; the generated drawing was a thin blocky donkey that read as a chair.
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
// a capsule from (x1, y1) to (x2, y2) with radius r
const cap = (x1, y1, x2, y2, r) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * r, ny = dx / L * r
  return `M${r2(x1 + nx)} ${r2(y1 + ny)}L${r2(x2 + nx)} ${r2(y2 + ny)}A${r2(r)} ${r2(r)} 0 0 0 ${r2(x2 - nx)} ${r2(y2 - ny)}` +
    `L${r2(x1 - nx)} ${r2(y1 - ny)}A${r2(r)} ${r2(r)} 0 0 0 ${r2(x1 + nx)} ${r2(y1 + ny)}Z`
}

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const body = 'M5.5 10.75H13.75L15 6.5H19.25Q21 6.5 21 8.25V8.75Q21 10.5 19.25 10.5H17.25L16.75 12.5V14Q16.75 16.75 14 16.75H5.5Q2.75 16.75 2.75 14V13.5Q2.75 10.75 5.5 10.75Z'
  const legs = [4.5, 7.25, 11.25, 14].map(x => `M${x} 15.5H${x + 2}V19.25Q${x + 2} 20 ${x + 1.25} 20H${x + 0.75}Q${x} 20 ${x} 19.25Z`).join('')
  const fringe = 'M2.9 12.6H16.75V13.6H2.75ZM3.5 15.1H16.1V16.1H4.5ZM14.4 8.6H20.95V9.6H14.1Z'
  return [
    grads(id, 2, 21),
    ['path', { d: 'M9 2.75V10.75', fill: 'none', stroke: C.c2, 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: disc(9, 2.25, 0.85), fill: 'none', stroke: url(1), 'stroke-width': 0.6, class: 'wm-k' }],
    ['path', { d: legs, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: cap(15.75, 6.75, 15.25, 3.5, 0.75) + cap(17.75, 6.75, 18, 3.5, 0.75), fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: body, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: fringe, fill: url(0), class: 'wm-k' }],
    ['path', { d: disc(18.6, 7.6, 0.45), fill: C.c2, class: 'wm-k' }],
    ['path', { d: 'M3 12.25Q1.5 12.5 1.75 15', fill: 'none', stroke: C.c2, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: 'M1.75 14.5Q2.75 14.5 2.75 16.5V18.5Q1.75 19 0.75 18.5V16.5Q0.75 14.5 1.75 14.5Z', fill: url(0), ...rim, class: 'wm-a' }],
    ['path', { d: glint(5.6, 11.9, 0.5), fill: C.shine, class: 'wm-shine' }],
  ]
}
