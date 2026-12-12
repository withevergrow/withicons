// forge/hand/lunar/blinds.mjs — a gold head rail over five even red lacquer slats on two gold ladder strings, with a pull cord and knob at the side; the generated drawing was a muddy mass at 24px.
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
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const slats = [6.75, 9.75, 12.75, 15.75, 18.75].map(y => `M4.25 ${y}H17.25Q18 ${y} 18 ${y + 0.95}Q18 ${y + 1.9} 17.25 ${y + 1.9}H4.25Q3.5 ${y + 1.9} 3.5 ${y + 0.95}Q3.5 ${y} 4.25 ${y}Z`).join('')
  return [
    grads(id, 2.5, 21.5),
    ['path', { d: 'M7 5V20.5M14.5 5V20.5', fill: 'none', stroke: C.accent, 'stroke-width': 0.4, class: 'wm-shine' }],
    ['path', { d: slats, fill: url(0), ...rim, class: 'wm-a' }],
    ['path', { d: 'M20.75 5.25V16.5', fill: 'none', stroke: url(1), 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M20.75 15.75Q21.75 15.75 21.75 17.5Q21.75 19.25 20.75 19.25Q19.75 19.25 19.75 17.5Q19.75 15.75 20.75 15.75Z', fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: 'M3.25 2.75H20.75Q22 2.75 22 4V4.25Q22 5.5 20.75 5.5H3.25Q2 5.5 2 4.25V4Q2 2.75 3.25 2.75Z', fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: glint(5, 7.6, 0.5), fill: C.shine, class: 'wm-shine' }],
  ]
}
