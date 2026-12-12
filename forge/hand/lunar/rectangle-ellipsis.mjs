// forge/hand/lunar/rectangle-ellipsis.mjs — a clean red lacquer rounded rectangle with a gold-foil rim, the fine paper-cut gold line and three evenly spaced cream dots; the generated drawing was a muddy gold plate with a heavy border.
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
  const box = 'M5.5 6.5H18.5Q21.5 6.5 21.5 9.5V14.5Q21.5 17.5 18.5 17.5H5.5Q2.5 17.5 2.5 14.5V9.5Q2.5 6.5 5.5 6.5Z'
  const inner = 'M5.5 7.6H18.5Q20.4 7.6 20.4 9.5V14.5Q20.4 16.4 18.5 16.4H5.5Q3.6 16.4 3.6 14.5V9.5Q3.6 7.6 5.5 7.6Z'
  return [
    grads(id, 6.5, 17.5),
    ['path', { d: box, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: inner, fill: 'none', stroke: C.accent, 'stroke-width': 0.3, class: 'wm-shine' }],
    ['path', { d: disc(7.5, 12, 1.4) + disc(12, 12, 1.4) + disc(16.5, 12, 1.4), fill: C.tint, class: 'wm-a' }],
    ['path', { d: glint(4.9, 8.9, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
