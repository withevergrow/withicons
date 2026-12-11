// forge/hand/lunar/hand-metal.mjs — the rock-on horns in red lacquer: index and little finger raised with a wide gap, the middle and ring fingers folded as knuckles, the thumb pressed across them and a clean wrist; the generated drawing read as a V sign.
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
  const palm = 'M7 11H17.75Q19 11 19 12.25V15.5Q19 18.75 16.25 19.5V21.75H8.75V19.5Q5.75 18.75 5.75 15.5V12.25Q5.75 11 7 11Z'
  return [
    grads(id, 2, 22),
    ['path', { d: cap(6.75, 3.75, 7.5, 12.5, 1.55), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: cap(17.75, 5.75, 17.25, 12.5, 1.4), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: palm, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: cap(10.9, 10.75, 10.9, 13, 1.45) + cap(14, 11, 14, 13, 1.4), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: cap(7, 15.75, 14.75, 14.25, 1.5), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M9.75 19.75H15.25', fill: 'none', stroke: C.accent, 'stroke-width': 0.3, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: glint(6.4, 5.1, 0.55), fill: C.shine, class: 'wm-shine' }],
  ]
}
