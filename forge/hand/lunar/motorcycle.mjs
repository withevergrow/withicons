// forge/hand/lunar/motorcycle.mjs — a red lacquer motorbike with big gold-rimmed wheels, a solid tank, a dark seat, a gold engine block, a gold fork and handlebar and a headlamp; the generated drawing was a thin scooter-like scribble.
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

const wheel = (cx, cy) => [disc(cx, cy, 3.6), disc(cx, cy, 1.75), disc(cx, cy, 0.7)]

export default function render(icon) {
  const id = n => `wg-lunar-${icon.name}-${n}`, url = n => `url(#${id(n)})`
  const rim = { stroke: url(1), 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const [wa, ha, xa] = wheel(5.25, 16.75), [wb, hb, xb] = wheel(18.75, 16.75)
  const body = 'M2.5 11.75L3.5 10.5H8.5Q9.25 8.75 11 8.5H14.25Q15.75 8.5 16.5 10L17.25 11.75L14 13.25L12.75 14.25H8.25L7.5 13H3.5Q2.5 13 2.5 11.75Z'
  const seat = 'M3.5 10.5Q3.75 9.25 5 9.25H8.25Q9 9.25 8.75 10.5Z'
  const engine = 'M8.25 14.25H12.75L12.25 16.75Q12 17.5 11.25 17.5H9.25Q8.5 17.5 8.25 16.75Z'
  return [
    grads(id, 6, 20.5),
    ['path', { d: 'M18.75 16.75L16 8.5M14.75 7.25L16 8.5L17.5 8.25', fill: 'none', stroke: url(1), 'stroke-width': 1.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: 'M5.25 16.75L8.5 13', fill: 'none', stroke: url(1), 'stroke-width': 1.3, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: wa + wb, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: ha + hb, fill: C.tint, class: 'wm-k' }],
    ['path', { d: xa + xb, fill: url(1), class: 'wm-a' }],
    ['path', { d: engine, fill: url(1), ...line, class: 'wm-a' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: seat, fill: C.c2, ...rim, class: 'wm-k' }],
    ['path', { d: disc(17.75, 10.75, 1), fill: C.tint, stroke: url(1), 'stroke-width': 0.5, class: 'wm-a' }],
    ['path', { d: glint(11.5, 9.9, 0.65), fill: C.shine, class: 'wm-shine' }],
  ]
}
