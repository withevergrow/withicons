// forge/hand/lunar/cassette-tape.mjs — a red lacquer cassette with a cream label across the top, a dark tape window holding two gold hubs, and a trapezoid head guard at the bottom; the generated drawing read as a robot face.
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
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const body = 'M3.75 4.75H20.25Q22 4.75 22 6.5V17.5Q22 19.25 20.25 19.25H3.75Q2 19.25 2 17.5V6.5Q2 4.75 3.75 4.75Z'
  const label = 'M5 6.75H19Q19.75 6.75 19.75 7.5V12.75Q19.75 13.5 19 13.5H5Q4.25 13.5 4.25 12.75V7.5Q4.25 6.75 5 6.75Z'
  const win = 'M8.5 8.5H15.5A1.75 1.75 0 0 1 15.5 12H8.5A1.75 1.75 0 0 1 8.5 8.5Z'
  const guard = 'M6.5 19.25L7.75 15.75H16.25L17.5 19.25Z'
  return [
    grads(id, 4.75, 19.25),
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: label, fill: C.tint, stroke: C.accent, 'stroke-width': 0.4, class: 'wm-k' }],
    ['path', { d: win, fill: C.c2, class: 'wm-k' }],
    ['path', { d: disc(9, 10.25, 1.35) + disc(15, 10.25, 1.35), fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: disc(9, 10.25, 0.5) + disc(15, 10.25, 0.5), fill: C.c2, class: 'wm-a' }],
    ['path', { d: guard, fill: C.c2, ...rim, class: 'wm-k' }],
    ['path', { d: disc(9.75, 17.5, 0.55) + disc(14.25, 17.5, 0.55), fill: url(1), class: 'wm-k' }],
    ['path', { d: glint(3.9, 16.4, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
