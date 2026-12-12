// forge/hand/lunar/skateboard.mjs — a red lacquer skateboard in side view: a long deck with kicked-up nose and tail, a gold grip
// line, two gold trucks and two small gold-foil wheels with cream hubs fully under the deck; was a bar over two cherries.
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
const cap = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const deck = 'M2.25 9.5C2.75 11.75 3.75 12.75 5.5 12.75H18.5C20.25 12.75 21.25 11.75 21.75 9.5'
  return [
    grads(id, 8, 19.5),
    ['path', { d: 'M5.25 13.5H8.75L7.75 15.25H6.25ZM15.25 13.5H18.75L17.75 15.25H16.25Z', fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: deck, ...cap, stroke: url(1), 'stroke-width': 3.1, class: 'wm-k' }],
    ['path', { d: deck, ...cap, stroke: url(0), 'stroke-width': 1.9, class: 'wm-k' }],
    ['path', { d: 'M6 12.1H18', ...cap, stroke: C.accent, 'stroke-width': 0.35, opacity: 0.8, class: 'wm-shine' }],
    ['path', { d: disc(7, 16.9, 2.3), fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: disc(17, 16.9, 2.3), fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: disc(7, 16.9, 0.85) + disc(17, 16.9, 0.85), fill: C.tint, ...line, class: 'wm-a' }],
    ['path', { d: glint(4, 10.6, 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
