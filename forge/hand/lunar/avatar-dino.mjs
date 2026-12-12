// forge/hand/lunar/avatar-dino.mjs — a friendly dino head on cream rice paper with a crimson outline (like the other avatars):
// a rounded T-rex head and neck in profile with a snout, one eye, a nostril, a smile and gold-foil back spikes.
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
  const head = 'M5 21.5V13.5C5 8 8 5 12.5 5C16.5 5 19.25 6.5 20.25 9.25C21 11.5 20 13.75 17.25 14H13.5Q11.75 14 11.75 15.75V21.5Z'
  const spikes = 'M5.4 18.6L2.6 17.1L5.4 15.4ZM5.6 13.4L2.9 11.4L6.2 10.3ZM7.2 8.6L5.5 5.4L9 6.1ZM10.6 5.5L10.6 2.4L13.2 5Z'
  return [
    grads(id, 2.4, 21.5),
    ['path', { d: spikes, fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: head, fill: C.tint, ...ink, class: 'wm-k' }],
    ['path', { d: 'M12.75 11.6Q15.75 12.6 18.75 11.6', fill: 'none', stroke: C.c2, 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: disc(14, 8.6, 1.05), fill: C.c2, class: 'wm-a' }],
    ['path', { d: disc(13.65, 8.25, 0.35), fill: C.tint, class: 'wm-shine' }],
    ['path', { d: 'M18.3 8.6a.45 .6 0 1 0 .9 0a.45 .6 0 1 0 -.9 0z', fill: C.c2, class: 'wm-k' }],
    ['path', { d: disc(10.75, 11.6, 0.95), fill: C.c4, opacity: 0.8, class: 'wm-k' }],
  ]
}
