// forge/hand/lunar/remote-control.mjs — a slim red lacquer TV remote: a jade power button at the top, a gold d-pad ring, three cream buttons and a gold signal arc above; the generated drawing read as a smoke detector or a router.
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
  const body = 'M10.5 6.5H13.5Q15.75 6.5 15.75 8.75V19.5Q15.75 21.75 13.5 21.75H10.5Q8.25 21.75 8.25 19.5V8.75Q8.25 6.5 10.5 6.5Z'
  const btns = disc(10.25, 17.75, 0.75) + disc(13.75, 17.75, 0.75) + 'M10.5 19.75H13.5'
  return [
    grads(id, 1.5, 21.75),
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: disc(12, 9, 0.95), fill: C.c3, stroke: url(1), 'stroke-width': 0.4, class: 'wm-k' }],
    ['path', { d: disc(12, 13.5, 2.15), fill: C.c2, stroke: url(1), 'stroke-width': 1, class: 'wm-a' }],
    ['path', { d: disc(12, 13.5, 0.7), fill: C.tint, class: 'wm-a' }],
    ['path', { d: btns, fill: C.tint, stroke: C.tint, 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M9.5 4.25Q12 2.5 14.5 4.25M7.5 2.5Q12 -.5 16.5 2.5', fill: 'none', stroke: url(1), 'stroke-width': 1.2, 'stroke-linecap': 'round', class: 'wm-s' }],
    ['path', { d: glint(9.5, 8, 0.5), fill: C.shine, class: 'wm-shine' }],
  ]
}
