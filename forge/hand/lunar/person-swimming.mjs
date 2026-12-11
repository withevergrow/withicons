// forge/hand/lunar/person-swimming.mjs — a bold front-crawl swimmer: a thick red lacquer body lying in the water, one arm sweeping over a gold-capped head, and two jade waves; the generated drawing was a thin stroke with a detached head.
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

const cap = (x1, y1, x2, y2, r) => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * r, ny = dx / L * r
  return `M${r2(x1 + nx)} ${r2(y1 + ny)}L${r2(x2 + nx)} ${r2(y2 + ny)}A${r} ${r} 0 0 0 ${r2(x2 - nx)} ${r2(y2 - ny)}` +
    `L${r2(x1 - nx)} ${r2(y1 - ny)}A${r} ${r} 0 0 0 ${r2(x1 + nx)} ${r2(y1 + ny)}Z`
}

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const arm = 'M11.5 12Q13 3.75 21 8'
  return [
    grads(id, 3, 21),
    ['path', { d: cap(3.5, 15.25, 12.5, 12.25, 1.9), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: arm, fill: 'none', stroke: url(1), 'stroke-width': 2.8, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: arm, fill: 'none', stroke: C.c1, 'stroke-width': 1.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: disc(16.25, 11.25, 2.3), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M13.95 11.25A2.3 2.3 0 0 1 18.55 11.25Q16.25 10.25 13.95 11.25Z', fill: url(1), stroke: C.c2, 'stroke-width': 0.3, class: 'wm-a' }],
    ['path', { d: 'M1.75 17.75Q3.75 16 5.75 17.75T9.75 17.75T13.75 17.75T17.75 17.75T21.75 17.75', fill: 'none', stroke: C.c3, 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-deco' }],
    ['path', { d: 'M5.75 21Q7.75 19.25 9.75 21T13.75 21T17.75 21', fill: 'none', stroke: C.c3, 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-deco' }],
    ['path', { d: glint(6.2, 12.6, 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
