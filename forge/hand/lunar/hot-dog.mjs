// forge/hand/lunar/hot-dog.mjs — a level hot dog: a toasted gold bun, back lip and front half, holding a red lacquer sausage
// that overhangs both ends, with one cream-gold mustard zig-zag; the generated drawing was a diagonal bandage.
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
  const line = { stroke: C.c2, 'stroke-width': 0.42, 'stroke-linejoin': 'round' }
  const back = 'M5 12.5V10Q5 7.75 7.5 7.75H16.5Q19 7.75 19 10V12.5Z'
  const dog = 'M4 9.75H20A2.25 2.25 0 0 1 20 14.25H4A2.25 2.25 0 0 1 4 9.75Z'
  const front = 'M3.75 12.75Q12 15 20.25 12.75Q20.75 18.25 16.75 18.25H7.25Q3.25 18.25 3.75 12.75Z'
  const mustard = 'M5.5 11.25L7 12.4L8.5 11.25L10 12.4L11.5 11.25L13 12.4L14.5 11.25L16 12.4L17.5 11.25L19 12.4'
  return [
    grads(id, 7.5, 18.5),
    ['path', { d: back, fill: url(2), ...line, class: 'wm-k' }],
    ['path', { d: dog, fill: url(0), ...rim, class: 'wm-a' }],
    ['path', { d: mustard, ...cap, stroke: C.shine, 'stroke-width': 0.75, class: 'wm-a' }],
    ['path', { d: front, fill: url(2), ...rim, class: 'wm-k' }],
    ['path', { d: 'M6.5 16.25Q12 17.25 17.5 16.25', ...cap, stroke: C.shine, 'stroke-width': 0.4, opacity: 0.7, class: 'wm-shine' }],
    ['path', { d: glint(7.75, 9.1, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
