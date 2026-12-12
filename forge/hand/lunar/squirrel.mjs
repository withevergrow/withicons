// forge/hand/lunar/squirrel.mjs — a red lacquer squirrel sitting upright in profile facing left: a round head with a pointed ear,
// cream eye and peach nose, paws holding a gold acorn, and a separate fluffy S-curve tail behind with a clear gap.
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
  const tail = 'M15.25 20.75C18.75 20.75 21.75 18.5 21.5 14.25C21.25 11 18.5 9.75 18.25 7.25C18 5 19.5 3.75 21.5 4.25C20.75 2.25 17.25 1.5 15.5 3.5C13.75 5.5 14.5 8.75 16.25 10.75C17.75 12.5 18 15.25 16.5 17C16.1 17.9 15.6 18.4 15.1 18.6Z'
  const body = 'M6.75 20.75C6 20.75 5.5 20.25 5.5 19.5C5.5 16.5 6.5 13 8.75 11.75C10.75 10.75 13.25 12 13.75 15C14.1 17.25 13.75 20.75 11.75 20.75Z'
  const head = 'M9.25 4.75L10.25 2.75Q10.75 4 10.75 5.25C12.25 6 12.75 7.5 12.25 9.25C11.75 11.25 9.75 12 7.75 11.75C6.25 11.5 4.75 11 3.75 10.25C3.25 9.85 3.35 9.25 3.9 9C5.25 8.25 6.25 6.25 7.25 5.5C7.85 5 8.5 4.75 9.25 4.75Z'
  return [
    grads(id, 2.5, 21),
    ['path', { d: tail, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M17 5.5Q16.25 7.5 17.5 9.5M19.25 13.25Q20 15.5 18.75 17.75', ...cap, stroke: C.accent, 'stroke-width': 0.45, opacity: 0.85, class: 'wm-shine' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: head, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: 'M9.6 5.25L10.05 4.1Q10.2 4.9 10.2 5.6Z', fill: C.c4, class: 'wm-k' }],
    // acorn held in the paws
    ['path', { d: 'M4.25 15.25Q4.25 18.25 6 18.75Q7.75 18.25 7.75 15.25Z', fill: url(1), ...line, class: 'wm-k' }],
    ['path', { d: 'M3.75 15.25Q3.75 13.5 6 13.5Q8.25 13.5 8.25 15.25Z', fill: C.edge, ...line, class: 'wm-k' }],
    ['path', { d: 'M6 13.5V12.75', ...cap, stroke: C.edge, 'stroke-width': 0.6, class: 'wm-k' }],
    ['path', { d: 'M8.75 14.75Q7.5 15.25 7.25 16.5', ...cap, stroke: C.c2, 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: disc(8.6, 7.75, 0.8), fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(8.45, 7.8, 0.42), fill: C.ink, class: 'wm-k' }],
    ['path', { d: disc(3.85, 9.6, 0.5), fill: C.c4, stroke: C.c2, 'stroke-width': 0.3, class: 'wm-k' }],
    ['path', { d: glint(7, 6.9, 0.6), fill: C.shine, class: 'wm-shine' }],
  ]
}
