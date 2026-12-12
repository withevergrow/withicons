// forge/hand/lunar/dolphin.mjs — a dolphin leaping in an arch: a red lacquer body with a cream belly, a clear beak, a dorsal
// fin attached to the back, a forked fluke; the generated drawing had no head.
import { C } from '../../styles/_lunar-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const disc = (cx, cy, r) => `M${r2(cx - r)} ${r2(cy)}a${r2(r)} ${r2(r)} 0 1 0 ${r2(2 * r)} 0a${r2(r)} ${r2(r)} 0 1 0 ${r2(-2 * r)} 0z`
const glint = (x, y, r) => {
  const w = r * 0.09
  return `M${r2(x)} ${r2(y - r)}Q${r2(x + w)} ${r2(y - w)} ${r2(x + r)} ${r2(y)}Q${r2(x + w)} ${r2(y + w)} ${r2(x)} ${r2(y + r)}` +
    `Q${r2(x - w)} ${r2(y + w)} ${r2(x - r)} ${r2(y)}Q${r2(x - w)} ${r2(y - w)} ${r2(x)} ${r2(y - r)}z`
}
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
// red lacquer (0), gold foil (1) and toasted gold (2) gradients, shared by every shape
const grads = (id, y0, y1) => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: y0, x2: 0, y2: y1, gradientUnits: 'userSpaceOnUse' }, [st(0, C.c1), st(0.45, C.c1), st(1, C.c2)]],
  ['linearGradient', { id: id(1), x1: 3.5, y1: y0, x2: 20.5, y2: y1, gradientUnits: 'userSpaceOnUse' },
    [st(0, C.accent), st(0.28, C.shine), st(0.5, C.accent), st(0.78, C.edge), st(1, C.accent)]],
  ['linearGradient', { id: id(2), x1: 0, y1: y0, x2: 0, y2: y1, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine), st(0.4, C.accent), st(1, C.edge)]],
]]
const cap = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const body = 'M5.5 16.75C5.25 10.75 9.25 5.75 14.5 5.75C17.75 5.75 19.75 7.75 20.25 10.25L22 12.75C21.25 13.25 20 13 19.25 12.25C18 10.5 16 9.75 13.75 10.25C10.75 11 8.5 13.75 7.75 17.25L9.75 20.25C8.5 20.75 7 20.25 6.5 19.25C5.75 20.25 4.25 20.75 3 20.25Z'
  const fin = 'M10.5 7.5C10.75 5.5 10 4 8.75 3C11 3 12.75 4.25 13.5 6.25Z'
  const belly = 'M19.25 12.25C18 10.75 16 10.25 13.75 10.75C11 11.4 9 13.75 8.25 16.75C8.75 13.25 10.75 10.6 13.5 9.75C15.75 9.1 18 9.75 19.25 12.25Z'
  return [
    grads(id, 3, 21),
    ['path', { d: fin, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M15 11L15.75 13.5L13.5 12', fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: belly, fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(17.5, 8.4, 0.75), fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(17.65, 8.45, 0.4), fill: C.ink, class: 'wm-k' }],
    ['path', { d: glint(11.75, 8.25, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
