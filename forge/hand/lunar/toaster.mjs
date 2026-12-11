// forge/hand/lunar/toaster.mjs — a toaster: a wide rounded red lacquer body with two dark slots on top, two cream slices of
// toast rising from them, a gold side lever, a gold dial and small gold feet; the generated drawing read as a radio.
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

const slice = x => `M${x} 11V7.6C${x - 0.75} 6.85 ${x - 0.25} 4.75 ${x + 1.5} 4.75H${x + 3.5}C${x + 5.25} 4.75 ${x + 5.75} 6.85 ${x + 5} 7.6V11Z`

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const body = 'M6 9.75H18Q21.25 9.75 21.25 13V16.5Q21.25 19.5 18.25 19.5H5.75Q2.75 19.5 2.75 16.5V13Q2.75 9.75 6 9.75Z'
  return [
    grads(id, 4.5, 21),
    ['path', { d: 'M5.25 19V20.5M18.75 19V20.5', ...cap, stroke: url(2), 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: slice(5.5) + slice(13.5), fill: C.tint, stroke: C.edge, 'stroke-width': 0.6, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: 'M7.25 7.5H9.75M15.25 7.5H17.75', ...cap, stroke: C.accent, 'stroke-width': 0.4, opacity: 0.7, class: 'wm-a' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M5.5 10.75H10.5M13.5 10.75H18.5', ...cap, stroke: C.ink, 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: 'M5.25 13.25H18.75', ...cap, stroke: C.accent, 'stroke-width': 0.3, class: 'wm-shine' }],
    ['path', { d: 'M21.25 12.25H22.25', ...cap, stroke: url(2), 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: disc(17.25, 16.25, 1.3), fill: url(2), ...line, class: 'wm-k' }],
    ['path', { d: 'M17.25 16.25L17.25 15.35', ...cap, stroke: C.c2, 'stroke-width': 0.4, class: 'wm-k' }],
    ['path', { d: 'M6 16.25H12', ...cap, stroke: C.tint, 'stroke-width': 0.6, opacity: 0.85, class: 'wm-k' }],
    ['path', { d: glint(5.4, 12.1, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
