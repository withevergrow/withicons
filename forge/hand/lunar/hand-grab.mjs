// forge/hand/lunar/hand-grab.mjs — a red lacquer fist seen from the front: four curled fingers in a row with gold-foil gaps, a thumb folded across them and a short wrist; the generated drawing was a flat mitten blob.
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
  const palm = 'M6.5 9.75H18.25Q19.5 9.75 19.5 11V13.75Q19.5 17.25 16.75 18.25V20.5H8.5V18.25Q5.25 17 5.25 13.75V11Q5.25 9.75 6.5 9.75Z'
  const fingers = [[7, 8], [10.5, 7], [14, 7.25], [17.5, 8.25]]
  return [
    grads(id, 4, 22),
    ['path', { d: palm, fill: url(0), ...rim, class: 'wm-k' }],
    ...fingers.map(([x, y]) => ['path', { d: cap(x, y, x, 11.75, 1.55), fill: url(0), ...rim, class: 'wm-k' }]),
    ['path', { d: 'M5.9 9.65Q7 10.35 8.1 9.65M9.4 8.65Q10.5 9.35 11.6 8.65M12.9 8.9Q14 9.6 15.1 8.9M16.4 9.9Q17.5 10.6 18.6 9.9', fill: 'none', stroke: C.accent, 'stroke-width': 0.3, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: cap(6.5, 14.5, 14.25, 12.75, 1.6), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M9.5 18.5H15.75', fill: 'none', stroke: C.accent, 'stroke-width': 0.3, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: glint(9.6, 6.85, 0.5), fill: C.shine, class: 'wm-shine' }],
  ]
}
