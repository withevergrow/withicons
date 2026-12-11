// forge/hand/lunar/rat.mjs — a red lacquer rat in side profile facing right: one rounded body tapering to a pointed snout
// with a peach nose, a round ear attached on the crown (peach inner), a cream eye, gold feet and a long curling gold tail.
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
  const body = 'M3.75 15.75C3.75 11.75 7.25 9.25 11 9.25C13.75 9.25 15.5 10.25 17.25 11.75C18.75 13 20.25 13.75 21.25 14.75C21.75 15.25 21.5 16 20.75 16.25C18.75 17 17 18.25 14 18.25H6.25C4.75 18.25 3.75 17.25 3.75 15.75Z'
  const tail = 'M4.25 16.75C2.25 17.25 1.5 19 2.5 20.25C3.5 21.5 6 20.75 8.5 20.5C10 20.4 11.25 20.75 12 21.25'
  return [
    grads(id, 7, 21.5),
    ['path', { d: tail, ...cap, stroke: C.edge, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: tail, ...cap, stroke: url(1), 'stroke-width': 0.8, class: 'wm-k' }],
    ['path', { d: 'M8 18.25V19.25H9.5M14 18.25V19.25H15.5', ...cap, stroke: url(1), 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: body, fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: disc(14.25, 9.5, 2.5), fill: url(0), ...rim, class: 'wm-k' }],
    ['path', { d: disc(14.35, 9.6, 1.35), fill: C.c4, class: 'wm-k' }],
    ['path', { d: disc(17.5, 13.25, 0.85), fill: C.tint, class: 'wm-k' }],
    ['path', { d: disc(17.7, 13.3, 0.45), fill: C.ink, class: 'wm-k' }],
    ['path', { d: disc(21, 15.35, 0.75), fill: C.c4, stroke: C.c2, 'stroke-width': 0.35, class: 'wm-k' }],
    ['path', { d: 'M19.75 16.4L21.5 17.25M19.5 16.6L20.75 18', ...cap, stroke: C.accent, 'stroke-width': 0.35, class: 'wm-shine' }],
    ['path', { d: glint(7.25, 12, 0.85), fill: C.shine, class: 'wm-shine' }],
  ]
}
