// forge/hand/lunar/postcard.mjs — a red lacquer postcard split by a gold divider, cream message lines on the left, cream address lines on the right and a cream stamp with a gold postmark top right; the generated drawing read as a dashboard.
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
  ['linearGradient', { id: id(1), x1: 3, y1: y0, x2: 21, y2: y1, gradientUnits: 'userSpaceOnUse' },
    [st(0, C.accent), st(0.28, C.shine), st(0.5, C.accent), st(0.78, C.edge), st(1, C.accent)]],
]]

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const card = 'M3.75 4.5H20.25Q22 4.5 22 6.25V17.75Q22 19.5 20.25 19.5H3.75Q2 19.5 2 17.75V6.25Q2 4.5 3.75 4.5Z'
  const stamp = 'M15.75 6.75H19.75V11.25H15.75Z'
  const msg = 'M4.75 9H9.5M4.75 11.75H9.5M4.75 14.5H8'
  const addr = 'M14.5 14H19.25M14.5 16.5H19.25'
  return [
    grads(id, 4.5, 19.5),
    ['path', { d: card, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M12 7.25V16.75', fill: 'none', stroke: url(1), 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: msg + addr, fill: 'none', stroke: C.tint, 'stroke-width': 1.1, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: stamp, fill: C.tint, stroke: url(1), 'stroke-width': 0.5, 'stroke-dasharray': '0.75 0.5', class: 'wm-a' }],
    ['path', { d: disc(17.75, 9, 1), fill: C.c3, class: 'wm-a' }],
    ['path', { d: disc(15.25, 10.5, 1.6), fill: 'none', stroke: C.accent, 'stroke-width': 0.5, class: 'wm-a' }],
    ['path', { d: glint(4.4, 6.6, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
