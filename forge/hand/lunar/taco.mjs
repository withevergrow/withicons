// forge/hand/lunar/taco.mjs — a taco: a gold crescent shell with sharp raised horns, a fold seam and toasted spots, with a
// jade lettuce ruffle, red filling and cream cheese spilling over its top edge; the generated drawing read as a hat.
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
  const lettuce = 'M2.25 9.25C3 7.75 4.5 7.5 5.25 8C5.5 6.25 7.25 5.5 8.5 6.5C9.25 4.75 11.5 4.5 12.25 6C13.25 4.75 15.25 5 15.75 6.5C17 5.75 18.75 6.5 18.75 8C19.75 7.5 21.25 8 21.75 9.25C18.75 12.5 15.75 14 12 14C8.25 14 5.25 12.5 2.25 9.25Z'
  const filling = 'M4.75 10.5C5 9.25 6.25 8.75 7.25 9.25C7.75 8 9.5 7.75 10.25 8.75C11 7.75 12.75 7.75 13.5 8.75C14.25 7.75 16 8 16.5 9.25C17.5 8.75 18.75 9.25 19.25 10.5C17 12.75 14.5 13.75 12 13.75C9.5 13.75 7 12.75 4.75 10.5Z'
  const shell = 'M1.75 8.5C2 15.5 6.5 20 12 20C17.5 20 22 15.5 22.25 8.5C19.75 13.25 16.25 15.75 12 15.75C7.75 15.75 4.25 13.25 1.75 8.5Z'
  return [
    grads(id, 4.5, 20.5),
    ['path', { d: lettuce, fill: C.c3, ...rim, class: 'wm-a' }],
    ['path', { d: filling, fill: url(0), ...line, class: 'wm-a' }],
    ['path', { d: 'M7.5 11L8.75 10.25M11.25 10.5L12.5 9.75M14.75 11L16 10.25M9.5 12.25L10.5 11.6M13.25 12.25L14.25 11.6', ...cap, stroke: C.tint, 'stroke-width': 0.55, class: 'wm-a' }],
    ['path', { d: shell, fill: url(2), ...rim, class: 'wm-k' }],
    ['path', { d: 'M3.6 12.75C5.75 16.25 8.75 18.1 12 18.1C15.25 18.1 18.25 16.25 20.4 12.75', ...cap, stroke: C.edge, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: disc(7, 16.6, 0.35) + disc(12.75, 18.9, 0.35) + disc(16.9, 16.75, 0.35) + disc(10, 17, 0.3) + disc(14.75, 17.25, 0.3), fill: C.edge, opacity: 0.85, class: 'wm-k' }],
    ['path', { d: glint(5, 14.25, 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
