// forge/hand/lunar/snail.mjs — a snail: a large round red lacquer shell with a gold spiral sitting on a low jade body, the head
// raised at the front with two gold eye stalks; the generated drawing lost the shell against the body.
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
  const body = 'M2.75 19.5C2.75 18.4 3.75 17.75 5.25 17.75H15C16.25 17.75 17 17 17.25 15.5L17.5 13.75C17.75 12.25 18.5 11.5 19.5 11.5C20.6 11.5 21.25 12.4 21.25 13.75V17.5C21.25 19.25 20.25 20.25 18.5 20.25H3.5C3 20.25 2.75 20 2.75 19.5Z'
  const spiral = 'M10.6 12.6A.8 .8 0 0 0 9 12.6A1.55 1.55 0 0 0 12.1 12.6A2.3 2.3 0 0 0 7.5 12.6A3.05 3.05 0 0 0 13.6 12.6A3.8 3.8 0 0 0 6 12.6'
  return [
    grads(id, 5.5, 20.5),
    ['path', { d: 'M19 12L18 8.75M20.25 12L21 8.75', ...cap, stroke: url(1), 'stroke-width': 0.75, class: 'wm-k' }],
    ['path', { d: disc(17.9, 8.4, 0.8) + disc(21.1, 8.4, 0.8), fill: url(2), ...line, class: 'wm-k' }],
    ['path', { d: body, fill: C.c3, ...rim, class: 'wm-k' }],
    ['path', { d: disc(20, 14, 0.42), fill: C.ink, class: 'wm-k' }],
    ['path', { d: disc(9.8, 12.6, 6.1), fill: url(0), ...rim, class: 'wm-a' }],
    ['path', { d: spiral, ...cap, stroke: url(1), 'stroke-width': 0.8, class: 'wm-a' }],
    ['path', { d: glint(6.4, 9, 0.7), fill: C.shine, class: 'wm-shine' }],
  ]
}
