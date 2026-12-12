// forge/hand/lunar/stocking.mjs — a classic Christmas stocking in red lacquer: a cream rice-paper cuff, a leg bending into a
// rounded toe, gold-foil heel and toe patches, a gold hang loop; the generated drawing read as a boot or a blob.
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
  const leg = 'M7 7V14.75A6.25 6.25 0 0 0 13.25 21H16.5A3.5 3.5 0 0 0 16.5 14H14.75V7Z'
  const heel = 'M7 15.25A5.75 5.75 0 0 0 12.25 20.95V18.25Q9.6 18.1 9.5 15.25Z'
  const toe = 'M17.25 14.08A3.5 3.5 0 0 1 17.25 20.92Q18.75 17.5 17.25 14.08Z'
  const cuff = 'M6.5 3H15.25Q16.25 3 16.25 4V6.75Q16.25 7.75 15.25 7.75H6.5Q5.5 7.75 5.5 6.75V4Q5.5 3 6.5 3Z'
  const loop = 'M7.25 3.25V2.25Q7.25 1 8.5 1Q9.75 1 9.75 2.25V3.25'
  return [
    grads(id, 1, 21),
    ['path', { d: loop, fill: 'none', stroke: url(1), 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: leg, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: heel + toe, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: cuff, fill: C.tint, ...rim, class: 'wm-k' }],
    ['path', { d: 'M7 5.4H14.75', fill: 'none', stroke: C.c2, 'stroke-width': 0.4, 'stroke-dasharray': '0.01 1.25', 'stroke-linecap': 'round', opacity: 0.5, class: 'wm-shine' }],
    ['path', { d: disc(11, 11.5, 0.6) + disc(12.25, 13.25, 0.45), fill: C.accent, class: 'wm-deco' }],
    ['path', { d: glint(8.4, 9.4, 0.8), fill: C.shine, class: 'wm-shine' }],
  ]
}
