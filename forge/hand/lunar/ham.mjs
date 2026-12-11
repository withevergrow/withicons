// forge/hand/lunar/ham.mjs — a roast ham leg: a red lacquer drumstick that tapers to the upper right with a cream fat rim
// along its top, glaze score lines, and a gold bone with a two-bump knob; the generated drawing read as a bomb.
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
  const fat = 'M14.25 7.5C12.5 9 10.5 9.25 7.5 9.75C4.25 10.5 2.75 13 3 15.75C3.25 18.75 5.75 21 9 21C11.75 21 13.75 19.25 14.5 16.5C15 14.25 14.75 12 16.5 9.75Z'
  const meat = 'M15.1 9.6C13 11 11.25 11.25 8.75 11.6C6 12.1 4.6 13.75 4.6 15.9C4.75 18.25 6.5 19.75 9 19.75C11.25 19.75 12.85 18.5 13.4 16.25C13.85 14.25 13.75 12 15.1 9.6Z'
  const score = 'M7 13.5L11.25 17.75M9.5 12.25L13 15.75M5.5 15.75L8.5 18.75M10.75 12.25L6.25 16.75M13.25 13.75L8.75 18.25'
  const bone = 'M15.25 8.75L18 6'
  return [
    grads(id, 3.5, 21),
    ['path', { d: bone, ...cap, stroke: C.c2, 'stroke-width': 2.2, class: 'wm-a' }],
    ['path', { d: bone, ...cap, stroke: url(2), 'stroke-width': 1.4, class: 'wm-a' }],
    ['path', { d: disc(17.9, 4.75, 1.2) + disc(19.25, 6.1, 1.2), fill: url(2), ...line, class: 'wm-a' }],
    ['path', { d: 'M17.2 5.4L18.6 6.8', ...cap, stroke: C.accent, 'stroke-width': 1.2, class: 'wm-a' }],
    ['path', { d: fat, fill: C.tint, ...rim, class: 'wm-k' }],
    ['path', { d: meat, fill: url(0), ...line, class: 'wm-k' }],
    ['path', { d: score, ...cap, stroke: C.accent, 'stroke-width': 0.35, opacity: 0.75, class: 'wm-shine' }],
    ['path', { d: glint(6.6, 13.4, 0.75), fill: C.shine, class: 'wm-shine' }],
  ]
}
