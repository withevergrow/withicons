// forge/hand/lunar/tractor.mjs — a red lacquer farm tractor in side view: upright cab with a cream window, a long hood with a
// gold exhaust stack, one large rear wheel under a gold fender and a small front wheel; the generated one read as a wrench.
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
  const body = 'M4.25 4.5Q4.25 3.5 5.25 3.5H10.25Q11.25 3.5 11.25 4.5V9.5H19.75Q21 9.5 21 10.75V15.5Q21 16.25 20.25 16.25H4.25Z'
  const wheel = (cx, cy, r, h) => [
    ['path', { d: disc(cx, cy, r), fill: C.ink, ...rim, class: 'wm-k' }],
    ['path', { d: disc(cx, cy, h), fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: disc(cx, cy, h * 0.38), fill: C.c1, class: 'wm-k' }],
  ]
  return [
    grads(id, 3, 21.5),
    ['path', { d: 'M17 9.5V6.25', ...cap, stroke: C.edge, 'stroke-width': 1.7, class: 'wm-k' }],
    ['path', { d: 'M17 9.5V6.25', ...cap, stroke: url(1), 'stroke-width': 1, class: 'wm-k' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M5.75 5H9.75V8.75H5.75Z', fill: C.tint, ...line, class: 'wm-k' }],
    ['path', { d: 'M13 11.75H19', ...cap, stroke: C.accent, 'stroke-width': 0.45, class: 'wm-shine' }],
    ...wheel(7.5, 16.5, 4.75, 2),
    ...wheel(18, 18.5, 2.75, 1.15),
    ['path', { d: glint(6.6, 9.9, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
