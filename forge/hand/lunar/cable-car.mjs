// forge/hand/lunar/cable-car.mjs — a red lacquer gondola with two cream windows hanging by a gold hanger and pulley from a diagonal gold cable; the generated drawing left the cabin floating under a loose bar.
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
  const cabin = 'M7 9.5H17Q19 9.5 19 11.5V19Q19 21 17 21H7Q5 21 5 19V11.5Q5 9.5 7 9.5Z'
  const win = x => `M${x + 0.75} 11.5H${x + 3.5}Q${x + 4.25} 11.5 ${x + 4.25} 12.25V14.75Q${x + 4.25} 15.5 ${x + 3.5} 15.5H${x + 0.75}Q${x} 15.5 ${x} 14.75V12.25Q${x} 11.5 ${x + 0.75} 11.5Z`
  return [
    grads(id, 2, 21),
    ['path', { d: cap(1.75, 6.05, 22.25, 1.95, 0.5), fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: cap(12, 4, 12, 9.5, 0.55), fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: 'M8.75 8.25H15.25Q16 8.25 16 9V9.75H8V9Q8 8.25 8.75 8.25Z', fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: disc(12, 4, 1.2), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: cabin, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: win(6.875) + win(12.875), fill: C.tint, ...rim, class: 'wm-k' }],
    ['path', { d: 'M6.5 18H17.5', fill: 'none', stroke: C.accent, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: glint(6.6, 10.9, 0.5), fill: C.shine, class: 'wm-shine' }],
  ]
}
