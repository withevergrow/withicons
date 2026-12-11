// forge/hand/lunar/megaphone-off.mjs — an intact red lacquer megaphone with a gold mouth ring and handle, struck through by the jade slash the other lunar -off icons use; the generated drawing broke the megaphone into chunks.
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
  const horn = 'M4.25 9H8.25L17 4.75V19.25L8.25 15H4.25Q3 15 3 13.75V10.25Q3 9 4.25 9Z'
  const handle = 'M7 15H10.25L10.75 18.75Q10.9 19.75 9.9 19.75H8.9Q8 19.75 7.75 18.85Z'
  const mouth = 'M17.75 3.5H18.75Q20 3.5 20 4.75V19.25Q20 20.5 18.75 20.5H17.75Q16.5 20.5 16.5 19.25V4.75Q16.5 3.5 17.75 3.5Z'
  return [
    grads(id, 3, 21),
    ['path', { d: handle, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: horn, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: mouth, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: 'M8.25 9V15', fill: 'none', stroke: C.accent, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: cap(3.9, 3.9, 20.1, 20.1, 0.95), fill: C.c3, ...rim, class: 'wm-s' }],
    ['path', { d: glint(5.5, 10.5, 0.55), fill: C.shine, class: 'wm-shine' }],
  ]
}
