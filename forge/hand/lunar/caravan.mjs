// forge/hand/lunar/caravan.mjs — a rounded red lacquer caravan with one cream window, a dark door, a gold paper-cut stripe, a single wheel and a gold tow hitch, each part spaced apart; the generated drawing crowded them into a lump.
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
  const body = 'M7 5.5H15Q19 5.5 19 10V15Q19 16.5 17.5 16.5H4Q2.5 16.5 2.5 15V10Q2.5 5.5 7 5.5Z'
  return [
    grads(id, 5, 20.5),
    ['path', { d: cap(18.5, 14.75, 21.5, 16.25, 0.55), fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: disc(21.6, 16.3, 0.8), fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M5.75 8.25H9.25Q10 8.25 10 9V11Q10 11.75 9.25 11.75H5.75Q5 11.75 5 11V9Q5 8.25 5.75 8.25Z', fill: C.tint, ...rim, class: 'wm-k' }],
    ['path', { d: 'M13.25 8.5H15.75Q16.5 8.5 16.5 9.25V16.5H12.5V9.25Q12.5 8.5 13.25 8.5Z', fill: C.c2, ...rim, class: 'wm-k' }],
    ['path', { d: 'M3.25 13.5H11.75', fill: 'none', stroke: C.accent, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: disc(15.4, 12.75, 0.4), fill: C.accent, class: 'wm-k' }],
    ['path', { d: disc(7.75, 17.5, 2.4), fill: C.c2, ...rim, class: 'wm-a' }],
    ['path', { d: disc(7.75, 17.5, 0.9), fill: url(1), class: 'wm-a' }],
    ['path', { d: glint(4.75, 7.9, 0.55), fill: C.shine, class: 'wm-shine' }],
  ]
}
