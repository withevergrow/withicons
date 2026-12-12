// forge/hand/lunar/avatar-monster.mjs — a friendly one-eyed monster on cream rice paper with a crimson outline (like
// avatar-monster-horns): a rounded body, two small gold horns, one big red-iris eye and a toothy lacquer grin.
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
  const ink = { stroke: C.c2, 'stroke-width': 1.1, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const body = 'M4.75 12Q4.75 5 12 5Q19.25 5 19.25 12V18.25Q19.25 20.75 16.75 20.75H7.25Q4.75 20.75 4.75 18.25Z'
  const horns = 'M6.5 8L4.6 2.9L9.4 5.9ZM17.5 8L19.4 2.9L14.6 5.9Z'
  const mouth = 'M7.75 15Q12 16 16.25 15Q15.75 18.6 12 18.6Q8.25 18.6 7.75 15Z'
  const teeth = 'M9.4 15.45L10.9 15.65L10.15 16.9ZM13.1 15.65L14.6 15.45L13.85 16.9Z'
  return [
    grads(id, 2.9, 20.75),
    ['path', { d: horns, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: body, fill: C.tint, ...ink, class: 'wm-k' }],
    ['path', { d: disc(12, 10.25, 3.1), fill: C.tint, ...line, 'stroke-width': 0.9, class: 'wm-a' }],
    ['path', { d: disc(12, 10.5, 1.75), fill: C.c1, class: 'wm-a' }],
    ['path', { d: disc(12, 10.5, 0.8), fill: C.ink, class: 'wm-a' }],
    ['path', { d: disc(11.35, 9.85, 0.45), fill: C.tint, class: 'wm-shine' }],
    ['path', { d: mouth, fill: C.ink, ...line, class: 'wm-k' }],
    ['path', { d: teeth, fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(6.9, 14.6, 0.9) + disc(17.1, 14.6, 0.9), fill: C.c4, opacity: 0.8, class: 'wm-k' }],
  ]
}
